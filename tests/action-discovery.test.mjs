import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {findActions,categoryForAction,actionReceipt} from '../src/content/action-discovery.mjs';
function life(seed=141001){const s=E.createLife({seed,name:'Alex'});s.age=30;s.actions=3;s.cash=1000000;s.stats.reputation=40;return s;}
test('1.41: finder returns only real command IDs and preserves availability',()=>{
 const s=life(),cmds=E.commands(s),matches=findActions(cmds,{query:'luxury',includeLocked:true});
 assert.ok(matches.length>0);assert.ok(matches.every(x=>cmds.some(c=>c.id===x.id&&c.enabled===x.enabled)));
 assert.ok(findActions(cmds).every(c=>c.enabled));
 assert.equal(categoryForAction('justicejourney:prepare'),'Justice');assert.equal(categoryForAction('spotlight:tour:start:regional'),'Work');assert.equal(categoryForAction('luxury:buy:yacht'),'Money');
});
test('1.41: searchable command filtering is case insensitive and can combine terms',()=>{
 const cmds=[{id:'luxury:buy:yacht',label:'Buy private yacht',detail:'Annual upkeep',enabled:false},{id:'luxury:buy:art',label:'Buy art collection',detail:'Available',enabled:true}];
 assert.equal(findActions(cmds,{query:'PRIVATE YACHT',category:'Money'}).length,0);
 assert.equal(findActions(cmds,{query:'PRIVATE YACHT',category:'Money',includeLocked:true})[0].id,'luxury:buy:yacht');
});
test('1.41: action receipt reflects authoritative state changes',()=>{
 const s=life(141002);s.stats.health=50;s.stats.stress=40;const n=E.act(s,'rest'),r=actionReceipt(s,n,'Rest');
 assert.equal(r.spent,1);assert.equal(r.actions,2);assert.equal(r.cash,0);assert.ok(r.changes.some(x=>x.key==='stress'&&x.delta===-8));assert.ok(E.validate(n));
});
test('1.41: general rehabilitation cannot be repeated within one year',()=>{
 const s=life(141003);s.record=1;let n=E.act(s,'justice:rehab');
 assert.ok(!E.commands(n).some(c=>c.id==='justice:rehab'&&c.enabled));assert.throws(()=>E.act(n,'justice:rehab'));
 n.age++;n.actions=3;assert.ok(E.commands(n).some(c=>c.id==='justice:rehab'&&c.enabled));assert.ok(E.validate(n));
});
test('1.41: repeat luxury ownership cannot farm the original reputation reward',()=>{
 let s=life(141004);const cmd=E.commands(s).find(c=>c.id.startsWith('luxury:buy:')&&c.enabled);
 assert.ok(cmd);s=E.act(s,cmd.id);const reputation=s.stats.reputation;
 const sell=cmd.id.replace(':buy:',':sell:');s=E.act(s,sell);s=E.act(s,cmd.id);
 assert.equal(s.stats.reputation,reputation);assert.ok(E.validate(s));
});

test('relationship visits and gifts are discoverable under People rather than Life',()=>{const cmds=[{id:'visit:p1',label:'Visit Alex',detail:'One activity',enabled:true},{id:'gift:p1',label:'Give Alex a gift',detail:'Costs cash',enabled:true}];assert.equal(categoryForAction('visit:p1'),'People');assert.equal(categoryForAction('gift:p1'),'People');assert.equal(findActions(cmds,{query:'spend time',category:'People'})[0].id,'visit:p1');assert.equal(findActions(cmds,{query:'present',category:'People'})[0].id,'gift:p1');});

import {suggestedActions} from '../src/content/action-discovery.mjs';
test('contextual activity suggestions offer real age and relationship appropriate actions',()=>{const s=life();s.age=17;s.pending=null;s.actions=3;const cmds=[{id:'parttime:start:cafe',label:'Cafe assistant',enabled:true},{id:'office:meet',label:'Meet colleagues',enabled:false},{id:'visit:1',label:'Visit family',enabled:true}];const options=suggestedActions(cmds,s);assert.ok(options.some(x=>x.id==='parttime:start:cafe'));assert.ok(options.every(x=>cmds.some(c=>c.enabled&&c.id===x.id)));s.actions=0;assert.deepEqual(suggestedActions(cmds,s),[]);});

test('context-free finder and suggestions cannot execute individual authored story answers',()=>{const ids=['romance:moment:1:start:friend-setback:0','university:story:0:0','office:review:0','scene:start:school-social:dilemma:playground:0:1','scene:start:school-social:memory:playground:0:1'];const commands=[...ids,'rest'].map(id=>({id,label:id,detail:'One activity',enabled:true}));assert.deepEqual(findActions(commands,{includeLocked:true}).map(c=>c.id),['rest']);assert.deepEqual(suggestedActions(commands,life()).map(c=>c.id),['rest']);});
test('fresh experiences and trip options take priority over a recently repeated nonurgent action',()=>{const s=life();s.job={id:0};s.recentActivities=[{id:'office:meet',age:s.age}];const commands=['office:meet','lifestyle:experience:walk','international:trip:bandung','scene:start:outing:picnic:1'].map(id=>({id,label:id,detail:'One activity',enabled:true}));const picks=suggestedActions(commands,s);assert.equal(picks.length,3);assert.ok(!picks.some(x=>x.id==='office:meet'));assert.ok(picks.some(x=>x.id==='lifestyle:experience:walk'));assert.equal(findActions(commands,{query:'vacation'})[0].id,'international:trip:bandung');assert.equal(categoryForAction('lifestyle:experience:walk'),'Life');assert.equal(suggestedActions([commands[0]],s)[0].id,'office:meet');});
test('urgent wellbeing suggestions retain priority even when recently used',()=>{const s=life();s.stats.health=25;s.recentActivities=[{id:'clinic',age:s.age}];const cmds=['clinic','lifestyle:experience:walk','international:trip:bandung'].map(id=>({id,label:id,detail:'One activity',enabled:true}));assert.equal(suggestedActions(cmds,s)[0].id,'clinic');});
