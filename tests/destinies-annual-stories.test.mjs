import test from 'node:test';
import assert from 'node:assert/strict';
import {packs} from '../src/destinies/catalog.mjs';
import {annualStories} from '../src/destinies/annual-stories.mjs';
import {createLife,validLife,currentEvent,choiceAvailable,choose,actions,act,ageOf,fork,playFamily,turningPointView,descendantView,societyView} from '../src/destinies/engine.mjs';
const finish=g=>{while(currentEvent(g))g=choose(g,currentEvent(g).choices.find(c=>choiceAvailable(g,c)).id);return g};
const copy=g=>JSON.parse(JSON.stringify(g));

test('every surviving Age Up opens a mandatory playable dilemma for each original protagonist',()=>{
 for(const p of packs){
  let g=finish(createLife(p.id,'annual-'+p.id));const start=g.state.day;
  const seen=new Set();
  for(let i=0;i<annualStories[p.id].length;i++){
   const before=copy(g),age=ageOf(g);
   g=act(g,'year');
   assert.equal(ageOf(g),age+1);assert.equal(g.state.day,before.state.day+365);
   const e=currentEvent(g);assert.ok(e.annual);assert.ok(!seen.has(e.id));seen.add(e.id);
   assert.equal(e.choices.length,3);assert.ok(e.choices.every(c=>c.outcome&&c.echo));
   assert.deepEqual(actions(g),[]);assert.throws(()=>act(g,'year'));
   assert.deepEqual(turningPointView(g),[]);assert.deepEqual(societyView(g).offers,[]);assert.throws(()=>playFamily(g,'meet:companion-0'));
   assert.ok(validLife(copy(g)));
   const selected=choose(copy(g),'steady');assert.equal(selected.state.day,g.state.day);assert.equal(currentEvent(selected),undefined);
   assert.equal(selected.state.history.at(-1).text,e.title+' — '+e.choices[0].outcome);
   assert.equal(selected.state.annualMemory.at(-1).id,e.id);assert.throws(()=>choose(selected,'steady'));g=selected;
  }
  assert.equal(g.state.day,start+365*annualStories[p.id].length);
 }
});
test('different annual choices create different outcomes, next scenes, and persistent callbacks with valid forks',()=>{
 for(const p of packs){
  const g=act(finish(createLife(p.id,'branches-'+p.id)),'year'),e=currentEvent(g);
  assert.ok(e.choices.every(c=>choiceAvailable(g,c)));
  const a=choose(g,'bold'),b=choose(g,'kind');
  assert.notDeepEqual(a.state.stats,b.state.stats);assert.notEqual(a.state.history.at(-1).text,b.state.history.at(-1).text);
  const f=fork(a,a.checkpoints.length-1,'replay-'+p.id);assert.equal(currentEvent(f).id,e.id);assert.deepEqual(f.state.stats,g.state.stats);
  const an=act(copy(a),'year'),bn=act(copy(b),'year');
  assert.notEqual(currentEvent(an).id,currentEvent(bn).id);
  assert.ok(currentEvent(an).body.startsWith(e.choices[1].echo));assert.ok(currentEvent(bn).body.startsWith(e.choices[2].echo));
  assert.ok(validLife(an)&&validLife(bn));assert.deepEqual(g.state.annualMemory,undefined);
 }
});
test('legacy saves, resource-limited choices, retirement and descendants retain valid independent annual play',()=>{
 let g=finish(createLife('echo','legacy'));assert.ok(validLife(g));g.state.stats.energy=0;g.state.stats.wealth=0;
 // Advance refreshes energy by two; both risky alternatives cost more.
 const n=act(g,'year');assert.ok(choiceAvailable(n,currentEvent(n).choices[0]));assert.ok(!choiceAvailable(n,currentEvent(n).choices[1]));assert.throws(()=>choose(n,'bold'));
 assert.ok(validLife(choose(n,'steady')));
 let d=finish(createLife('tide','heir'));d.state.person={name:'Noa',generation:2,startAge:30,startDay:d.state.day,job:'Artist',ancestors:[{name:'Mira Venn',age:65,legacy:'Retired',resources:20}]};delete d.state.family;
 d=act(d,'year');assert.ok(currentEvent(d).id.startsWith('annual:heir-'));assert.deepEqual(descendantView(d).offers,[]);assert.ok(validLife(choose(d,'steady')));
 let old=finish(createLife('crown','elder'));while(ageOf(old)<65){old=act(old,'year');if(old.state.alive)old=choose(old,'steady');}
 old=act(old,'year');assert.ok(currentEvent(old).id.startsWith('annual:elder-'));assert.ok(validLife(old));assert.ok(!validLife({...old,state:{...old.state,event:'annual:tide-bell'}}));
});
test('bounded checkpoints preserve defining chapters and most recent annual forks throughout a lifetime',()=>{
 let g=finish(createLife('tide','lifelong'));const opening=g.checkpoints.map(x=>x.label);
 for(let i=0;i<100&&g.state.alive;i++){g=act(g,'year');if(g.state.alive)g=choose(g,'steady');assert.ok(validLife(copy(g)));}
 assert.equal(g.state.alive,false);assert.equal(currentEvent(g),undefined);assert.equal(g.checkpoints.filter(c=>c.state.event?.startsWith('annual:')).length,3);
 assert.deepEqual(g.checkpoints.filter(c=>!c.state.event?.startsWith('annual:')).map(x=>x.label),opening);assert.ok(g.state.annualMemory.length<=32);
 const f=fork(g,0,'opening-restored');assert.equal(currentEvent(f).title,opening[0]);
});
test('annual content has unique original scenarios, distinct tradeoffs, and an always-available fallback',()=>{
 const all=Object.values(annualStories).flat();assert.equal(all.length,32);assert.equal(new Set(all.map(x=>x.id)).size,32);
 for(const e of all){assert.equal(e.choices.length,3);assert.equal(e.choices[0].id,'steady');assert.deepEqual(e.choices[0].delta,{});assert.equal(new Set(e.choices.map(c=>JSON.stringify(c.delta))).size,3);}
});
