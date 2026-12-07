import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {freshAnnualPool,personalityEventWeight} from '../src/content/story-variety.mjs';
import {selectAnnualCard} from '../src/content/annual-surprises.mjs';
import {settle} from '../scripts/audit-simulation.mjs';
const card=(id,origin='ordinary')=>({id,origin});
test('novelty prefers unseen eligible events without eliminating surprise reservation or changing order',()=>{
 const pool=[card(1),card(2),card(3,'everyday-surprise'),card(4,'everyday-surprise'),card(5)];
 const s={scenario:{seen:{1:1,3:2}}};
 const raw=JSON.stringify([s,pool]),p=freshAnnualPool(s,pool);
 assert.deepEqual(p.map(e=>e.id),[2,4,5]);
 assert.equal(JSON.stringify([s,pool]),raw);
 let surprises=0;
 for(let i=0;i<1000;i++)if(selectAnnualCard(p,(i+.5)/1000,()=>1,true,.35).id===4)surprises++;
 assert.equal(surprises,350);
});
test('exhausted pools retain least seen cards, legacy saves and reserved age-specific cards stay usable',()=>{
 const s={scenario:{seen:{1:2,2:1,3:1,4:4}}};
 const p=[card(1),card(2),card(3),card(4,'everyday-surprise')];
 assert.deepEqual(freshAnnualPool(s,p).map(e=>e.id),[2,3,4]);
 assert.deepEqual(freshAnnualPool({},p),p);
 const opening=[{id:1,opening:true},{id:2,opening:true}];
 const school=[{id:1,schoolLife:true},{id:2,schoolLife:true}];
 assert.deepEqual(freshAnnualPool(s,opening),opening);assert.deepEqual(freshAnnualPool(s,school),school);
 assert.deepEqual(freshAnnualPool(s,[]),[]);
});
test('personality biases only relevant themes, with a modest bounded multiplier',()=>{
 assert.equal(personalityEventWeight({traits:['Ambitious']},'business','career'),1.28);
 assert.equal(personalityEventWeight({traits:['Empathetic']},'family','relationships'),1.28);
 assert.equal(personalityEventWeight({traits:['Curious','Creative']},'creative','discovery'),1.28);
 assert.equal(personalityEventWeight({traits:['Empathetic']},'business','career'),1);
 assert.equal(personalityEventWeight({},'family','relationships'),1);
});
test('eight seeded birth-to-adulthood lives produce different histories, preserving valid saves and due chapters',()=>{
 const signatures=new Set(),seen=new Set();let count=0;
 for(let seed=118100;seed<118108;seed++){
  let s=E.createLife({seed,origin:'random',country:seed%6});const path=[];
  for(let j=0;j<18&&s.alive;j++){
   s=settle(s);if(!s.alive)break;
   const before=JSON.stringify(s),a=E.ageUp(s);
   assert.equal(JSON.stringify(s),before);
   assert.ok(E.validate(a));
   const e=E.pending(a);
   if(e){path.push(e.id);seen.add(e.id);count++;if(!e.arcEnd&&!e.result&&!e.saga)assert.ok(a.age>=e.min&&a.age<=e.max);}
   s=JSON.parse(JSON.stringify(a));assert.ok(E.validate(s));
  }
  signatures.add(JSON.stringify(path));
 }
 assert.equal(signatures.size,8);assert.ok(count>=72);assert.ok(seen.size>=20);
});
