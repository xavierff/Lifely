import test from 'node:test';import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {schoolBundle,schoolPool} from '../src/content/school-life-stories.mjs';
import {authoredLesson} from '../src/mandarin/learning.mjs';
import {storySpotlight} from '../src/content/event-art.mjs';
const {cards,lessons}=schoolBundle(1339);
test('eight school stories append stable IDs, distinct choices and complete bilingual records',()=>{
 assert.equal(cards.length,8);assert.equal(new Set(cards.map(e=>e.title)).size,8);
 assert.equal(new Set(cards.map(e=>storySpotlight(e,e.category).symbol)).size,8);
 for(const e of cards){assert.deepEqual(E.events[e.id],e);assert.equal(e.choices.length,3);assert.deepEqual(authoredLesson(e).story,lessons[e.id-1339].story);assert.deepEqual(authoredLesson(e).choices,lessons[e.id-1339].choices);}
});
test('school milestones prioritize age-appropriate unseen events and keep legacy and fallback pools',()=>{
 const ordinary={id:0},pool=[ordinary,...cards];for(const age of [6,9,12,15]){
 const s={age,replay:{origin:'random'},scenario:{seen:{}}},a=schoolPool(s,pool);
 assert.equal(a.length,2);assert.ok(a.every(e=>e.schoolLife&&e.min===age));
 s.scenario.seen[a[0].id]=1;assert.deepEqual(schoolPool(s,pool),[a[1]]);
 s.scenario.seen[a[1].id]=1;assert.deepEqual(schoolPool(s,pool),[ordinary]);
 assert.deepEqual(schoolPool({...s,replay:{origin:'standard'}},pool),[ordinary]);}
 assert.deepEqual(schoolPool({age:18,replay:{origin:'random'}},pool),[ordinary]);
});
test('all 24 school choices resolve into real journal outcomes and valid serialized saves',()=>{
 for(const e of cards){const g=E.createLife({seed:410000+e.id,origin:'random'});g.age=e.min;g.pending=e.id;
 for(let i=0;i<3;i++){const n=E.resolve(g,i);assert.ok(E.validate(JSON.parse(JSON.stringify(n))));assert.equal(n.pending,null);assert.ok(n.history.some(h=>h.kind==='decision'&&h.narrative?.includes(e.choices[i].narrative)));}}
});
