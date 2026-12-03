import test from 'node:test';import assert from 'node:assert/strict';
import {activityMenuGroups,activityIconColors,relationshipMood,pageLabels} from '../src/content/game-pages.mjs';
import {storySpotlight} from '../src/content/event-art.mjs';
import {everydayComedyCards} from '../src/content/everyday-comedy.mjs';
import {relationshipDramaBundle} from '../src/content/relationship-drama.mjs';
test('activity groups put playable routes first and preserve each available route exactly once',()=>{
 const ids=['world-search','world-paths','life-activities','life-arcade','life-outings','world-games','world-events','world-cities','life-ambitions','future-route'];const entries=ids.map(id=>({id,tab:id.startsWith('life')?'Life':'World'}));const g=activityMenuGroups(entries);
 assert.equal(g[0].label,'PLAY & EXPLORE');assert.equal(g[0].items[0].id,'life-arcade');assert.deepEqual(g.flatMap(x=>x.items).map(x=>x.id).sort(),ids.slice().sort());assert.deepEqual(activityMenuGroups([]),[]);assert.notDeepEqual(activityIconColors('life-arcade'),activityIconColors('life-outings'));
});
test('all 12 comedy openings have distinct visual cues and follow-ups reuse the correct cue',()=>{
 const cards=everydayComedyCards(1263),opens=cards.filter(e=>e.arcStart);assert.equal(new Set(opens.map(e=>storySpotlight(e,e.category).symbol)).size,12);
 for(const e of opens){assert.equal(storySpotlight(e,e.category).label,'Plot twist!');for(const id of e.followIds){const f=cards.find(c=>c.id===id);assert.equal(storySpotlight(f,f.category).symbol,storySpotlight(e,e.category).symbol);assert.equal(storySpotlight(f,f.category).label,'Remember this?');}}
});
test('all six relationship dramas and their callbacks have matching visual identities',()=>{
 const {cards}=relationshipDramaBundle(1311);const opens=cards.filter(e=>e.arcStart);assert.equal(new Set(opens.map(e=>storySpotlight(e,e.category).symbol)).size,6);
 for(const e of opens){assert.equal(storySpotlight(e,e.category).label,'Relationship drama');for(const id of e.followIds.filter(Number.isInteger)){const f=cards.find(c=>c.id===id);assert.equal(storySpotlight(f,f.category).symbol,storySpotlight(e,e.category).symbol);assert.equal(storySpotlight(f,f.category).label,'The story continues');}}
});
test('relationship mood reflects real bond and rivalry without editing the character',()=>{
 const p={alive:true,bond:90,world:{rivalry:0}},before=JSON.stringify(p);assert.equal(relationshipMood(p).label,'Very close');assert.equal(relationshipMood({...p,bond:60}).label,'Getting along');assert.equal(relationshipMood({...p,bond:40}).label,'Growing apart');assert.equal(relationshipMood({...p,world:{rivalry:70}}).label,'Strained');assert.equal(relationshipMood({...p,alive:false}).label,'Remembered');assert.equal(JSON.stringify(p),before);
});
