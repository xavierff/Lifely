import test from 'node:test';
import assert from 'node:assert/strict';
import {recentJournal} from '../src/content/story-journal.mjs';
test('journal shows newest events first, including events within the same age, without mutating save history',()=>{
 const original=[{age:1,text:'First'},{age:2,text:'Second'},{age:2,text:'Third'}];
 const snapshot=JSON.stringify(original);
 assert.deepEqual(recentJournal(original,2).map(x=>x.text),['Third','Second']);
 assert.equal(JSON.stringify(original),snapshot);
});
test('journal bounds the displayed window and handles empty or invalid input',()=>{
 const history=Array.from({length:15},(_,i)=>({age:i,text:String(i)}));
 assert.deepEqual(recentJournal(history).map(x=>x.age),[14,13,12,11,10,9,8,7]);
 assert.deepEqual(recentJournal([]),[]);
 assert.deepEqual(recentJournal(null),[]);
 assert.deepEqual(recentJournal(history,0),[]);
});
