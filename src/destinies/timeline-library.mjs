// Fictional-only archive lifecycle; never accept arbitrary storage keys.
import {SLOT_KEYS,validLife} from './engine.mjs';
import {readLifeSlot,writeLifeSlot,parseValidated} from '../save-recovery.mjs';
import {syncCollection} from './collection.mjs';
const keyFor=i=>{if(!Number.isInteger(i)||i<0||i>=SLOT_KEYS.length)throw Error('Invalid timeline slot');return SLOT_KEYS[i]};
const archiveKey=i=>keyFor(i)+'.archive';
export async function readArchive(storage,i){const raw=await storage.getItem(archiveKey(i));return {game:parseValidated(raw,validLife),invalid:raw!=null&&!parseValidated(raw,validLife)}}
export async function readTimelineLibrary(storage){return Promise.all(SLOT_KEYS.map(async(key,i)=>({...await readLifeSlot(storage,key,validLife),archive:await readArchive(storage,i)})))}
export async function archiveTimeline(storage,i,expectedId){const key=keyFor(i),result=await readLifeSlot(storage,key,validLife),g=result.game;if(!g||g.id!==expectedId)throw Error('Timeline changed or could not be validated.');const raw=JSON.stringify(g),old=await storage.getItem(archiveKey(i));if(old!=null&&old!==raw)throw Error('This slot already has an archive. Restore or remove that archive first.');
 await storage.setItem(archiveKey(i),raw);if(await storage.getItem(archiveKey(i))!==raw)throw Error('Archive verification failed. Active save retained.');
 // Clear recovery copies first, then the primary. An interrupted removal leaves a verified archive.
 for(const suffix of ['.pending','.backup',''])await storage.removeItem(key+suffix);
 if((await readLifeSlot(storage,key,validLife)).game)throw Error('Archive saved but active slot could not be cleared.');
 return g;
}
export async function restoreArchive(storage,source,destination,expectedId){const key=keyFor(destination),a=await readArchive(storage,source),target=await readLifeSlot(storage,key,validLife);if(!a.game||a.game.id!==expectedId)throw Error('Archive changed or is unreadable.');if(target.game||target.invalid)throw Error('Choose an empty active slot.');const library=await readTimelineLibrary(storage);if(library.some(x=>x.game?.id===a.game.id))throw Error('This timeline is already active.');
 // Restore as a copy; original archive remains until explicitly discarded.
 await writeLifeSlot(storage,key,a.game,validLife);return a.game;
}
export async function discardArchive(storage,i,expectedId){const a=await readArchive(storage,i);if(!a.game||a.game.id!==expectedId)throw Error('Archive changed or is unreadable.');await syncCollection(storage,[a.game]);await storage.removeItem(archiveKey(i));}
export async function repairTimeline(storage,i,expectedId){const key=keyFor(i),r=await readLifeSlot(storage,key,validLife);if(!r.game||r.game.id!==expectedId)throw Error('Timeline changed or is unreadable.');await writeLifeSlot(storage,key,r.game,validLife);return r.game;}
export function renameTimeline(g,name){const clean=String(name??'').trim().slice(0,48);if(!validLife(g)||!clean)throw Error('Enter a timeline name.');return {...g,name:clean};}
