import test from 'node:test';import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {openingBundle,openingPool} from '../src/content/first-years.mjs';
import {authoredLesson} from '../src/mandarin/learning.mjs';
const {cards,lessons}=openingBundle(1329);
test('ten new early-life cards have stable identities, exact translations and three distinct choices',()=>{
 assert.equal(cards.length,10);assert.equal(lessons.length,10);
 for(const e of cards){assert.deepEqual(E.events[e.id],e);assert.equal(e.min,e.max);assert.equal(e.choices.length,3);assert.deepEqual(authoredLesson(e).story,lessons[e.id-1329].story);}
 for(let age=1;age<=5;age++)assert.equal(cards.filter(e=>e.min===age).length,2);
});
test('opening selection is random-origin only, preserves non-opening fallback and ends after age five',()=>{
 const ordinary={id:0};const pool=[ordinary,...cards];for(let age=1;age<=5;age++){assert.equal(openingPool({age,replay:{origin:'random'}},pool).length,2);assert.ok(openingPool({age,replay:{origin:'random'}},pool).every(e=>e.min===age));assert.deepEqual(openingPool({age,replay:{origin:'standard'}},pool),[ordinary]);}
 assert.deepEqual(openingPool({age:6,replay:{origin:'random'}},pool),[ordinary]);assert.deepEqual(openingPool({age:1,replay:{origin:'random'}},[ordinary]),[ordinary]);
});
test('six randomized lives receive a playable childhood choice each year with validated outcomes',()=>{
 const seen=new Set();
 for(let i=0;i<6;i++){let g=E.createLife({seed:400100+i,name:'Early Life '+i,origin:'random'});for(let age=1;age<=5;age++){
  g=E.ageUp(g);assert.equal(g.age,age);const e=E.pending(g);assert.ok(e?.opening,'Missing opening at age '+age);assert.equal(e.min,age);seen.add(e.id);
  for(let j=0;j<3;j++){const n=E.resolve(g,j);assert.ok(E.validate(n));assert.equal(n.pending,null);assert.ok(n.history.some(h=>h.kind==='decision'&&h.narrative?.includes(e.choices[j].narrative)));}
  g=E.resolve(g,i%3);
 }}
 assert.ok(seen.size>=5);
});

test('all thirty authored responses can resolve and persist',()=>{
 for(const e of cards){let g=E.createLife({seed:400200+e.id,origin:'random'});g.age=e.min;g.pending=e.id;for(let i=0;i<3;i++){const n=E.resolve(g,i);assert.ok(E.validate(JSON.parse(JSON.stringify(n))));assert.equal(n.pending,null);assert.ok(n.history.some(h=>h.kind==='decision'&&h.narrative?.includes(e.choices[i].narrative)));}}
});
