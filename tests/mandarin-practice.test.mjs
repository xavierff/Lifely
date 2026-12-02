import test from 'node:test';
import assert from 'node:assert/strict';
import {buildPractice,chooseMandarinVoice} from '../src/mandarin/practice.mjs';
test('practice contains ten unique contextual words and one correct option per question',()=>{
 const q=buildPractice(['friend','family','friend']);assert.equal(q.length,10);assert.equal(q[0].word.id,'friend');assert.equal(q[1].word.id,'family');assert.equal(new Set(q.map(x=>x.word.id)).size,10);
 for(const x of q){assert.equal(x.options.length,4);assert.equal(new Set(x.options.map(o=>o.meaning.toLowerCase())).size,4);assert.equal(x.options.filter(o=>o.id===x.word.id).length,1);}
 assert.deepEqual(buildPractice(['friend','family']),q);assert.notEqual(buildPractice(['friend','family'],10)[0].word.id,q[0].word.id);
});
test('Mandarin voice selection never substitutes English or Cantonese',()=>{
 const voices=[{identifier:'en',language:'en-US',quality:'Enhanced'},{identifier:'hk',language:'zh-HK'},{identifier:'tw',language:'zh-TW'},{identifier:'cn',language:'zh-CN'},{identifier:'enh',language:'zh-CN',quality:'Enhanced'}];
 assert.equal(chooseMandarinVoice(voices).identifier,'enh');assert.equal(chooseMandarinVoice(voices.slice(0,2)),null);assert.equal(chooseMandarinVoice([voices[2]]).identifier,'tw');
});

test('Intermediate recognition hides Pinyin without changing Beginner support',()=>{assert.ok(buildPractice([],0,10,{},'intermediate').filter(q=>q.mode==='recognition').every(q=>q.hidePinyin));assert.ok(buildPractice([],0,10,{},'beginner').filter(q=>q.mode==='recognition').every(q=>!q.hidePinyin));});

test('Advanced recognition hides Pinyin by default',()=>{assert.ok(buildPractice([],0,10,{},'advanced').filter(q=>q.mode==='recognition').every(q=>q.hidePinyin));});

test('Immersion recognition hides Pinyin by default',()=>{assert.ok(buildPractice([],0,10,{},'immersion').filter(q=>q.mode==='recognition').every(q=>q.hidePinyin));});
