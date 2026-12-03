// Shared read-only saved-life directory. No writes, no implicit slot selection.
import {modeCards} from './mode-menu.mjs';
export const savedLifeIdentity=g=>g?.lifeId||g?.id||(g?JSON.stringify(['legacy',g.name,g.rng,g.country,g.generation,g.age]):null);
export function savedLifeRows(mode,rows,preferred=0,nameOf=g=>g.name,ageOf=g=>g.age,aliveOf=g=>g.alive,countryOf=()=>null){
 return rows.flatMap((r,i)=>r?.game?[{mode,slot:i+1,id:savedLifeIdentity(r.game),name:String(nameOf(r.game)||'Saved life'),age:ageOf(r.game),alive:aliveOf(r.game),country:countryOf(r.game),preferred:i===preferred,recovered:r.source!=='primary'}]:r?.invalid?[{mode,slot:i+1,invalid:true}]:[]);
}
export function lifeRequest(mode,action,entry=null){if(!modeCards.some(m=>m.id===mode))throw Error('Unknown game mode');if(!['new','load'].includes(action))throw Error('Unknown life action');if(action==='load'&&(!entry||entry.mode!==mode||entry.invalid||!entry.id||!Number.isInteger(entry.slot)||entry.slot<1||entry.slot>modeCards.find(m=>m.id===mode).capacity))throw Error('Invalid saved life selection');return {mode,action,slot:entry?.slot??null,id:entry?.id??null};}
