import {sentenceExercises} from './sentence-data.mjs';
const byId=new Map(sentenceExercises.map(q=>[q.id,q]));
export function buildSentenceRound(history=[],offset=0,limit=8){
 const seen=new Set((Array.isArray(history)?history:[]).filter(h=>h?.kind==='decision'&&h.presentation!=='redundant').map(h=>JSON.stringify([h.text,h.narrative])));
 const actual=sentenceExercises.filter(q=>q.sourceText&&seen.has(JSON.stringify([q.sourceText,q.sourceNarrative])));
 const other=sentenceExercises.filter(q=>!actual.includes(q));
 const pool=[...actual,...other],start=((Math.max(0,Number.isInteger(offset)?offset:0))%pool.length),n=Math.min(pool.length,Math.max(0,Number.isInteger(limit)?limit:8));
 return Array.from({length:n},(_,i)=>({...pool[(start+i)%pool.length],personal:actual.includes(pool[(start+i)%pool.length])}));
}
export function sentenceTiles(q){
 if(!q?.parts?.length)return [];
 const items=q.parts.map((p,i)=>({...p,id:i}));
 // Reverse and rotate if needed; do not mutate source or consume game RNG.
 return items.reverse();
}
export function checkSentence(q,ids){
 if(!q?.parts?.length||!Array.isArray(ids)||ids.length!==q.parts.length||new Set(ids).size!==ids.length||ids.some(i=>!Number.isInteger(i)||i<0||i>=q.parts.length))return false;
 // Identical word tiles are interchangeable.
 return ids.map(i=>q.parts[i].hanzi).join('')===q.parts.map(x=>x.hanzi).join('');
}
export function sentenceHint(q,ids){
 if(!q?.parts?.length||!Array.isArray(ids)||ids.length>=q.parts.length||new Set(ids).size!==ids.length||ids.some((id,i)=>q.parts[id]?.hanzi!==q.parts[i].hanzi))return null;
 return q.parts.findIndex((p,i)=>!ids.includes(i)&&p.hanzi===q.parts[ids.length].hanzi);
}
export function retrySentences(ids,history=[]){const personal=new Map(buildSentenceRound(history,0,sentenceExercises.length).map(q=>[q.id,q.personal]));return [...new Set(ids)].map(id=>byId.get(id)).filter(Boolean).map(q=>({...q,personal:!!personal.get(q.id)}));}
