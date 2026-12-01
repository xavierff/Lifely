import test from 'node:test';
import assert from 'node:assert/strict';
import {recentJournal,visibleJournal,redundantActionSummary} from '../src/content/story-journal.mjs';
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

test('visible journal hides explicit redundant summaries and invalid legacy placeholders only',()=>{const history=[{age:20,text:'A visit',narrative:'I visited a park.'},{age:20,text:'Explored a local venue.',presentation:'redundant'},{age:20,text:'undefined.'},{age:20,text:'Gave a gift.'},{age:20,text:'Gave a gift.'}];const snapshot=JSON.stringify(history);assert.deepEqual(visibleJournal(history).map(h=>h.text),['A visit','Gave a gift.','Gave a gift.']);assert.equal(JSON.stringify(history),snapshot);assert.equal(recentJournal(history,8).length,5);});
test('a prior unrelated memory cannot hide an action summary',()=>{const previous={age:20,text:'Old trip',narrative:'I visited Kyoto.'},summary={age:20,text:'A new action'};assert.equal(redundantActionSummary([previous,summary],previous),false);assert.equal(redundantActionSummary([previous,{age:20,text:'New trip',narrative:'I visited Osaka.'}],previous),true);assert.equal(redundantActionSummary([summary],previous),false);assert.equal(redundantActionSummary([previous],null),true);});
