// Original, short interview decisions using the normal qualification and hiring path.
const replies=[
 {label:'Describe a relevant skill and a real example',detail:'Knowledge, field skill and confidence matter',bonus:26},
 {label:'Explain how you would learn on the job',detail:'Show willingness to improve',bonus:14},
 {label:'Promise results you cannot guarantee',detail:'A risky answer may undermine trust',bonus:-22}
];
export function interviewOptions(s,j){
 const allowed=s.alive&&s.age>=18&&!s.retired&&!s.business&&!s.profession&&!s.justice?.years&&!s.justice?.case&&s.job?.id!==j.id&&s.education>=j.education&&s.stats.knowledge>=j.knowledge&&s.actions>0&&s.interviewHistory?.at(-1)?.age!==s.age;
 return replies.map((r,i)=>({id:'interview:'+j.id+':'+i,label:r.label,detail:r.detail,enabled:!!allowed}));
}
export function interviewCommands(s,careers){if(s.age<18||s.retired||s.business||s.profession||s.justice?.years||s.justice?.case||s.interviewHistory?.at(-1)?.age===s.age)return [];return careers.filter(j=>s.job?.id!==j.id&&s.education>=j.education&&s.stats.knowledge>=j.knowledge).flatMap(j=>interviewOptions(s,j));}
export function interviewAct(s,id,careers,ctx){
 const [,job,answer]=id.split(':'),j=careers[Number(job)],i=Number(answer);
 if(!j||!interviewOptions({...s,actions:s.actions+1},j).some(c=>c.id===id&&c.enabled))throw Error('Interview unavailable.');
 const score=Math.max(0,Math.min(120,Math.round(26+s.stats.knowledge*.24+s.stats.confidence*.2+(s.skills?.[j.skill]||0)*.16+(s.job?.experience||0)*.06+replies[i].bonus-s.stats.stress*.1+ctx.rng(s)*12)));
 const hired=score>=58;const story=hired?'My interview for '+j.title+' went well. I received a job offer and accepted it.':'My interview for '+j.title+' did not go as I hoped. I was not offered the job.';
 s.interviewHistory=[...(s.interviewHistory||[]),{age:s.age,job:j.id,answer:i,score,hired}].slice(-20);
 ctx.change(s,'confidence',hired?3:-2);ctx.add(s,story,'career',story);
 return hired?j.id:null;
}
export function validateInterviews(s,careers){const h=s.interviewHistory;if(h===undefined)return true;return Array.isArray(h)&&h.length<=20&&h.every((r,i)=>r&&Number.isInteger(r.age)&&r.age>=18&&r.age<=s.age&&(!i||r.age>h[i-1].age)&&Number.isInteger(r.job)&&!!careers[r.job]&&[0,1,2].includes(r.answer)&&Number.isInteger(r.score)&&r.score>=0&&r.score<=120&&r.hired===(r.score>=58));}
