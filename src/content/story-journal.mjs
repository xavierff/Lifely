// Presentation only. Preserve saved chronological order and show the most recent entries first.
export function recentJournal(history,limit=8){
 if(!Array.isArray(history)||!Number.isInteger(limit)||limit<=0)return [];
 return history.slice(-limit).reverse();
}

export function isVisibleJournalEntry(entry){
 return !!entry&&entry.presentation!=='redundant'&&(typeof entry.narrative==='string'&&entry.narrative.trim().length>0||typeof entry.text==='string'&&entry.text.trim().length>0&&entry.text.trim()!=='undefined.');
}
export function visibleJournal(history){return Array.isArray(history)?history.filter(isVisibleJournalEntry):[];}
// Only a newly emitted detailed memory can supersede its own generic action summary.
// Use the pre-action entry object as a boundary; this works when the capped history shifts.
export function redundantActionSummary(history,anchor){
 const start=anchor===null?0:history.indexOf(anchor)+1;
 if(anchor!==null&&start===0)return false;
 return history.slice(start).some(h=>h.presentation!=='redundant'&&typeof h.narrative==='string'&&h.narrative.trim().length>0);
}

export function journalQuality(history){
 const raw=Array.isArray(history)?history:[],visible=visibleJournal(raw);
 const narratives=visible.filter(h=>typeof h.narrative==='string'&&h.narrative.trim());
 const normalized=h=>(h.narrative?.trim()||h.text||'').trim().replace(/\s+/g,' ').toLowerCase();
 const counts=new Map();let adjacentRepeats=0;
 for(let i=0;i<visible.length;i++){const key=normalized(visible[i]);counts.set(key,(counts.get(key)||0)+1);if(i&&key===normalized(visible[i-1]))adjacentRepeats++;}
 const top=[...counts.entries()].sort((a,b)=>b[1]-a[1]).filter(x=>x[1]>1).slice(0,5).map(([text,count])=>({text:text.slice(0,180),count}));
 const byKind={};for(const h of visible){const kind=h.kind||'legacy';const q=byKind[kind]??={entries:0,narratives:0};q.entries++;if(h.narrative?.trim())q.narratives++;}
 return {raw:raw.length,visible:visible.length,narratives:narratives.length,coverage:visible.length?Math.round(1000*narratives.length/visible.length)/10:0,hiddenSummaries:raw.filter(h=>h.presentation==='redundant').length,invalidPlaceholders:raw.filter(h=>h.text?.trim()==='undefined.').length,adjacentRepeats,distinct:counts.size,topRepeated:top,byKind};
}

// Classify recorded entry kinds, not inferred events or sentiment. Unknown kinds remain readable.
const highlightKinds={achievement:['Achievement','✦','gold'],milestone:['Milestone','✦','gold'],decision:['Decision','◇','accent'],relationship:['Relationship','♡','plum'],family:['Family','♡','plum'],legacy:['Legacy','◈','accent'],ripple:['Past decision returns','◇','accent']};
export function journalAccent(entry){const row=highlightKinds[entry?.kind];return row?{label:row[0],symbol:row[1],tone:row[2]}:null;}
export function journalAgeGroups(entries){
 const counts=new Map();for(const h of entries||[])counts.set(h.age,(counts.get(h.age)||0)+1);return counts;
}
export function journalFocus(entries,highlights=false){return highlights?entries.filter(h=>!!journalAccent(h)):entries;}

 // Compact rendering only: adjacent identical routine entries remain distinct in storage.
export function compactJournalRows(entries){
 const rows=[];
 for(const entry of entries||[]){
  const prior=rows.at(-1),prev=prior?.entry;
  if(prev&&entry.age===prev.age&&entry.kind===prev.kind&&!journalAccent(entry)&&entry.text===prev.text&&entry.narrative===prev.narrative){prior.count++;continue;}
  rows.push({entry,count:1});
 }
 return rows;
}
// Only use recorded effects and the actual matching current-age decision. Never infer an outcome from the options.
export function latestDecisionMemory(history,age,last){
 if(!last)return null;
 const entry=visibleJournal(history).findLast(h=>h.kind==='decision');
 return entry?.age===age&&entry.text===last.title+': '+last.choice+'.'?entry:null;
}
export function decisionEffectSummary(last){
 if(!last)return [];
 const names={happiness:'Happiness',health:'Health',knowledge:'Knowledge',confidence:'Confidence',stress:'Stress',reputation:'Reputation',kindness:'Kindness',performance:'Performance',creativity:'Creativity',financialSkill:'Financial skill',experience:'Experience'};
 const fmt=n=>(n>0?'+':'−')+Math.abs(n).toLocaleString('en-US');
 const values=Object.entries(last.changes||{}).filter(([k,v])=>names[k]&&Number.isFinite(v)&&v!==0).map(([k,v])=>({label:names[k],delta:v,text:names[k]+' '+fmt(v)}));
 if(Number.isFinite(last.netWorth)&&last.netWorth)values.push({label:'Net worth',delta:last.netWorth,text:'Net worth '+(last.netWorth>0?'+':'−')+'$'+Math.abs(last.netWorth).toLocaleString('en-US')});
 for(const b of last.bonds||[])if(Number.isFinite(b.change)&&b.change)values.push({label:b.name,delta:b.change,text:b.name+' bond '+fmt(b.change)});
 return values.sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta)).slice(0,5);
}
