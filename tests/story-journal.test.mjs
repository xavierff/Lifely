import test from 'node:test';
import assert from 'node:assert/strict';
import {recentJournal,visibleJournal,redundantActionSummary,journalQuality} from '../src/content/story-journal.mjs';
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

test('journal quality reports real narrative coverage, repeat counts and hidden summaries without mutating entries',()=>{const h=[{age:4,text:'A',kind:'story',narrative:'I played.'},{age:4,text:'A',kind:'story',narrative:'I played.'},{age:4,text:'Generic.',presentation:'redundant'},{age:4,text:'undefined.'},{age:5,text:'Other',kind:'activity'}],before=JSON.stringify(h),q=journalQuality(h);assert.equal(q.raw,5);assert.equal(q.visible,3);assert.equal(q.narratives,2);assert.equal(q.coverage,66.7);assert.equal(q.adjacentRepeats,1);assert.equal(q.hiddenSummaries,1);assert.equal(q.invalidPlaceholders,1);assert.equal(q.topRepeated[0].count,2);assert.equal(q.byKind.story.entries,2);assert.equal(JSON.stringify(h),before);});

import {compactJournalRows,latestDecisionMemory,decisionEffectSummary} from '../src/content/story-journal.mjs';
import {firstPersonDecisionContext,journalPresentationText} from '../src/content/life-narrative.mjs';
test('compact journal groups exact adjacent routine repetitions without changing raw history or decisions',()=>{const a={age:3,text:'Rested.',kind:'activity',narrative:'I rested.'},b={...a,age:4},d={age:4,text:'A choice: Try again.',kind:'decision',narrative:'I tried again.'};const source=[a,{...a},b,d,{...d}],snapshot=JSON.stringify(source);assert.deepEqual(compactJournalRows(source).map(r=>r.count),[2,1,1,1]);assert.equal(JSON.stringify(source),snapshot);});
test('recorded decision effects belong only to the matching latest current-year memory',()=>{const last={title:'A choice',choice:'Try again',changes:{health:3,stress:-4},bonds:[{name:'Sofia',change:2}],netWorth:0},h={age:3,kind:'decision',text:'A choice: Try again.'};assert.equal(latestDecisionMemory([h],3,last),h);assert.equal(latestDecisionMemory([h],4,last),null);assert.equal(latestDecisionMemory([h,{...h,text:'Different choice.'}],3,last),null);assert.deepEqual(decisionEffectSummary(last).map(x=>x.text),['Stress −4','Health +3','Sofia bond +2']);});
test('known generic journal phrasing is first person without rewriting authored outcomes or storage',()=>{const h={kind:'decision',narrative:'Your plan to build a sandcastle with other children has run into a shortage of time and materials. You need to adapt.\n\nYou remember choosing "Keep trying" during First steps. My decision: Scale down and finish what you can. I gained confidence.'};assert.match(journalPresentationText(h),/^My plan to build a sandcastle.*had run into/);assert.match(journalPresentationText(h),/I needed to adapt/);assert.match(journalPresentationText(h),/I remembered choosing "Keep trying"/);assert.match(h.narrative,/^Your plan/);const authored={kind:'decision',narrative:'You remember choosing a new path. I shared my story.'};assert.equal(journalPresentationText(authored),authored.narrative);});

import {journalFocus,journalAccent} from '../src/content/story-journal.mjs';
test('highlights preserve returning consequences while routine entries remain available under All',()=>{const h=[{age:28,kind:'decision',text:'An important choice.'},{age:30,kind:'ripple',text:'A consequence from the past.'},{age:30,kind:'finance',text:'Annual cash flow.'},{age:30,kind:'people',text:'An invitation.'}],raw=JSON.stringify(h);assert.deepEqual(journalFocus(h,true),h.slice(0,2));assert.equal(journalAccent(h[1]).label,'Past decision returns');assert.equal(journalFocus(h,false),h);assert.equal(JSON.stringify(h),raw);});
