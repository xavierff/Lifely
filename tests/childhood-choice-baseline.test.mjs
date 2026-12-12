import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {settle} from '../scripts/audit-simulation.mjs';

const clone=s=>JSON.parse(JSON.stringify(s));
const meaningful=e=>e?.choices?.length>=2 && new Set(e.choices.map(c=>JSON.stringify(c.effects))).size>1;
const visible=s=>s.history.filter(h=>h.kind==='decision'||h.kind==='story'||h.kind==='milestone').map(h=>[h.age,h.text,h.narrative]);
function branch(s,index){
  let n=E.resolve(clone(s),index);
  const immediate=n.scenario.last;
  const later=[];
  for(let year=0;year<4&&n.alive;year++){
    n=settle(n);
    if(!n.alive)break;
    n=E.ageUp(n);
    assert.ok(E.validate(n));
    const e=E.pending(n);
    if(e)later.push({age:n.age,id:e.id,title:e.title});
  }
  return {immediate,later,visible:visible(n).filter(h=>h[0]>s.age)};
}
test('six childhood seeds: baseline annual-choice pacing and counterfactual outcomes',()=>{
  const rows=[];
  for(let country=0;country<2;country++)for(let offset=0;offset<3;offset++){
    const seed=118500+country*100+offset;
    let s=E.createLife({seed,country}),ageTaps=0,ordinary=0,priorAnnualChoices=0,found=null;
    for(let i=0;i<=18&&s.alive;i++){
      const e=E.pending(s);
      if(meaningful(e)){
        const a=branch(s,0),b=branch(s,1);
        found={age:s.age,title:e.title,ageTaps,ordinaryBefore:ordinary,priorAnnualChoices,
          immediate:[a.immediate,b.immediate],later:[a.later,b.later],
          laterPlayableDiff:JSON.stringify(a.later)!==JSON.stringify(b.later),
          laterJournalDiff:JSON.stringify(a.visible)!==JSON.stringify(b.visible)};
        break;
      }
      if(e)priorAnnualChoices++;
      s=settle(s);
      if(!s.alive||i===18)break;
      ordinary=s.ordinaryLife?.records?.length||0;
      s=E.ageUp(s);ageTaps++;
      assert.ok(E.validate(s));
    }
    rows.push({seed,country,found});
  }
  console.log('CHILDHOOD_BASELINE '+JSON.stringify(rows));
  assert.equal(rows.length,6);
  assert.ok(rows.every(r=>r.found),'Every fixed-seed childhood must reach a meaningful choice');
  assert.ok(rows.every(r=>r.found.ageTaps===1&&r.found.ordinaryBefore===0),'First meaningful choice must remain immediate in all six seeds');
  assert.ok(rows.every(r=>r.found.laterPlayableDiff&&r.found.laterJournalDiff),'Both first-choice branches must produce visibly different later playable scenes and journal outcomes');
});
