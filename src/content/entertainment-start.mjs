import {randomLifeOptions} from './replayability.mjs';
const names=[
 ['Jordan Brooks','Maya Carter','Oliver Reed','Sofia Morgan','Alex Rivera','Harper James',"Avery Mitchell","Noah Williams","Lena Park","Kai Thompson","Riley Hayes","Gabriel Santos"],
 ['Nadia Putri','Rizky Pratama','Dewi Santoso','Arif Wijaya','Ayu Lestari','Dimas Saputra',"Bima Saputra","Intan Maharani","Fajar Hidayat","Sari Lestari","Rani Kusuma","Aditya Nugraha"],
 ['Haruto Sato','Yui Tanaka','Ren Suzuki','Hana Ito','Sora Nakamura','Aoi Mori',"Akira Tanaka","Mio Hayashi","Hikaru Mori","Rina Watanabe","Kenta Abe","Yuna Kato"],
 ['Charlie Martin','Amelia Roy','Noah Wilson','Emma Chen','Lucas Tremblay','Avery Singh',"Elliot Fraser","Léa Dubois","Mia Tremblay","Samira Khan","Theo Nguyen","Jamie Scott"],
 ['Oliver Bennett','Isla Clarke','Arthur Davies','Freya Wilson','Leo Patel','Mia Robinson',"Freddie Shaw","Amara James","Molly Hughes","Theo Walsh","Zara Ahmed","Finn Campbell"],
 ['Jack Taylor','Ruby Mitchell','Liam Kelly','Chloe Nguyen','Finn Walker','Grace Brown',"Matilda Evans","Oscar Wright","Sienna Hall","Hugo Wilson","Ari Cooper","Evie Brown"]
];
export function freshLifeDraft(seed,countryCount){
 const d=randomLifeOptions(seed,countryCount),pool=names[d.country]||names[0];
 const index=((Number(seed)>>>0)^0x5f356495)>>>0;
 // Royal beginnings are a rare surprise rather than one quarter of randomized lives.
 const u=(Math.imul(index^0x9e3779b9,0x85ebca6b)>>>0)/4294967296;
 const background=u<.30?'modest':u<.82?'ordinary':u<.98?'comfortable':'royal';
 return {...d,background,name:pool[index%pool.length],mode:'balanced'};
}
// Free means genuinely empty; invalid and recovered saves are never silently replaced.
export const emptyLifeSlot=summaries=>[1,2,3].find(i=>!summaries[i])??null;
