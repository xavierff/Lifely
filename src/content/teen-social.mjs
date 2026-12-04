// Same-age school peers only. No adult partner, marriage, or family mechanics are created.
const cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const eligible=s=>s.age>=13&&s.age<=17;
const active=q=>Object.values(q.teen||{}).find(r=>r.status==='crush'||r.status==='dating');
export function teenLabel(q,id){const r=q.teen?.[id];return r?({crush:'Crush',dating:'Dating',declined:'Stayed friends',ended:'Former crush or date'})[r.status]:null;}
export function teenPeerCommands(s,q,p){
 if(!eligible(s))return [];
 const r=q.teen?.[p.id],current=active(q),out=[],put=(verb,label,detail)=>out.push({id:'scene:start:school-social:'+verb+':'+p.id,label,detail,enabled:s.actions>0&&q.last[p.id]!==s.age});
 if(!r&&!current)put('crush','Get to know '+p.name,'A crush can develop into friendship or dating');
 if(r?.status==='crush'){put('askout','Ask '+p.name+' out','Respect their answer; trust and rivalry matter');put('moveon','Stay friends with '+p.name,'Let go of the crush without pressure');}
 if(r?.status==='dating'){put('teendate','Go on a date with '+p.name,'A casual, age-appropriate outing');put('moveon','End the relationship with '+p.name,'Stay respectful and move on');}
 return out;
}
export function teenPeerAct(s,q,p,verb,ctx){
 if(!p||!eligible(s))throw Error('Teen interaction unavailable.');
 q.teen??={};let r=q.teen[p.id],story;
 if(verb==='crush'){r=q.teen[p.id]={status:'crush',startedAge:s.age,updatedAge:s.age};p.trust=cap(p.trust+5);ctx.change(s,'happiness',2);story='I realized I had a crush on '+p.name+' and spent time getting to know them.';}
 else if(verb==='askout'){const yes=p.trust>=65&&p.rivalry<=25&&ctx.rng(s)<.8;r.status=yes?'dating':'declined';ctx.change(s,yes?'happiness':'confidence',yes?6:1);if(yes)p.trust=cap(p.trust+5);story=yes?p.name+' agreed to go out with me! We decided to take things slowly.':p.name+' wanted to stay friends. I respected their answer, even though I was disappointed.';}
 else if(verb==='teendate'){p.trust=cap(p.trust+6);p.rivalry=cap(p.rivalry-3);ctx.change(s,'happiness',4);const plans=['shared a snack after school','walked around a local festival','laughed over a board game','went to a school event together'];story='I '+plans[(s.age+p.preference)%plans.length]+' with '+p.name+'.';}
 else if(verb==='moveon'){story=r.status==='dating'?'I ended my relationship with '+p.name+' kindly. We agreed to give each other space.':'I decided to stay friends with '+p.name+'.';r.status='ended';ctx.change(s,'stress',-2);}
 else throw Error('Unknown teen interaction.');
 r.updatedAge=s.age;q.last[p.id]=s.age;return story;
}
export function teenYear(s,q,peers,ctx){if(s.age<18)return;const r=active(q);if(!r)return;const p=peers.find(p=>q.teen[p.id]===r);r.status='ended';r.updatedAge=18;const text='My school crush or teenage relationship with '+p.name+' became part of my school memories as adulthood began.';q.history=[...q.history,{age:s.age,text}].slice(-24);ctx.add(s,text,'people',text);}
export function validateTeen(s,q,ids){if(q.teen===undefined)return true;const t=q.teen;if(!t||typeof t!=='object'||Array.isArray(t))return false;const entries=Object.entries(t);return entries.length<=4&&entries.filter(([,r])=>r?.status==='crush'||r?.status==='dating').length<=(s.age<18?1:0)&&entries.every(([id,r])=>ids.has(id)&&r&&['crush','dating','declined','ended'].includes(r.status)&&Number.isInteger(r.startedAge)&&r.startedAge>=13&&r.startedAge<=17&&Number.isInteger(r.updatedAge)&&r.updatedAge>=r.startedAge&&r.updatedAge<=Math.min(s.age,r.status==='ended'?18:17));}
