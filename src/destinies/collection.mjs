// Fictional-only collection, independent of active and archived timeline capacity.
import {validLife,legacyFor} from './engine.mjs';
import {packs} from './catalog.mjs';
import {finales} from './endings.mjs';
import {awardLabels} from './living-world.mjs';
import {validDiscoveries,mergeDiscoveries,discoveryView} from './discoveries.mjs';
import {readLifeSlot,writeLifeSlot} from '../save-recovery.mjs';
export const COLLECTION_KEY='lifely.destinies.collection.v1';
export const endingCards=packs.flatMap(p=>Object.entries(finales[p.id]).map(([ending,beats])=>({id:p.id+':'+ending,pack:p.id,title:beats[0],character:p.name})));
const collectionAwardIds=Object.keys(awardLabels);
export function validCollection(p){return !!p&&p.version===1&&validDiscoveries(p.discoveries)&&Array.isArray(p.endings)&&Array.isArray(p.awards)&&p.endings.length<=endingCards.length&&p.awards.length<=collectionAwardIds.length&&new Set(p.endings).size===p.endings.length&&new Set(p.awards).size===p.awards.length&&p.endings.every(id=>endingCards.some(c=>c.id===id))&&p.awards.every(id=>collectionAwardIds.includes(id))}
export function mergeCollection(p,games){const old=validCollection(p)?p:{version:1,endings:[],awards:[]},endings=new Set(old.endings),awards=new Set(old.awards);const validGames=games.filter(validLife);for(const g of validGames){if(!g.state.alive&&!g.state.person&&legacyFor(g))endings.add(g.pack+':'+g.state.ending);for(const id of g.state.society?.awards||[])if(collectionAwardIds.includes(id))awards.add(id)}return {version:1,endings:[...endings].sort(),awards:[...awards].sort(),discoveries:mergeDiscoveries(old.discoveries,validGames)}}
export async function syncCollection(storage,games){const r=await readLifeSlot(storage,COLLECTION_KEY,validCollection);if(r.invalid)throw Error('Fictional collection data could not be validated; preserved.');const next=mergeCollection(r.game,games);if(r.source!=='primary'||JSON.stringify(r.game)!==JSON.stringify(next))await writeLifeSlot(storage,COLLECTION_KEY,next,validCollection);return next}
export function collectionView(p){const safe=validCollection(p)?p:mergeCollection(null,[]);return {endings:endingCards.map(c=>({...c,unlocked:safe.endings.includes(c.id)})),awards:collectionAwardIds.map(id=>({id,label:awardLabels[id],unlocked:safe.awards.includes(id)})),endingCount:safe.endings.length,awardCount:safe.awards.length,discoveries:discoveryView(safe.discoveries)}}
