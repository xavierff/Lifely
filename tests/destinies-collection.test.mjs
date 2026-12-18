import {advanceResolvedYear} from './destiny-year-helper.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {createLife,currentEvent,choose,act,validLife} from '../src/destinies/engine.mjs';
import {COLLECTION_KEY,mergeCollection,validCollection,syncCollection,collectionView} from '../src/destinies/collection.mjs';
import {writeLifeSlot} from '../src/save-recovery.mjs';
import {archiveTimeline,discardArchive} from '../src/destinies/timeline-library.mjs';
const mem=()=>{const m=new Map([['lifely.save.v2','real']]);return {m,getItem:async k=>m.get(k)??null,setItem:async(k,v)=>m.set(k,v),removeItem:async k=>m.delete(k)}};
function completed(pack){let g=createLife(pack,'collection-'+pack);while(currentEvent(g))g=choose(g,currentEvent(g).choices[0].id);while(g.state.alive)g=advanceResolvedYear(g);return g}
test('collection deduplicates real earned fictional endings and excludes living lives',()=>{const g=completed('tide'),p=mergeCollection(null,[g,g,createLife('echo','living')]);assert.equal(p.endings.length,1);assert.ok(validCollection(p));assert.equal(collectionView(p).endings.length,15);assert.equal(collectionView(p).endingCount,1);assert.equal(collectionView(p).endings.filter(x=>x.unlocked).length,1);assert.equal(validCollection({...p,endings:['forged']}),false)});
test('earned ending survives archive discard and never touches realistic save',async()=>{const s=mem(),g=completed('echo');await writeLifeSlot(s,'lifely.destinies.v1.slot.1',g,validLife);await archiveTimeline(s,0,g.id);await discardArchive(s,0,g.id);const c=await syncCollection(s,[]);assert.equal(c.endings.length,1);assert.equal(s.m.get('lifely.save.v2'),'real');assert.ok(s.m.has(COLLECTION_KEY))});
test('corrupt collection is preserved and cannot silently erase archive',async()=>{const s=mem(),g=completed('crown');await writeLifeSlot(s,'lifely.destinies.v1.slot.1',g,validLife);await archiveTimeline(s,0,g.id);s.m.set(COLLECTION_KEY,'invalid');await assert.rejects(()=>discardArchive(s,0,g.id));assert.equal(s.m.get(COLLECTION_KEY),'invalid');assert.ok(s.m.has('lifely.destinies.v1.slot.1.archive'))});

