import test from 'node:test';
import assert from 'node:assert/strict';
import E from '../src/engine.mjs';
import {vocabulary,authoredLessons} from '../src/mandarin/catalog.mjs';
import {learningLevels,learnerSettings,wordsForText,authoredLesson,scenarioLearning,coverageAudit,modeStorage,lifeSlotKey,encounteredVocabulary} from '../src/mandarin/learning.mjs';
test('five-level architecture exposes only complete beginner mode with all three vocabulary fields',()=>{assert.equal(learningLevels.length,5);assert.deepEqual(learningLevels.filter(l=>l.available).map(l=>l.id),['beginner']);assert.deepEqual(learningLevels[0].policy,{story:'english',hanzi:true,pinyin:true,meaning:true});assert.equal(learnerSettings({level:'immersion'}).level,'beginner');assert.equal(learnerSettings(null).level,'beginner');});
test('classic save keys remain byte-compatible and Mandarin saves and profiles are disjoint',()=>{assert.equal(lifeSlotKey('classic',1),'lifely.save.v2');assert.equal(lifeSlotKey('classic',3),'lifely.save.v2.3');assert.equal(new Set(['classic','mandarin'].flatMap(m=>[1,2,3].map(i=>lifeSlotKey(m,i)))).size,6);assert.notEqual(modeStorage('classic').profile,modeStorage('mandarin').profile);assert.notEqual(modeStorage('classic').slot,modeStorage('mandarin').slot);});
test('curated vocabulary and authored translations have complete fields and unchanged scenario identity',()=>{assert.equal(new Set(vocabulary.map(w=>w.id)).size,vocabulary.length);for(const w of vocabulary){assert.match(w.hanzi,/\p{Script=Han}/u);assert.ok(w.pinyin.trim()&&w.meaning.trim()&&w.aliases.length);}for(const a of authoredLessons){assert.ok(authoredLesson(E.events[a.id]),'Stale lesson '+a.id);assert.ok(a.words.every(id=>vocabulary.some(w=>w.id===id)));}assert.equal(coverageAudit(E.events).authored,authoredLessons.length);});
test('all existing scenarios remain playable with truthful vocabulary fallback; rendering never changes choices or effects',()=>{for(const e of E.events){const before=JSON.stringify(e),view=scenarioLearning(e,e.prompt);assert.ok(view.words.length&&view.words.every(w=>w.hanzi&&w.pinyin&&w.meaning));assert.equal(view.choices.length,e.choices.length);assert.equal(JSON.stringify(e),before);}assert.equal(authoredLesson({...E.events[0],title:'Different scenario'}),null);assert.ok(!wordsForText('carpet contains a scarce resource').some(w=>w.id==='car'));assert.ok(wordsForText('I graduated from university.').some(w=>w.id==='graduate'));});
test('vocabulary notebook is deduplicated and journal exposure is derived without asserting mastery',()=>{assert.deepEqual(learnerSettings({level:'beginner',saved:['work','work','invalid']}).saved,['work']);assert.equal(encounteredVocabulary([{text:'Job'},{text:'Job'},{text:'Hospital',presentation:'redundant'}]).filter(w=>w.id==='work').length,1);assert.ok(!encounteredVocabulary([{text:'Hospital',presentation:'redundant'}]).length);});

test('all ninety original opening cards retain exact authored choice identities',()=>{for(let id=0;id<90;id++)assert.ok(authoredLesson(E.events[id]),'Missing authored lesson '+id);});

import {DAY,AGAIN,dueWords,rateWord} from '../src/mandarin/review.mjs';
test('recall starts with saved words, schedules successes and retries without simulation changes',()=>{
 const now=1700000000000;assert.deepEqual(dueWords(['work','work','family'],{},now),['work','family']);
 let r=rateWord(undefined,'known',now);assert.deepEqual(r,{stage:1,dueAt:now+DAY});
 assert.deepEqual(dueWords(['work','family'],{work:r},now),['family']);assert.deepEqual(dueWords(['work'],{work:r},now+DAY),['work']);
 r=rateWord(r,'known',now+DAY);assert.deepEqual(r,{stage:2,dueAt:now+4*DAY});
 assert.deepEqual(rateWord(r,'again',now),{stage:0,dueAt:now+AGAIN});assert.equal(rateWord({stage:5},'known',now).dueAt,now+30*DAY);assert.throws(()=>rateWord(r,'other',now));
});
test('old notebooks migrate safely and malformed or unknown review records are discarded',()=>{
 assert.deepEqual(learnerSettings({saved:['work']}).review,{});const good={stage:2,dueAt:123};
 assert.deepEqual(learnerSettings({saved:['work'],review:{work:good,unknown:good,family:{stage:99,dueAt:123},school:{stage:1,dueAt:-1}}}).review,{work:good});
 assert.deepEqual(learnerSettings(JSON.stringify({saved:['work'],review:{work:good}})).review,{work:good});
 assert.deepEqual(dueWords([], {work:good},123),[]);
});

test('linked story cards 90–119 include exact source prompts and complete bilingual choices',()=>{for(let id=90;id<120;id++){const event=E.events[id],lesson=authoredLesson(event),view=scenarioLearning(event,event.prompt);assert.ok(lesson&&view.story,'Missing story '+id);assert.equal(view.story.english,event.prompt);assert.match(view.story.hanzi,/\p{Script=Han}/u);assert.ok(view.story.pinyin);assert.equal(scenarioLearning(event,'Personalized prompt').story,null);for(const c of lesson.choices){assert.match(c.hanzi,/\p{Script=Han}/u);assert.ok(c.pinyin);}}assert.equal(coverageAudit(E.events).bilingualStories,278);});

test('all original ninety scenario prompts have exact-source authored bilingual descriptions',()=>{for(let id=0;id<90;id++){const event=E.events[id],lesson=authoredLesson(event),view=scenarioLearning(event,event.prompt);assert.ok(lesson&&view.story,'Missing story '+id);assert.equal(view.story.english,event.prompt);assert.match(view.story.hanzi,/\p{Script=Han}/u);assert.ok(view.story.pinyin.trim());assert.equal(scenarioLearning(event,event.prompt+' Additional context.').story,null);}});

test('cards 120–199 preserve all source identities, prompts and original two or three choices',()=>{let count=0;for(let id=120;id<200;id++){const e=E.events[id],a=authoredLesson(e),v=scenarioLearning(e,e.prompt);assert.ok(a&&v.story,'Missing '+id);assert.equal(v.story.english,e.prompt);assert.equal(a.choices.length,e.choices.length);for(const p of [a.story,...a.choices]){assert.match(p.hanzi,/\p{Script=Han}/u);assert.ok(p.pinyin.trim());}count+=a.choices.length;}assert.equal(count,200);assert.equal(coverageAudit(E.events).authored,278);});

test('cards 200–277 retain every source choice and all twelve complete journey routes',()=>{let count=0;for(let id=200;id<278;id++){const e=E.events[id],a=authoredLesson(e),v=scenarioLearning(e,e.prompt);assert.ok(a&&v.story,'Missing '+id);assert.equal(v.story.english,e.prompt);assert.equal(a.choices.length,e.choices.length);for(const p of [a.story,...a.choices]){assert.match(p.hanzi,/\p{Script=Han}/u);assert.ok(p.pinyin.trim());}count+=a.choices.length;}assert.equal(count,186);for(let id=230;id<278;id+=4){assert.equal(E.events[id].followId,id+1);assert.equal(E.events[id+1].trial.winId,id+2);assert.equal(E.events[id+1].trial.lossId,id+3);}});
