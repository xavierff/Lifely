import {visibleJournal} from './story-journal.mjs';
import {journalText} from './life-narrative.mjs';
import {memoryArchiveView} from './memory-archive.mjs';
// This is a read-only autobiography of retained evidence, not a generated simulation.
const eras=[{id:'childhood',label:'Where it all began',min:0,max:12},{id:'teen',label:'Finding my own way',min:13,max:17},{id:'young',label:'Becoming an adult',min:18,max:34},{id:'adult',label:'Building a life',min:35,max:59},{id:'later',label:'Looking back',min:60,max:110}];
const validAge=(age,max)=>Number.isInteger(age)&&age>=0&&age<=max;
const clean=s=>typeof s==='string'?s.trim():'';
const rank=h=>h.kind==='milestone'?5:h.kind==='decision'?4:h.kind==='achievement'?3:h.kind==='people'?2:1;
const episodeOutcomes=new Set(['reconciled','clarified','fractured','complicated']);
export function lifetimeMemoir(s){
 const age=Number.isInteger(s?.age)?Math.max(0,s.age):0;
 const history=visibleJournal(s?.history).filter(h=>validAge(h.age,age)),archive=memoryArchiveView(s);
 const key=h=>JSON.stringify([h.age,h.kind,h.text]);const currentKeys=new Set(history.map(key));
 const archived=Object.values(archive.records).filter(h=>validAge(h.age,age)&&!currentKeys.has(key(h)));
 const decisions=(s?.chronicle?.entries||[]).filter(e=>e&&e.turning&&validAge(e.age,age)&&clean(e.title)&&clean(e.choice));
 const decisionKeys=new Set(decisions.map(e=>JSON.stringify([e.age,e.title+': '+e.choice+'.'])));
 const director=s?.world?.storyDirector||{};
 const allEpisodes=new Map([...Object.values(archive.episodes),...(director.completed||[])].filter(e=>e&&!e.sourceLife).map(e=>[e.id,e]));
 const episodes=[...allEpisodes.values()].filter(e=>e&&!e.sourceLife&&episodeOutcomes.has(e.outcome)&&validAge(e.endedAge,age)&&clean(e.id)&&clean(e.title)&&Array.isArray(e.choices)&&e.choices.length===3);
 const echoById=new Map([...Object.values(archive.episodes).map(e=>e.archivedEcho).filter(Boolean),...(director.echoes||[])].filter(e=>e&&e.status==='resolved'&&validAge(e.resolvedAge,age)&&clean(e.text)).map(e=>[e.id,e]));
 const threads=episodes.map(e=>{const echo=echoById.get('echo-'+e.id),linked=echo&&echo.firstId===e.firstId&&echo.secondId===e.secondId&&echo.resolvedAge>=e.endedAge?echo:null;
 return {id:e.id,age:e.endedAge,title:e.title,people:[e.firstName,e.secondName].filter(clean),outcome:e.outcome,memory:clean(e.memory)||('This story ended '+e.outcome+'.'),choice:clean(e.choices.at(-1)?.choice),echo:linked?{age:linked.resolvedAge,text:linked.text}:null};});
 const records=[];
 for(const [i,h] of [...archived,...history].entries()){
  const text=clean(journalText(h));if(!text)continue;
  // A matching structured turning point supplies a recorded choice and impact instead of a duplicate.
  if(h.kind==='decision'&&decisionKeys.has(JSON.stringify([h.age,h.text])))continue;
  records.push({id:'journal-'+i,age:h.age,text,kind:h.kind||'story',priority:rank(h),order:i});
 }
 for(const [i,e] of decisions.entries())records.push({id:'decision-'+e.id,age:e.age,text:e.title+'. My choice: '+e.choice+'.'+(clean(e.impact)?' '+e.impact:''),kind:'turning point',priority:6,order:archived.length+history.length+i});
 // Director links are shown separately to avoid repeating the corresponding journal entry.
 const chapters=eras.filter(e=>e.min<=age).map(e=>{
  const rows=records.filter(r=>r.age>=e.min&&r.age<=e.max).sort((a,b)=>b.priority-a.priority||b.age-a.age||b.order-a.order);
  const chosen=[],seen=new Set();for(const r of rows){const key=r.age+'|'+r.text;if(seen.has(key))continue;seen.add(key);chosen.push(r);if(chosen.length===3)break;}
  const saved=Object.values(archive.records).filter(h=>h.age>=e.min&&h.age<=Math.min(e.max,age)).sort((a,b)=>a.age-b.age).map(h=>({id:'saved-'+h.age+'-'+h.kind,age:h.age,kind:h.kind,text:journalText(h)}));
  return {...e,end:Math.min(e.max,age),recordCount:rows.length,memories:chosen.sort((a,b)=>a.age-b.age||a.order-b.order),saved};
 });
 const people=new Map();
 for(const e of episodes)for(const [id,name] of [[e.firstId,e.firstName],[e.secondId,e.secondName]]){
  if(!clean(id)||!clean(name))continue;const p=people.get(id)||{id,name,stories:[]};p.stories.push({id:e.id,age:e.endedAge,title:e.title});people.set(id,p);
 }
 const recurring=[...people.values()].filter(p=>new Set(p.stories.map(x=>x.id)).size>=2).map(p=>({...p,stories:p.stories.sort((a,b)=>a.age-b.age).slice(-3)})).sort((a,b)=>b.stories.length-a.stories.length||a.name.localeCompare(b.name)).slice(0,4);
 return {name:clean(s?.name)||'My life',age,alive:s?.alive!==false,chapters,threads:threads.sort((a,b)=>b.age-a.age).slice(0,6),recurring,archivedCount:Object.values(archive.records).filter(h=>validAge(h.age,age)).length,ancestors:archive.ancestors.slice().reverse(),retainedEntries:history.length,earliestAge:history.length?Math.min(...history.map(h=>h.age)):null};
}
