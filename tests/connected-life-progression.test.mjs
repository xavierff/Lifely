import test from 'node:test';import assert from 'node:assert/strict';import E from '../src/engine.mjs';
import {settle} from '../scripts/audit-simulation.mjs';
import {assetDirectory} from '../src/content/asset-directory.mjs';
const roundtrip=s=>{assert.ok(E.validate(s),'Invalid save at age '+s.age);const n=JSON.parse(JSON.stringify(s));assert.ok(E.validate(n));assert.equal(E.worth(n),E.worth(s));return n;};
function act(s,id){assert.ok(E.commands(s).some(x=>x.id===id&&x.enabled),id+' age '+s.age);return roundtrip(E.act(s,id));}
function year(s){s=settle(s);assert.ok(s.alive);return roundtrip(settle(E.ageUp(s)));}
test('teen employment, university loan, academic progression and adult hiring share the same save and financial ledger',()=>{
 let s=E.createLife({seed:844701,country:0,name:'Connected Life'});s.age=16;s.pending=null;s.stats.knowledge=100;s.stats.confidence=100;s.stats.health=100;s.cash=100000;s=roundtrip(s);
 s=act(s,'parttime:start:cafe');s=year(s);assert.ok(s.partTime.earned>0);s=year(s);assert.equal(s.age,18);
 // The fixture is deliberately comfortable so funding choices can be exercised without depending on random income.
 s.stats.knowledge=100;s=act(s,'university:enroll:business:loan');assert.equal(s.study.remaining,4);assert.equal(s.universityLife.borrowed,18000);
 for(let i=0;i<4;i++){if(E.commands(s).some(x=>x.id==='university:focus'&&x.enabled))s=act(s,'university:focus');s=year(s);}
 assert.equal(s.age,22);assert.equal(s.education,2);assert.equal(s.universityLife.grades.length,4);assert.equal(s.universityLife.status,'graduated');
 s.stats.knowledge=100;s.stats.confidence=100;s.stats.stress=0;s=act(s,'interview:0:0');assert.equal(s.job.id,0);assert.equal(s.partTime.active,null);assert.equal(s.interviewHistory.at(-1).hired,true);
 s=act(s,'office:meet');assert.equal(E.workplaceSummary(s).contacts.length,2);assert.equal(s.universityLife.grades.length,4);assert.ok(E.validate(s));
});
test('shopping and repair preserve real ownership and never introduce a second asset ledger',()=>{
 let s=E.createLife({seed:844702,country:0});s.age=25;s.pending=null;s.cash=25000;
 const directory=s=>assetDirectory(s,E.assets,E.countries[s.country],E.propertyMarketView(s),E.lifestyleView(s),E.commands(s));
 s=act(s,'buy:car');assert.equal(directory(s).owned.filter(x=>x.key==='standard-car').length,1);
 s=act(s,'lifestyle:service:car');assert.equal(directory(s).owned.find(x=>x.key==='standard-car').condition,100);
 const worth=E.worth(s);s=act(s,'sell:car');assert.equal(E.worth(s),worth-450);assert.ok(directory(s).shop.some(x=>x.key==='standard-car'));assert.ok(!directory(s).owned.some(x=>x.key==='standard-car'));
});
