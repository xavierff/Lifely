import {randomLifeOptions} from './replayability.mjs';
const names=[
 ['Jordan Brooks','Maya Carter','Oliver Reed','Sofia Morgan','Alex Rivera','Harper James'],
 ['Nadia Putri','Rizky Pratama','Dewi Santoso','Arif Wijaya','Ayu Lestari','Dimas Saputra'],
 ['Haruto Sato','Yui Tanaka','Ren Suzuki','Hana Ito','Sora Nakamura','Aoi Mori'],
 ['Charlie Martin','Amelia Roy','Noah Wilson','Emma Chen','Lucas Tremblay','Avery Singh'],
 ['Oliver Bennett','Isla Clarke','Arthur Davies','Freya Wilson','Leo Patel','Mia Robinson'],
 ['Jack Taylor','Ruby Mitchell','Liam Kelly','Chloe Nguyen','Finn Walker','Grace Brown']
];
export function freshLifeDraft(seed,countryCount){
 const d=randomLifeOptions(seed,countryCount),pool=names[d.country]||names[0];
 const index=((Number(seed)>>>0)^0x5f356495)>>>0;
 return {...d,name:pool[index%pool.length],mode:'balanced'};
}
// Free means genuinely empty; invalid and recovered saves are never silently replaced.
export const emptyLifeSlot=summaries=>[1,2,3].find(i=>!summaries[i])??null;
