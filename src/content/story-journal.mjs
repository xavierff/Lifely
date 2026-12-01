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
