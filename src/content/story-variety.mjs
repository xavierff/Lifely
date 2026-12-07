// Select novelty only from the engine's already eligible pool. No new RNG, state or event IDs.
const count=(s,e)=>s.scenario?.seen?.[e.id]||0;
export function freshAnnualPool(s,pool){
 // Opening/school reservations have already been applied; preserve those exact pools.
 if(pool.every(e=>e.opening||e.schoolLife))return pool;
 const ordinary=pool.filter(e=>e.origin!=='everyday-surprise'),surprises=pool.filter(e=>e.origin==='everyday-surprise');
 // Keep both partitions available so the existing reserved surprise probability is not altered.
 // If a partition is exhausted, favor the least encountered cards rather than leaving a year empty.
 const preferred=list=>{
  if(!list.length)return [];
  const minimum=Math.min(...list.map(e=>count(s,e)));
  return list.filter(e=>count(s,e)===minimum);
 };
 const ids=new Set([...preferred(ordinary),...preferred(surprises)].map(e=>e.id));
 return pool.filter(e=>ids.has(e.id));
}
const affinities={
 Curious:['discovery','education','school','knowledge'],
 Ambitious:['career','security','education'],
 Empathetic:['relationships'],
 Adventurous:['discovery'],
 Resilient:['wellbeing','security'],
 Creative:['discovery','creative','art']
};
export function personalityEventWeight(s,category,theme){
 // Explicit player focus and current needs continue to carry more weight than personality.
 const traits=s.traits||[];
 return traits.some(t=>affinities[t]?.some(k=>k===category||k===theme))?1.28:1;
}
