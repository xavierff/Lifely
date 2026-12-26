import {yearTopic,yearSentences} from './year-learning.mjs';
import {sentenceExercises} from './sentence-data.mjs';
import {weakItems} from './adaptive.mjs';
const byId=new Map([...sentenceExercises,...yearSentences].map(q=>[q.id,q]));
const ranks=['beginner','elementary','intermediate','advanced','immersion'];
const sentenceEligible=(q,level)=>ranks.indexOf(q.level||'beginner')<=Math.max(0,ranks.indexOf(level));
export function buildSentenceRound(history=[],offset=0,limit=8,stats={},level='beginner',age){
 const seen=new Set((Array.isArray(history)?history:[]).filter(h=>h?.kind==='decision'&&h.presentation!=='redundant').map(h=>JSON.stringify([h.text,h.narrative])));
 const eligible=sentenceExercises.filter(q=>sentenceEligible(q,level));
 const actual=eligible.filter(q=>q.sourceText&&seen.has(JSON.stringify([q.sourceText,q.sourceNarrative])));
 const other=eligible.filter(q=>!actual.includes(q));
 const baseline=level!=='beginner'?[...actual,...other.filter(q=>q.level===level),...other.filter(q=>q.level!==level)]:[...actual,...other];
 const current=Number.isInteger(age)?yearTopic(age):null,pool=current?[current,...baseline]:baseline,start=((Math.max(0,Number.isInteger(offset)?offset:0))%pool.length),n=Math.min(pool.length,Math.max(0,Number.isInteger(limit)?limit:8));
 const weak=weakItems(stats,'sentence').filter(x=>eligible.some(q=>q.id===x.id)||x.id===current?.id).slice(0,Math.floor(n/2)),priority=weak.map(x=>byId.get(x.id)),rotation=Array.from({length:pool.length},(_,i)=>pool[(start+i)%pool.length]);
 return [...new Set([...(current&&offset===0?[current]:[]),...priority,...rotation])].slice(0,n).map(q=>({...q,personal:actual.includes(q),year:q===current,priority:priority.includes(q)}));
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
export function retrySentences(ids,history=[],level='beginner',age){const personal=new Map(buildSentenceRound(history,0,sentenceExercises.length+1,{},level,age).map(q=>[q.id,q.personal]));return [...new Set(ids)].map(id=>byId.get(id)).filter(q=>q&&sentenceEligible(q,level)).map(q=>({...q,personal:!!personal.get(q.id),year:yearSentences.includes(q)}));}
