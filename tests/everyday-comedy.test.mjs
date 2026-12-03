import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {everydayComedyCards,everydayComedyKeys} from '../src/content/everyday-comedy.mjs';
import {autobiographyNarrative} from '../src/content/autobiography-decisions.mjs';
import {scenarioLearning} from '../src/mandarin/learning.mjs';
const cards=E.events.filter(e=>e.comedy);
test('twelve original comedy openings append 48 stable cards and 108 authored choices',()=>{
 assert.equal(everydayComedyKeys.length,12);assert.equal(cards.length,48);
 assert.equal(cards.reduce((n,e)=>n+e.choices.length,0),108);
 assert.deepEqual(cards,everydayComedyCards(E.events.length-48));
 assert.equal(new Set(cards.map(e=>e.title)).size,48);
 assert.equal(new Set(cards.map(e=>e.prompt)).size,48);
 for(const e of cards){assert.equal(E.events[e.id],e);assert.ok(e.choices.every(c=>c.text&&c.narrative&&Object.values(c.effects).every(Number.isFinite)));const lesson=scenarioLearning(e,e.prompt);assert.ok(lesson.words.length&&lesson.authored&&lesson.story);assert.equal(lesson.story.english,e.prompt);assert.equal(lesson.choices.length,e.choices.length);assert.ok(lesson.choices.every(c=>c.phrase?.hanzi&&c.phrase?.pinyin));}
});
test('all 36 opening decisions schedule only their own callback and record first-person consequences',()=>{
 for(const e of cards.filter(e=>e.arcStart))for(let i=0;i<3;i++){
  const s=E.createLife({seed:35500+i,name:'Comedy Test'});s.age=e.min;s.pending=e.id;
  const next=E.resolve(s,i);assert.ok(E.validate(next));assert.equal(s.pending,e.id);
  assert.deepEqual(next.story.due.filter(d=>e.followIds.includes(d.id)).map(d=>[d.id,d.age]),[[e.followIds[i],s.age+2]]);
  assert.equal(next.history.findLast(h=>h.kind==='decision').narrative,autobiographyNarrative(e,e.choices[i]));
  assert.equal(E.events[e.followIds[i]].arcEnd,e.arcStart);
 }
});
test('all 72 callback responses close their branch and survive save roundtrips',()=>{
 for(const e of cards.filter(e=>e.arcEnd))for(let i=0;i<2;i++){
  const s=E.createLife({seed:35600+i});s.age=70;s.pending=e.id;s.story.seen=[e.arcEnd];s.story.due=[{id:e.id,age:70}];
  const next=E.resolve(s,i);assert.ok(!next.story.due.some(x=>x.id===e.id));assert.ok(E.validate(JSON.parse(JSON.stringify(next))));
  assert.equal(next.history.findLast(h=>h.kind==='decision').narrative,autobiographyNarrative(e,e.choices[i]));
 }
});
