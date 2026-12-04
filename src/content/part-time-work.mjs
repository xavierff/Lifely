// Persistent optional part-time employment; old saves without this field remain valid.
// All rates are fictional simulation USD-equivalents, not local labor-market data.
export const partTimeJobs=Object.freeze([
 {id:'cafe',name:'Café assistant',rate:10,skill:'social',emoji:'☕'},
 {id:'shop',name:'Shop assistant',rate:11,skill:'confidence',emoji:'🛍️'},
 {id:'library',name:'Library assistant',rate:10,skill:'knowledge',emoji:'📚'},
 {id:'tutor',name:'Peer tutor',rate:14,skill:'knowledge',minimum:55,emoji:'✏️'},
 {id:'studio',name:'Creative studio assistant',rate:12,skill:'creativity',minimum:50,emoji:'🎨'}
]);
const find=id=>partTimeJobs.find(j=>j.id===id);
const shifts=[6,12];
const available=s=>s.alive&&s.age>=16&&s.age<65&&!s.job&&!s.business&&!s.profession&&!s.retired&&!s.world?.politics?.office&&!s.justice?.years;
const ready=s=>available(s)&&s.actions>0&&s.pending===null;
const amount=(job,hours,c)=>Math.round(job.rate*hours*40*c.salary);
const fresh=()=>({version:1,active:null,last:null,earned:0,years:0,history:[]});
const ensure=s=>s.partTime??=fresh();
function close(s,reason,ctx){const q=s.partTime;if(!q?.active)return;const job=find(q.active.id);q.history.push({id:q.active.id,start:q.active.start,end:s.age,reason});q.history=q.history.slice(-12);q.active=null;ctx.add(s,'Left part-time work: '+reason+'.','career','I left my part-time job as a '+job.name.toLowerCase()+': '+reason+'.');}
export function partTimeCommands(s,c){
 const q=s.partTime,active=q?.active;
 if(!available(s))return [];
 if(!active)return partTimeJobs.map(j=>({id:'parttime:start:'+j.id,label:j.emoji+' '+j.name,detail:'6 hours/week · $'+amount(j,6,c).toLocaleString('en-US')+'/year gross',enabled:ready(s)&&(!j.minimum||s.stats[j.skill]>=j.minimum)}));
 const j=find(active.id);return [
 {id:'parttime:hours:'+(active.hours===6?12:6),label:active.hours===6?'Increase to 12 hours/week':'Reduce to 6 hours/week',detail:active.hours===6?'More pay, more stress':'Less pay, more time for school',enabled:ready(s)},
 {id:'parttime:practice',label:'Improve at work',detail:'+8 reliability, +2 '+j.skill,enabled:ready(s)&&active.reliability<100},
 {id:'parttime:quit',label:'Leave part-time job',detail:'Keep past earnings and employment history',enabled:ready(s)}
 ];
}
export function partTimeAct(s,id,ctx){
 const q=ensure(s),[,verb,arg]=id.split(':');
 if(verb==='start'){const j=find(arg);q.active={id:arg,hours:6,start:s.age,reliability:60};ctx.add(s,'Started part-time work as '+j.name.toLowerCase()+'.','career','I started working as a '+j.name.toLowerCase()+' for six hours a week.');}
 else if(verb==='hours'){q.active.hours=Number(arg);ctx.add(s,'Changed part-time work to '+arg+' hours/week.','career','I changed my part-time schedule to '+arg+' hours per week.');}
 else if(verb==='practice'){q.active.reliability=Math.min(100,q.active.reliability+8);ctx.change(s,find(q.active.id).skill,2);ctx.change(s,'stress',2);ctx.add(s,'Practiced part-time job skills.','career','I put in extra effort at my part-time job.');}
 else if(verb==='quit')close(s,'chose to leave',ctx);
}
export function reconcilePartTime(s,ctx){if(s.partTime?.active&&!available(s))close(s,'other commitments or circumstances',ctx);}
export function partTimeYear(s,c,ctx,jailed=false){
 const q=s.partTime;if(!q?.active)return 0;
 if(jailed){close(s,'unable to continue working',ctx);return 0;}
 if(!available(s)){reconcilePartTime(s,ctx);return 0;}
 const a=q.active,j=find(a.id);if(s.age<=a.start||q.last?.age===s.age)return 0;
 const gross=Math.round(amount(j,a.hours,c)*(.8+a.reliability/300));
 q.earned+=gross;q.years++;q.last={age:s.age,gross,hours:a.hours,id:a.id};
 ctx.change(s,'stress',a.hours===12?9:3);ctx.change(s,j.skill,a.hours===12?3:2);
 if(a.hours===12&&(s.age<19||s.study))ctx.change(s,'knowledge',-2);
 a.reliability=Math.max(0,Math.min(100,a.reliability+(s.stats.stress>=80?-10:3)));
 ctx.add(s,'Part-time gross earnings: $'+gross.toLocaleString('en-US')+'.','career','I earned $'+gross.toLocaleString('en-US')+' before tax at my part-time job as a '+j.name.toLowerCase()+'.');
 if(a.reliability<35)close(s,'work performance concerns',ctx);
 return gross;
}
export function partTimeView(s,c){const q=s.partTime,a=q?.active,j=a?find(a.id):null;return {available:available(s),job:j?{...a,name:j.name,emoji:j.emoji,estimate:Math.round(amount(j,a.hours,c)*(.8+a.reliability/300))}:null,last:q?.last||null,earned:q?.earned||0,years:q?.years||0,history:q?.history||[]};}
export function validatePartTime(s){const q=s.partTime;if(q===undefined)return true;const age=n=>Number.isInteger(n)&&n>=16&&n<=s.age,nonneg=n=>Number.isSafeInteger(n)&&n>=0;return !!q&&q.version===1&&nonneg(q.earned)&&nonneg(q.years)&&q.years<=s.age&&Array.isArray(q.history)&&q.history.length<=12&&q.history.every(h=>!!find(h.id)&&age(h.start)&&age(h.end)&&h.end>=h.start&&typeof h.reason==='string')&&(q.active===null||!!q.active&&!!find(q.active.id)&&age(q.active.start)&&shifts.includes(q.active.hours)&&Number.isInteger(q.active.reliability)&&q.active.reliability>=0&&q.active.reliability<=100)&&(q.last===null||!!q.last&&age(q.last.age)&&nonneg(q.last.gross)&&q.last.gross<=q.earned&&shifts.includes(q.last.hours)&&!!find(q.last.id));}
