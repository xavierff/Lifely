// Presentation only. Preserve saved chronological order and show the most recent entries first.
export function recentJournal(history,limit=8){
 if(!Array.isArray(history)||!Number.isInteger(limit)||limit<=0)return [];
 return history.slice(-limit).reverse();
}
