import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {freshLifeDraft,emptyLifeSlot} from '../src/content/entertainment-start.mjs';
import {selectAnnualCard} from '../src/content/annual-surprises.mjs';
test('quick-start drafts are deterministic, varied, playable and use supported countries',()=>{
 const drafts=Array.from({length:100},(_,i)=>freshLifeDraft(30001+i,E.countries.length));
 assert.deepEqual(drafts[0],freshLifeDraft(30001,E.countries.length));assert.ok(new Set(drafts.map(d=>d.name)).size>=12);assert.equal(new Set(drafts.map(d=>d.country)).size,E.countries.length);
 for(const d of drafts){assert.equal(d.mode,'balanced');assert.equal(d.origin,'random');assert.ok(d.name.length<=32);assert.ok(E.validate(E.createLife(d)));}
});
test('new-life policy never silently chooses a protected, recovered or occupied slot',()=>{
 assert.equal(emptyLifeSlot({1:{name:'Keeper'},2:null,3:null}),2);
 assert.equal(emptyLifeSlot({1:{invalid:true},2:{name:'Recovered',recovered:true},3:null}),3);
 assert.equal(emptyLifeSlot({1:{name:'A'},2:{invalid:true},3:{name:'C'}}),null);
});
test('entertainment pacing reserves 30 percent of eligible childhood selections but retains legacy default and repeat protection',()=>{
 const surprise={id:2,origin:'everyday-surprise'},ordinary={id:1};const sample=chance=>Array.from({length:1000},(_,i)=>selectAnnualCard([ordinary,surprise],(i+.5)/1000,()=>1,true,chance)).filter(e=>e.id===2).length;
 assert.equal(sample(undefined),180);assert.equal(sample(.30),300);assert.equal(sample(.24),240);assert.equal(sample(5),450);assert.equal(selectAnnualCard([ordinary,surprise],0,()=>1,false,.30).id,1);
});
