// Named opportunities require recent, observed NPC achievements and existing eligibility.
const kinds=['promotion','career-change','hired','creative-goal','career-goal','service-goal'];
const clip=x=>String(x).slice(0,180);
export function npcOfferSources(s){
 const contacts=s.people.filter(p=>p.alive&&p.age>=18&&p.bond>=70&&p.world).sort((a,b)=>b.bond-a.bond||a.id-b.id),out=[];
 for(const p of contacts){
  const e=p.world.careerJourney?.events.slice().reverse().find(e=>e.generation===s.generation&&e.age<=s.age&&s.age-e.age<=2&&['promotion','career-change','hired'].includes(e.kind));
  if(e&&Number.isInteger(p.world.job))out.push({person:p,source:{kind:e.kind,age:e.age,generation:s.generation,text:clip(e.text)}});
  const goal=s.npcAmbitions?.completed?.slice().reverse().find(a=>a.personId==='person-'+p.id&&a.ending==='achieved'&&a.endedAge<=s.age&&s.age-a.endedAge<=2&&['creative','career','service'].includes(a.track));
  if(goal)out.push({person:p,source:{kind:goal.track+'-goal',age:goal.endedAge,generation:s.generation,text:clip(goal.goal+' — achieved.')}});
 }
 return out;
}
export function attachNpcSource(s,options,careers,jobOK){
 const sources=npcOfferSources(s);
 // A career referral must be in the contact's actual industry, never an unqualified role.
 const referral=sources.find(x=>['promotion','career-change','hired','career-goal'].includes(x.source.kind)&&careers[x.person.world.job]?.industry&&s.stats.reputation>=50&&careers.some(j=>j.industry===careers[x.person.world.job].industry&&jobOK(s,j)&&(!s.job||j.salary>careers[s.job.id].salary)));
 if(referral){const jobs=careers.filter(j=>j.industry===careers[referral.person.world.job].industry&&jobOK(s,j)&&(!s.job||j.salary>careers[s.job.id].salary)).sort((a,b)=>b.salary-a.salary||a.id-b.id),j=jobs[0];const candidate={type:'referral',context:j.title,personId:referral.person.id,personName:referral.person.name,jobId:j.id,cost:0,gross:0,source:referral.source};const i=options.findIndex(x=>x.type==='referral');if(i>=0)options[i]=candidate;else options.push(candidate);}
 for(const [type,kind] of [['commission','creative-goal'],['order','career-goal'],['coaching','service-goal']]){
  const offer=options.find(x=>x.type===type),match=sources.find(x=>x.source.kind===kind);if(offer&&match)Object.assign(offer,{personId:match.person.id,personName:match.person.name,source:match.source});
 }
 return options;
}
export function validNpcOfferSource(a){const x=a.source;if(x===undefined)return true;return !!x&&Number.isSafeInteger(a.personId)&&a.personId>0&&typeof a.personName==='string'&&kinds.includes(x.kind)&&Number.isInteger(x.age)&&x.age>=18&&x.age<=a.offered&&a.offered-x.age<=2&&Number.isInteger(x.generation)&&x.generation>=1&&typeof x.text==='string'&&x.text.length>0&&x.text.length<=180&&({referral:['promotion','career-change','hired','career-goal'],commission:['creative-goal'],order:['career-goal'],coaching:['service-goal']}[a.type]||[]).includes(x.kind);}
