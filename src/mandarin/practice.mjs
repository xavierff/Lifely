import {vocabulary} from './catalog.mjs';
// Practice uses its own deterministic order, never the simulation RNG.
export function buildPractice(ids=[],offset=0,limit=10){
 const byId=new Map(vocabulary.map(w=>[w.id,w]));
 const pool=[...new Map([...ids.map(id=>byId.get(id)).filter(Boolean),...vocabulary].map(w=>[w.id,w])).values()];
 const size=Math.min(Math.max(0,limit),pool.length),start=((offset%pool.length)+pool.length)%pool.length;
 return Array.from({length:size},(_,i)=>{
  const word=pool[(start+i)%pool.length],mode=i%2?'recognition':'listening';
  const distractors=[],seen=new Set([word.meaning.trim().toLowerCase()]);
  for(let j=1;j<pool.length&&distractors.length<3;j++){
   const candidate=pool[(start+i+j*17)%pool.length],meaning=candidate.meaning.trim().toLowerCase();
   if(!seen.has(meaning)){seen.add(meaning);distractors.push(candidate);}
  }
  const options=[...distractors];options.splice((start+i)% (options.length+1),0,word);
  return {word,mode,options};
 });
}
export function chooseMandarinVoice(voices=[]){
 return voices.filter(v=>typeof v.identifier==='string'&&/^(zh[-_]?(CN|Hans|TW)|cmn)(?:[-_]|$)/i.test(v.language||''))
 .sort((a,b)=>score(b)-score(a))[0]||null;
}
function score(v){return (/^(zh[-_](CN|Hans)|cmn)/i.test(v.language)?4:0)+(v.quality==='Enhanced'?2:0);}
