// Read-only collection and ending presentation. No simulated rewards or invented memories.
const human=s=>String(s||'').replace(/\b\w/g,c=>c.toUpperCase());
const clamp=n=>Number.isFinite(n)?Math.min(100,Math.max(0,Math.round(n))):0;
export function collectionEntries(kind,{game,profile,milestones=[],challenges=[],careers=[],ribbons=[]}){
 const earned=new Set(profile?.achievements||[]),won=new Set(profile?.challenges||[]),held=new Set(game?.progression?.jobs||[]),collected=new Set(profile?.ribbons||[]);
 const sandbox=game?.replay?.mode==='sandbox';
 if(kind==='achievements')return milestones.map(a=>({id:a.name,name:human(a.name),unlocked:earned.has(a.name)||(!sandbox&&a.unlocked),detail:!sandbox&&a.unlocked?'Unlocked in this life':earned.has(a.name)?'Discovered in another life':'Not yet unlocked',icon:'🏆'}));
 if(kind==='challenges')return challenges.map(c=>({id:c.id,name:c.name,unlocked:!sandbox&&(!!c.completed)||won.has(c.id),detail:c.description,progress:clamp(c.progress),currentComplete:!!c.completed,icon:'🎯'}));
 if(kind==='careers')return careers.map(c=>({id:String(c.id),name:c.title,unlocked:held.has(c.id)||game?.job?.id===c.id,detail:[c.industry,c.skill].filter(Boolean).join(' · ')||'Explore employment opportunities',icon:'💼'}));
 return ribbons.map(r=>({id:r.id,name:r.name,unlocked:collected.has(r.id),detail:r.description,icon:'🎀'}));
}
export function filterCollection(entries,filter='all',query=''){
 const q=String(query).trim().toLowerCase();
 return entries.filter(e=>(filter==='all'||(filter==='unlocked'?e.unlocked:!e.unlocked))&&(!q||[e.name,e.detail].some(x=>String(x||'').toLowerCase().includes(q)))).sort((a,b)=>Number(b.unlocked)-Number(a.unlocked)||(b.progress||0)-(a.progress||0)||a.name.localeCompare(b.name));
}
export function endingHighlights(game,ending,worth,memoir){
 if(!game||game.alive)return null;
 const memories=(memoir?.chapters||[]).flatMap(c=>c.memories||[]).filter(m=>m.kind==='decision'||m.kind==='turning point'||m.kind==='achievement'||m.kind==='milestone').sort((a,b)=>b.age-a.age);
 const chosen=[],seen=new Set();for(const m of memories){if(!m.text||seen.has(m.text))continue;seen.add(m.text);chosen.push({age:m.age,text:m.text});if(chosen.length===3)break;}
 return {name:game.name,age:game.age,death:game.death||'',ribbon:ending?.name||'',description:ending?.description||'',sandbox:game.replay?.mode==='sandbox',worth,achievements:game.achievements?.length||0,challenges:game.completedChallenges?.length||0,careers:new Set(game.progression?.jobs||[]).size,memories:chosen.reverse()};
}
