import test from 'node:test';
import assert from 'node:assert/strict';
import {eventArt,eventArtIds,milestoneArtwork} from '../src/content/event-art.mjs';
test('art selects eight original compositions without changing event data',()=>{
 const cases=[['A birthday party','family','birthday'],['Graduation day','school','graduation'],['A wedding invitation','relationship','wedding'],['A promotion','career','career'],['A new sibling','family','family'],['A medical check','health','health'],['A hearing','justice','justice'],['An unexpected day','unknown','everyday']];
 for(const [title,category,id] of cases){const e=Object.freeze({title});assert.equal(eventArt(e,category).id,id);}
 assert.equal(eventArtIds.length,8);assert.equal(new Set(eventArtIds).size,8);
});
test('art handles missing titles and unknown categories without fabricating an event',()=>{assert.equal(eventArt(null,null).id,'everyday');assert.equal(eventArt({},'health').id,'health');});

test('milestone art depicts only actual recorded celebrations with deterministic priority',()=>{for(const [titles,id] of [[['A marriage begins'],'wedding'],[['Welcomed Alex'],'family'],[['Education milestone'],'graduation'],[['Reached age 18'],'birthday'],[['Reached age 18','A marriage begins'],'wedding']]){const a=milestoneArtwork({titles});assert.equal(eventArt(a.event,a.category).id,id);}assert.equal(milestoneArtwork({titles:['Achievement: New goal']}),null);assert.equal(milestoneArtwork(null),null);});
