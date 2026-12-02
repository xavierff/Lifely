// One validated snapshot per slot. Reuse for game selection, collection merging and summaries.
export const lifeSlots=[1,2,3];
export function slotSummaries(results){
 return Object.fromEntries(lifeSlots.map((i,index)=>{const r=results[index],g=r.game;return [i,g?{name:g.name,age:g.age,generation:g.generation,recovered:r.source!=='primary'}:r.invalid?{invalid:true}:null];}));
}
export async function loadLifeSlots(read){return Promise.all(lifeSlots.map(i=>read(i)));}
export async function loadStartup({readSelected,readSlot,readProfile,readBackupProfile,parseProfile,emptyProfile,mergeLife,worth}){
 const [rawSelected,results,rawProfile]=await Promise.all([readSelected(),loadLifeSlots(readSlot),readProfile()]);
 const n=Number(rawSelected),selected=lifeSlots.includes(n)?n:1,result=results[selected-1];
 let profile=parseProfile(rawProfile)||parseProfile(await readBackupProfile())||emptyProfile();
 for(const r of results)if(r.game)profile=mergeLife(profile,r.game,worth(r.game));
 return {selected,result,profile,summaries:slotSummaries(results)};
}
