import {schoolIdentity} from './life-narrative.mjs';
const cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const stageOf=s=>s.age<12?'primary':'secondary';
const student=s=>s.age>=6&&s.age<=18;
const personalities=['Patient','Strict','Encouraging','Practical'];
const verbs={help:'Ask for extra help',thank:'Thank your teacher',feedback:'Ask for feedback'};
const prefix='scene:start:teacher:';
function fresh(s){const stage=stageOf(s),identity=schoolIdentity(s,stage);const hash=[...identity.teacher+identity.name].reduce((v,c)=>v+c.charCodeAt(0),0);return {stage,name:identity.teacher,school:identity.name,personality:personalities[hash%4],bond:50,lastAge:null};}
function current(s,e){return e.schoolTeachers?.[stageOf(s)]||fresh(s);}
export function teacherCommands(s,e){
 if(!student(s)||s.justice?.case)return [];
 const t=current(s,e);return Object.entries(verbs).map(([id,label])=>({id:prefix+id,label,detail:id==='help'?'Improve knowledge':id==='thank'?'Build your relationship':'Improve confidence; feedback can be tough',enabled:s.actions>0&&t.lastAge!==s.age}));
}
export function teacherAct(s,e,id,ctx){
 if(!teacherCommands({...s,actions:s.actions+1},e).some(c=>c.id===id&&c.enabled))throw Error('Teacher action unavailable.');
 const verb=id.slice(prefix.length),t=current(s,e);e.schoolTeachers??={};e.schoolTeachers[t.stage]=t;t.lastAge=s.age;
 let story;
 if(verb==='help'){t.bond=cap(t.bond+(t.personality==='Patient'?9:5));ctx.change(s,'knowledge',4);ctx.change(s,'stress',-2);story='I stayed after class and asked '+t.name+' for help with a difficult lesson.';}
 else if(verb==='thank'){t.bond=cap(t.bond+8);ctx.change(s,'happiness',2);story='I thanked '+t.name+' for teaching me. We had a friendly conversation.';}
 else{const tough=t.personality==='Strict'&&t.bond<65;t.bond=cap(t.bond+(tough?2:5));ctx.change(s,'confidence',tough?1:3);ctx.change(s,'stress',tough?2:-1);story=tough?t.name+' gave me some tough but useful feedback on my schoolwork.':t.name+' encouraged me to keep improving and showed me what to work on next.';}
 ctx.add(s,story,'people',story);
}
export function schoolAcademicView(s,e){
 const exams=(e.examResults||[]).slice().reverse(),stage=stageOf(s),stageExams=student(s)?exams.filter(r=>(r.age<12?'primary':'secondary')===stage):exams;
 return {school:student(s)?current(s,e).school:null,teacher:student(s)?current(s,e):null,former:Object.values(e.schoolTeachers||{}).filter(t=>!student(s)||t.stage!==stage),exams,stageAverage:stageExams.length?Math.round(stageExams.reduce((n,r)=>n+r.score,0)/(stageExams.length*3)*100):null,knowledge:s.stats.knowledge};
}
export function validateTeachers(s){
 const v=s.everydayScenes?.schoolTeachers;if(v===undefined)return true;
 return !!v&&typeof v==='object'&&!Array.isArray(v)&&Object.entries(v).every(([k,t])=>['primary','secondary'].includes(k)&&t&&t.stage===k&&typeof t.name==='string'&&t.name.length>0&&t.name.length<=100&&typeof t.school==='string'&&t.school.length>0&&t.school.length<=100&&personalities.includes(t.personality)&&Number.isInteger(t.bond)&&t.bond>=0&&t.bond<=100&&Number.isInteger(t.lastAge)&&t.lastAge<=s.age&&t.lastAge>=(k==='primary'?6:12)&&t.lastAge<=(k==='primary'?11:18));
}
