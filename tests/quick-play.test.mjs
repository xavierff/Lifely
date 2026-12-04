import test from 'node:test';import assert from 'node:assert/strict';import E from '../src/engine.mjs';
import {normalizeFavorites,favoriteActions,occupationOverview} from '../src/content/quick-play.mjs';
test('favorite shortcuts preserve explicit preferences and never expose disabled or missing commands',()=>{
 assert.deepEqual(normalizeFavorites(null),['rest','exercise','learn']);assert.deepEqual(normalizeFavorites([]),[]);assert.deepEqual(normalizeFavorites(['rest','rest','fake','learn']),['rest','learn']);assert.equal(normalizeFavorites(['rest','exercise','learn','create','volunteer','side','work','careertrain']).length,6);
 const baby=E.createLife({seed:88001}),rows=favoriteActions(E.commands(baby),['rest','exercise','learn']);assert.ok(rows.every(c=>c.enabled));assert.deepEqual(rows.map(c=>c.id),['rest']);
 const adult={...baby,age:28,actions:0};assert.deepEqual(favoriteActions(E.commands(adult),['rest','exercise','learn']),[]);
});
test('occupation card uses actual current role and authoritative eligible actions',()=>{
 const g=E.createLife({seed:88002}),model=s=>occupationOverview(s,E.commands(s),E.careers,E.degrees,E.professions,E.sectors);
 assert.equal(model(g).title,'Not at school yet');g.age=9;assert.equal(model(g).title,'Student');assert.ok(model(g).actions.some(a=>a.id==='learn'));
 g.age=28;assert.equal(model(g).route,'work-jobs');assert.equal(model(g).title,'Not employed');g.retired=true;g.age=65;assert.equal(model(g).title,'Retired');
});