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
const highlightKinds={achievement:['Achievement','✦','gold'],milestone:['Milestone','✦','gold'],decision:['Decision','◇','accent'],relationship:['Relationship','♡','plum'],family:['Family','♡','plum'],legacy:['Legacy','◈','accent']};
export function journalAccent(entry){const row=highlightKinds[entry?.kind];return row?{label:row[0],symbol:row[1],tone:row[2]}:null;}
export function journalAgeGroups(entries){
 const counts=new Map();for(const h of entries||[])counts.set(h.age,(counts.get(h.age)||0)+1);return counts;
}
export function journalFocus(entries,highlights=false){return highlights?entries.filter(h=>!!journalAccent(h)):entries;}
