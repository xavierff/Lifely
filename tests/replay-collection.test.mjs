import test from 'node:test';import assert from 'node:assert/strict';
import {collectionEntries,filterCollection,endingHighlights} from '../src/content/replay-collection.mjs';
import {freshLifeDraft} from '../src/content/entertainment-start.mjs';
test('collection albums distinguish historical unlocks, current progress and sandbox exclusion',()=>{
 const profile={achievements:['first job'],challenges:['old'],ribbons:['ordinary']},game={replay:{mode:'balanced'},progression:{jobs:[2]},job:{id:4}};
 const args={game,profile,milestones:[{name:'first job',unlocked:false},{name:'graduate',unlocked:true}],challenges:[{id:'old',name:'Old challenge',progress:25,completed:false},{id:'new',name:'New challenge',progress:60,completed:false}],careers:[{id:2,title:'Driver'},{id:4,title:'Chef'},{id:7,title:'Electrician'}],ribbons:[{id:'ordinary',name:'Everyday Legacy'},{id:'fortune',name:'Fortune Keeper'}]};
 assert.equal(collectionEntries('achievements',args).filter(x=>x.unlocked).length,2);assert.equal(collectionEntries('achievements',{...args,game:{...game,replay:{mode:'sandbox'}}}).filter(x=>x.unlocked).length,1);
 const challenges=collectionEntries('challenges',args);assert.equal(challenges[0].unlocked,true);assert.equal(challenges[0].progress,25);assert.equal(challenges[0].currentComplete,false);
 assert.deepEqual(filterCollection(collectionEntries('careers',args),'locked').map(x=>x.name),['Electrician']);assert.deepEqual(filterCollection(collectionEntries('ribbons',args),'unlocked','legacy').map(x=>x.id),['ordinary']);
});
test('ending highlights only real retained memories, with no duplicates or fabricated achievements',()=>{
 const game={name:'Sam',age:75,alive:false,achievements:['a'],completedChallenges:['c'],progression:{jobs:[2,2,3]},death:'Natural causes'},memoir={chapters:[{memories:[{age:18,kind:'milestone',text:'Graduated.'},{age:20,kind:'story',text:'Ordinary day.'},{age:35,kind:'decision',text:'I chose to move.'},{age:35,kind:'decision',text:'I chose to move.'}]}]};
 const result=endingHighlights(game,{name:'Everyday Legacy'},500,memoir);assert.equal(result.careers,2);assert.deepEqual(result.memories.map(m=>m.text),['Graduated.','I chose to move.']);assert.equal(endingHighlights({...game,alive:true},{},0,memoir),null);
});
test('randomized births span all backgrounds, with royal births genuinely rare',()=>{
 const d=Array.from({length:10000},(_,i)=>freshLifeDraft(390000+i,6)),royal=d.filter(x=>x.background==='royal').length;
 assert.ok(royal>=100&&royal<=300);assert.equal(new Set(d.map(x=>x.name)).size,72);assert.equal(new Set(d.map(x=>x.background)).size,4);
});
