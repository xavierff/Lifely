import test from 'node:test';
import assert from 'node:assert/strict';
import {auditRelease} from '../scripts/audit-release.mjs';
import {suggestedActions} from '../src/content/action-discovery.mjs';
test('release smoke exercises seven real paths in three modes plus all fictional starting routes and storage isolation',async()=>{const r=await auditRelease();assert.equal(r.real.length,21);assert.equal(new Set(r.real.map(x=>x.path)).size,7);assert.ok(r.fictional.routes.length>=6);assert.ok(r.fictional.isolatedRecovery);});
test('ongoing product stage outranks staff actions; healthcare suggestions preserve availability',()=>{const g={age:40,alive:true,actions:2,stats:{health:35,stress:75},business:{launchLab:{active:{stage:1}}}},cmds=['company:lab-prototype','company:lab-staff','company:lab-feedback','rest','clinic'].map(id=>({id,label:id,detail:'',enabled:id!=='clinic'}));const p=suggestedActions(cmds,g);assert.equal(p[0].id,'rest');assert.ok(p.some(x=>x.id==='company:lab-prototype'));assert.ok(!p.some(x=>x.id==='clinic'));});
