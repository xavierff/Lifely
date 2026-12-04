import test from 'node:test';import assert from 'node:assert/strict';import E from '../src/engine.mjs';
import {partTimeCommands,partTimeAct,partTimeYear,partTimeView,reconcilePartTime,validatePartTime} from '../src/content/part-time-work.mjs';
const ctx={add:()=>{},change:(g,k,d)=>g.stats[k]=Math.max(0,Math.min(100,g.stats[k]+d))},country={salary:1};
const make=age=>({age,alive:true,actions:3,pending:null,stats:{stress:20,social:50,knowledge:60,confidence:50,creativity:60}});
test('part-time hours, skill requirements, payroll idempotence and study tradeoffs',()=>{
 assert.equal(partTimeCommands(make(15),country).length,0);const g=make(16);assert.equal(partTimeCommands(g,country).filter(x=>x.enabled).length,5);
 g.stats.knowledge=30;assert.equal(partTimeCommands(g,country).find(x=>x.id==='parttime:start:tutor').enabled,false);
 partTimeAct(g,'parttime:start:cafe',ctx);assert.equal(partTimeYear(g,country,ctx),0);g.age++;assert.equal(partTimeYear(g,country,ctx),2400);assert.equal(partTimeYear(g,country,ctx),0);
 partTimeAct(g,'parttime:hours:12',ctx);const before=g.stats.knowledge;g.age++;assert.ok(partTimeYear(g,country,ctx)>4800);assert.equal(g.stats.knowledge,before-2);assert.equal(g.partTime.years,2);assert.ok(validatePartTime(g));
 g.job={id:0};reconcilePartTime(g,ctx);assert.equal(g.partTime.active,null);assert.equal(g.partTime.history.length,1);g.age++;assert.equal(partTimeYear(g,country,ctx),0);assert.ok(validatePartTime(g));
});
test('engine integrates part-time employment in annual cash flow without paying twice',()=>{
 const g=E.createLife({seed:41201,name:'Weekend Worker'});g.age=16;
 assert.ok(E.commands(g).some(x=>x.id==='parttime:start:cafe'&&x.enabled));const before=g.cash;
 const a=E.act(g,'parttime:start:cafe');assert.equal(a.cash,before);assert.equal(a.actions,g.actions-1);assert.equal(E.partTimeView(a).job.name,'Café assistant');assert.ok(E.validate(a));assert.throws(()=>E.act(a,'parttime:start:shop'));
 const b=E.ageUp(a);const gross=b.partTime.last.gross;assert.ok(gross>0);assert.equal(b.annual.partTimeIncome,gross);assert.equal(b.partTime.earned,gross);assert.ok(E.validate(JSON.parse(JSON.stringify(b))));
 assert.equal(b.annual.balance,b.annual.partTimeIncome+b.annual.salary+b.annual.professionalIncome+b.annual.worldIncome+b.annual.characterIncome+b.annual.pension+b.annual.rent+b.annual.business+b.annual.empireIncome+b.annual.celebrityIncome+b.annual.royalties+b.annual.dividends-b.annual.tax-b.annual.expenses+b.annual.partnerContribution+b.annual.coParentSupportReceived-b.annual.coParentSupportPaid);
});
test('custody closes a part-time job without income, and legacy saves remain valid',()=>{const g=make(17);partTimeAct(g,'parttime:start:cafe',ctx);g.age++;assert.equal(partTimeYear(g,country,ctx,true),0);assert.equal(g.partTime.active,null);assert.ok(validatePartTime(g));assert.ok(validatePartTime(make(16)));});
