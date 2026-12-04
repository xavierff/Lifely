import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {schoolAcademicView} from '../src/content/school-teachers.mjs';
import {examQuestion} from '../src/content/academic-challenges.mjs';
function student(age){const s=E.createLife({seed:9231});s.age=age;s.actions=3;s.pending=null;return s;}
const id='scene:start:teacher:help';
test('teacher actions use one action, persist and cannot repeat in the same year',()=>{const s=student(11),n=E.act(s,id);assert.equal(n.actions,2);assert.equal(n.everydayScenes.schoolTeachers.primary.lastAge,11);assert.ok(n.everydayScenes.schoolTeachers.primary.bond>50);assert.equal(s.everydayScenes?.schoolTeachers,undefined);assert.ok(E.validate(JSON.parse(JSON.stringify(n))));assert.ok(!E.commands(n).find(c=>c.id===id)?.enabled);assert.throws(()=>E.act(n,id));});
test('secondary teacher has independent bond; former teacher remains in history',()=>{let n=E.act(student(11),id);n.age=12;n.actions=3;const old=n.everydayScenes.schoolTeachers.primary;n=E.act(n,'scene:start:teacher:thank');assert.deepEqual(n.everydayScenes.schoolTeachers.primary,old);assert.equal(n.everydayScenes.schoolTeachers.secondary.lastAge,12);assert.equal(schoolAcademicView(n,n.everydayScenes).former.length,1);assert.ok(E.validate(n));n.age=19;assert.ok(!E.commands(n).some(c=>c.id.startsWith('scene:start:teacher:')));assert.equal(schoolAcademicView(n,n.everydayScenes).former.length,2);});
test('grades reflect completed exams only, with no invented marks',()=>{let n=student(13);assert.equal(schoolAcademicView(n,{}).stageAverage,null);n=E.act(n,'scene:start:exam:math');for(let i=0;i<3;i++)n=E.sceneChoice(n,examQuestion(n.everydayScenes.active).correct);assert.equal(schoolAcademicView(n,n.everydayScenes).stageAverage,100);assert.ok(E.validate(n));});
test('invalid teacher bond rejected and young children cannot work with school teachers',()=>{let n=E.act(student(13),id);n.everydayScenes.schoolTeachers.secondary.bond=101;assert.equal(E.validate(n),false);assert.ok(!E.commands(student(5)).some(c=>c.id.startsWith('scene:start:teacher:')));});
