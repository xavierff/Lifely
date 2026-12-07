import {campusView,campusCommands,campusAct,campusGradeEffort,validateCampus} from './campus-stories.mjs';
// Fictional degree programs and financing; existing education, cash and debt remain authoritative.
export const majors=[
 {id:'business',name:'Business & finance',emoji:'💼',skill:'technical',minimum:50},
 {id:'engineering',name:'Engineering & technology',emoji:'⚙️',skill:'technical',minimum:65},
 {id:'arts',name:'Arts & design',emoji:'🎨',skill:'art',minimum:45},
 {id:'health',name:'Health sciences',emoji:'🩺',skill:'technical',minimum:65},
 {id:'humanities',name:'Humanities & communication',emoji:'📚',skill:'communication',minimum:45}
];
const find=id=>majors.find(x=>x.id===id),cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const available=s=>s.age>=18&&s.education<2&&!s.study&&!s.universityLife;
const modes=['cash','scholarship','loan'];
const tuition=c=>Math.round(18000*c.cost);
function funding(s,c,mode){const total=tuition(c),award=mode==='scholarship'?Math.round(total*.5):0;return {total,award,paid:mode==='loan'?0:total-award,borrowed:mode==='loan'?total:0};}
export function universityView(s,c){
 const q=s.universityLife,eligible=available(s);return {available:eligible,record:q||null,campus:campusView(s),major:q?find(q.major):null,tuition:tuition(c),cash:s.cash,debt:s.debt,knowledge:s.stats.knowledge,merit:s.stats.knowledge>=75,remaining:q?.status==='studying'?s.study?.remaining:0,programs:majors.map(m=>({...m,eligible:s.stats.knowledge>=m.minimum}))};
}
export function universityCommands(s,c){
 if(!s.alive||s.age<18||s.justice?.years>0||s.justice?.case)return [];
 const a=s.actions>0,out=[],put=(id,label,detail,ok)=>out.push({id:'university:'+id,label,detail,enabled:a&&ok});
 if(available(s)){
  for(const m of majors)for(const mode of modes){const f=funding(s,c,mode);put('enroll:'+m.id+':'+mode,mode==='cash'?'Pay tuition in cash':mode==='scholarship'?'Accept merit scholarship':'Enroll with student loan',m.name+' · '+(mode==='loan'?'Borrow $'+f.borrowed.toLocaleString('en-US'):'Pay $'+f.paid.toLocaleString('en-US'))+(mode==='scholarship'?' · requires knowledge 75':'')+' · admission knowledge '+m.minimum,s.stats.knowledge>=m.minimum&&(mode==='loan'||s.cash>=f.paid)&&(mode!=='scholarship'||s.stats.knowledge>=75));}
 }
 const q=s.universityLife;if(q?.status==='studying'&&s.study?.level===2){put('focus','Study for finals','Improve academic performance and field skill',q.lastActionAge!==s.age);put('campus','Join a campus social event','Make a campus memory; improve happiness',q.lastActionAge!==s.age);out.push(...campusCommands(s));}
 return out;
}
export function universityAct(s,id,c,ctx){
 if(!universityCommands({...s,actions:s.actions+1},c).some(x=>x.id===id&&x.enabled))throw Error('University action unavailable.');
 const [,verb,major,mode]=id.split(':');
 if(verb==='enroll'){
  const m=find(major),f=funding(s,c,mode);ctx.spend(s,f.paid);s.debt+=f.borrowed;s.study={level:2,remaining:4};s.universityLife={version:1,major,mode,...f,startAge:s.age,status:'studying',lastActionAge:null,effort:0,grades:[],graduationAge:null};
  const story='I enrolled in a four-year '+m.name+' degree'+(mode==='scholarship'?' with a half-tuition scholarship':mode==='loan'?' using a student loan':' and paid tuition from my savings')+'.';ctx.add(s,story,'milestone',story);return;
 }
 if(verb==='story'){campusAct(s,id,ctx);return;}
 const q=s.universityLife,m=find(q.major);q.lastActionAge=s.age;
 if(verb==='focus'){q.effort=12;ctx.change(s,'knowledge',3);s.skills??={technical:0,communication:0,art:0};s.skills[m.skill]=cap((s.skills[m.skill]||0)+4);ctx.change(s,'stress',3);ctx.add(s,'Prepared for university finals.','activity','I spent extra time preparing for my '+m.name.toLowerCase()+' exams.');}
 else{ctx.change(s,'happiness',4);ctx.change(s,'social',3);ctx.add(s,'Joined a campus social event.','people','I went to a campus gathering and enjoyed talking with other students.');}
}
export function universityYear(s,ctx){
 const q=s.universityLife;if(q?.status!=='studying'||s.study?.level!==2||q.grades.at(-1)?.age===s.age)return;
 const workload=(s.partTime?.active?.hours===12?5:0)+(s.job?8:0),grade=cap(30+s.stats.knowledge*.65 +campusGradeEffort(q)-s.stats.stress*.18-workload);
 q.grades.push({age:s.age,grade});q.effort=0;const m=find(q.major);
 ctx.add(s,'University year '+q.grades.length+': '+grade+'%.','milestone','I completed another year of '+m.name.toLowerCase()+' with an academic result of '+grade+'%.');
 if(s.study.remaining===1){q.status='graduated';q.graduationAge=s.age;const avg=Math.round(q.grades.reduce((n,g)=>n+g.grade,0)/q.grades.length);ctx.change(s,'confidence',avg>=85?5:2);ctx.add(s,'Graduated in '+m.name+(avg>=85?' with honors.':'.'),'milestone','I graduated in '+m.name.toLowerCase()+' with an overall result of '+avg+'%'+(avg>=85?' and earned honors':'')+'.');}
}
export function validateUniversity(s){
 const q=s.universityLife;if(q===undefined)return true;const money=n=>Number.isSafeInteger(n)&&n>=0,age=n=>Number.isInteger(n)&&n>=18&&n<=s.age;
 return !!q&&q.version===1&&validateCampus(q)&&!!find(q.major)&&modes.includes(q.mode)&&['total','award','paid','borrowed'].every(k=>money(q[k]))&&q.total>0&&q.total===q.award+q.paid+q.borrowed&&(q.mode==='cash'?q.paid===q.total:q.mode==='loan'?q.borrowed===q.total:q.award===Math.round(q.total*.5)&&q.borrowed===0)&&age(q.startAge)&&(q.lastActionAge===null||age(q.lastActionAge)&&q.lastActionAge>=q.startAge)&&[0,12].includes(q.effort)&&Array.isArray(q.grades)&&q.grades.length<=4&&q.grades.every((g,i)=>age(g.age)&&g.age===q.startAge+i+1&&Number.isInteger(g.grade)&&g.grade>=0&&g.grade<=100)&&(q.status==='studying'?q.graduationAge===null&&s.study?.level===2&&s.study.remaining===4-q.grades.length&&q.grades.length<4:q.status==='graduated'&&q.grades.length===4&&q.graduationAge===q.startAge+4&&age(q.graduationAge)&&s.education>=2);
}
