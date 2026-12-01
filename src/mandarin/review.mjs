// Optional recall scheduling, independent of the life simulation and its RNG.
export const DAY=86400000;
export const AGAIN=600000;
export const intervals=Object.freeze([1,3,7,14,30]);
export function sanitizeReview(raw,validIds){
 const result={};
 if(!raw||typeof raw!=='object'||Array.isArray(raw))return result;
 for(const id of validIds){
  if(!Object.prototype.hasOwnProperty.call(raw,id))continue;
  const r=raw[id];
  if(!r||!Number.isSafeInteger(r.dueAt)||r.dueAt<0||!Number.isInteger(r.stage)||r.stage<0||r.stage>intervals.length)continue;
  result[id]={dueAt:r.dueAt,stage:r.stage};
 }
 return result;
}
export function dueWords(saved,review,now=Date.now()){
 return [...new Set(saved)].filter(id=>!review[id]||review[id].dueAt<=now)
  .sort((a,b)=>(review[a]?.dueAt??0)-(review[b]?.dueAt??0));
}
export function rateWord(previous,rating,now=Date.now()){
 if(rating!=='again'&&rating!=='known')throw new Error('Unknown recall rating');
 if(!Number.isSafeInteger(now)||now<0||now>Number.MAX_SAFE_INTEGER-30*DAY)throw new Error('Invalid review time');
 if(rating==='again')return {stage:0,dueAt:now+AGAIN};
 const stage=Math.min(intervals.length,(previous?.stage??0)+1);
 return {stage,dueAt:now+intervals[stage-1]*DAY};
}
