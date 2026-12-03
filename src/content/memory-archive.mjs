// Bounded, append-only selected memories: at most one record per age and kind.
const ageOK=a=>Number.isInteger(a)&&a>=0&&a<=110;
const str=(s,n=1600)=>typeof s==='string'&&s.trim()?s.trim().slice(0,n):'';
const kinds=new Set(['milestone','decision','people']);
const outcomes=new Set(['reconciled','clarified','fractured','complicated']);
export const emptyMemoryArchive=()=>({version:1,records:{},episodes:{},ancestors:[]});
function journalRecord(a,h){
 if(!h||!ageOK(h.age)||!kinds.has(h.kind)||h.presentation==='redundant'||!str(h.text)||h.text.trim()==='undefined.')return;
 // First qualifying record in each slot is permanent. Generic people notices are not personal memories.
 if(h.kind==='people'&&!str(h.narrative))return;
 const key=h.age+':'+h.kind;
 if(!Object.hasOwn(a.records,key))a.records[key]={age:h.age,kind:h.kind,text:str(h.text),...(str(h.narrative)?{narrative:str(h.narrative)}:{})};
}
function episodeRecord(a,e){
 if(!e||e.sourceLife||!outcomes.has(e.outcome)||!ageOK(e.endedAge)||!str(e.id,180)||!str(e.title,180)||e.choices?.length!==3)return;
 const key=String(e.endedAge);
 if(Object.hasOwn(a.episodes,key))return;
 a.episodes[key]={id:str(e.id,180),age:e.endedAge,endedAge:e.endedAge,title:str(e.title,180),firstId:str(e.firstId,180),secondId:str(e.secondId,180),firstName:str(e.firstName,80),secondName:str(e.secondName,80),outcome:e.outcome,memory:str(e.memory),choices:e.choices.map(c=>({choice:str(c.choice,200)}))};
}
function echoRecord(a,e){
 if(!e||e.status!=='resolved'||!ageOK(e.resolvedAge)||!str(e.text))return;
 const match=Object.values(a.episodes).find(x=>'echo-'+x.id===e.id&&x.firstId===e.firstId&&x.secondId===e.secondId&&e.resolvedAge>=x.endedAge);
 if(match&&!match.archivedEcho)match.archivedEcho={id:e.id,status:'resolved',resolvedAge:e.resolvedAge,firstId:e.firstId,secondId:e.secondId,text:str(e.text)};
}
function hydrate(s){
 const a=emptyMemoryArchive();
 for(const h of s?.history||[])journalRecord(a,h);
 for(const e of s?.world?.storyDirector?.completed||[])episodeRecord(a,e);
 for(const e of s?.world?.storyDirector?.echoes||[])echoRecord(a,e);
 return a;
}
const ensure=s=>s.memoryArchive??=hydrate(s);
export function archiveJournal(s,h){journalRecord(ensure(s),h);}
export function archiveEpisode(s,e){episodeRecord(ensure(s),e);}
export function archiveEcho(s,e){echoRecord(ensure(s),e);}
export function memoryArchiveView(s){return s?.memoryArchive||hydrate(s);}
export function inheritMemoryArchive(next,old){
 const prior=memoryArchiveView(old),a=emptyMemoryArchive();
 const rows=Object.values(prior.records).filter(h=>h.age<=old.age).sort((a,b)=>a.age-b.age);
 const early=rows.find(h=>h.kind==='decision')||rows[0],late=rows.slice().reverse().find(h=>h.kind==='decision'||h.kind==='milestone');
 const memories=[early,late].filter((h,i,all)=>h&&all.indexOf(h)===i).map(h=>({age:h.age,text:str(h.narrative||h.text,600)}));
 a.ancestors=[...prior.ancestors,{name:str(old.name,80)||'Previous life',generation:old.generation,age:old.age,memories}].slice(-5);
 next.memoryArchive=a;
}
export function validateMemoryArchive(a){
 if(a===undefined)return true;
 const text=(v,n=1600)=>typeof v==='string'&&v.length<=n;
 const dict=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
 if(!a||a.version!==1||!dict(a.records)||!dict(a.episodes)||!Array.isArray(a.ancestors)||a.ancestors.length>5)return false;
 const rows=Object.entries(a.records),episodes=Object.entries(a.episodes);
 return rows.length<=333&&rows.every(([k,h])=>h&&ageOK(h.age)&&k===h.age+':'+h.kind&&kinds.has(h.kind)&&text(h.text)&&h.text.trim()&&(h.narrative===undefined||text(h.narrative)))&&
 episodes.length<=111&&episodes.every(([k,e])=>e&&ageOK(e.endedAge)&&e.age===e.endedAge&&k===String(e.endedAge)&&text(e.id,180)&&text(e.title,180)&&text(e.firstId,180)&&text(e.secondId,180)&&text(e.firstName,80)&&text(e.secondName,80)&&outcomes.has(e.outcome)&&text(e.memory)&&Array.isArray(e.choices)&&e.choices.length===3&&e.choices.every(c=>c&&text(c.choice,200))&&(!e.archivedEcho||(e.archivedEcho.id==='echo-'+e.id&&e.archivedEcho.firstId===e.firstId&&e.archivedEcho.secondId===e.secondId&&e.archivedEcho.status==='resolved'&&ageOK(e.archivedEcho.resolvedAge)&&e.archivedEcho.resolvedAge>=e.endedAge&&text(e.archivedEcho.text))))&&
 a.ancestors.every(x=>x&&text(x.name,80)&&Number.isInteger(x.generation)&&x.generation>=1&&ageOK(x.age)&&Array.isArray(x.memories)&&x.memories.length<=2&&x.memories.every(h=>h&&ageOK(h.age)&&h.age<=x.age&&text(h.text,600)));
}
