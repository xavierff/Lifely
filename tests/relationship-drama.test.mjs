import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {relationshipDramaBundle} from '../src/content/relationship-drama.mjs';
import {socialDramaTarget} from '../src/content/personal-drama.mjs';
import {scenarioLearning} from '../src/mandarin/learning.mjs';
const cards=E.events.filter(e=>e.relationshipDrama);
const fixture=(role,seed=371001)=>{
 let s=E.createLife({seed,name:'Drama Life'});s.age=30;s.actions=3;s.pending=null;
 if(role==='partner')s=E.act(s,'date');
 if(role==='friend'||role==='sibling'){s=E.act(s,'friend');if(role==='sibling')s.people.find(p=>p.role==='friend').role='sibling';} // controlled sibling fixture
 const p=s.people.find(p=>p.role===role);p.bond=50;p.world.trust=50;p.world.rivalry=50;p.world.personality='Independent';
 return s;
};
test('six original relationship arcs add exactly 18 cards and 42 fully authored bilingual choices',()=>{
 assert.equal(cards.length,18);assert.deepEqual(cards,relationshipDramaBundle(1311).cards);
 assert.equal(cards.reduce((n,e)=>n+e.choices.length,0),42);assert.equal(new Set(cards.map(e=>e.title)).size,18);
 for(const e of cards){const l=scenarioLearning(e,e.prompt);assert.ok(l.authored&&l.story);assert.equal(l.story.english,e.prompt);assert.ok(l.choices.every(c=>c.phrase?.hanzi&&c.phrase?.pinyin));}
});
test('every opening targets a real contact, records distinct effects and schedules only the chosen callback',()=>{
 for(const e of cards.filter(e=>e.arcStart)){
  const s=fixture(e.socialRole);const p=socialDramaTarget(s,e);assert.ok(p);s.pending=e.id;
  const prompt=E.scenarioPrompt(s,e),lesson=scenarioLearning(e,prompt,E.scenarioSocialContext(s,e));assert.ok(lesson.story?.hanzi.includes(p.name));
  for(let i=0;i<3;i++){const next=E.resolve(s,i),target=next.people.find(x=>x.id===p.id);
   assert.equal(next.scenario.last.social.personId,p.id);assert.equal(next.scenario.last.social.name,p.name);
   assert.equal(target.bond,50+e.choices[i].social.bond);assert.equal(target.world.trust,50+e.choices[i].social.trust);assert.equal(target.world.rivalry,50+e.choices[i].social.rivalry);
   const due=next.story.due.filter(d=>e.followIds.includes(d.id));assert.deepEqual(due.map(d=>[d.id,d.age,d.personId]),i<2?[[e.followIds[i],32,p.id]]:[]);
   assert.ok(next.history.findLast(h=>h.kind==='decision').narrative.includes(p.name));assert.ok(E.validate(JSON.parse(JSON.stringify(next))));
  }
 }
});
test('all 24 follow-up choices keep original contact identity and close the callback; dead contacts are not substituted',()=>{
 for(const e of cards.filter(e=>e.arcStart))for(let branch=0;branch<2;branch++){
  const s=fixture(e.socialRole,371002+branch);s.pending=e.id;const n=E.resolve(s,branch),due=n.story.due.find(d=>d.id===e.followIds[branch]);n.age=due.age;n.pending=due.id;const f=E.pending(n);
  assert.equal(socialDramaTarget(n,f).id,due.personId);
  for(let i=0;i<2;i++){const next=E.resolve(n,i);assert.equal(next.scenario.last.social.personId,due.personId);assert.ok(!next.story.due.some(d=>d.id===due.id));assert.ok(E.validate(next));}
  const dead=structuredClone(n);dead.people.find(p=>p.id===due.personId).alive=false;assert.equal(socialDramaTarget(dead,f),null);
 }
});
