import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';

test('a childhood choice starts a three-stage memory that remains playable through school age',()=>{
  let s=E.createLife({seed:118501});
  const first=E.events.find(e=>e.title==='First steps');
  assert.ok(first);
  s.age=1;s.pending=first.id;
  s=E.resolve(s,0);
  assert.equal(s.ripples.active.length,1);
  assert.equal(s.ripples.active[0].type,'childhood');
  assert.equal(s.ripples.active[0].sourceTitle,'First steps');
  assert.equal(s.ripples.active[0].sourceChoice,first.choices[0].text);
  assert.equal(s.ripples.active[0].nextAge,2);

  s=E.ageUp(s);
  if(E.pending(s)) s=E.resolve(s,0);
  let commands=E.rippleCommands(s);
  assert.ok(commands.some(c=>c.id.startsWith('ripple:')),'first memory chapter should be available after the age-two scene');
  s=E.act(s,commands.find(c=>c.id.startsWith('ripple:')).id);
  assert.equal(s.ripples.active[0].stage,1);
  assert.equal(s.ripples.active[0].nextAge,4);

  while(s.age<4){
    if(E.pending(s)) s=E.resolve(s,0);
    s=E.ageUp(s);
  }
  if(E.pending(s)) s=E.resolve(s,0);
  commands=E.rippleCommands(s);
  assert.ok(commands.some(c=>c.id.startsWith('ripple:')),'second memory chapter should return at age four');
  s=E.act(s,commands.find(c=>c.id.startsWith('ripple:')).id);
  assert.equal(s.ripples.active[0].stage,2);
  assert.ok(E.validate(s));
});
