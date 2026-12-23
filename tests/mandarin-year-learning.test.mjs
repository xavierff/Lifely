import test from 'node:test';
import assert from 'node:assert/strict';
import {yearTopic,yearAgePhrase,yearSentences} from '../src/mandarin/year-learning.mjs';
import {yearVocabulary,wordById} from '../src/mandarin/learning.mjs';
import {buildSentenceRound,checkSentence,retrySentences} from '../src/mandarin/sentences.mjs';
import {recordPractice} from '../src/mandarin/adaptive.mjs';
import {journalChoiceLearning,journalMilestoneLearning} from '../src/mandarin/journal.mjs';
import {openingBundle} from '../src/content/first-years.mjs';
test('each consecutive year changes the age topic and all topics use valid vocabulary',()=>{
 for(let age=0;age<110;age++){assert.notEqual(yearTopic(age).id,yearTopic(age+1).id);assert.match(yearAgePhrase(age).hanzi,/\p{Script=Han}/u);}
 for(const q of yearSentences)for(const id of q.wordIds)assert.ok(wordById(id),id);
 assert.equal(yearAgePhrase(4).pinyin,'Wǒ jīnnián sì suì.');
});
test('current year vocabulary prioritizes actual journal content and does not mutate saves',()=>{
 const h=[{age:3,text:'I met a doctor.'},{age:4,text:'My father read a book.'}];const before=JSON.stringify(h);
 const a=yearVocabulary(h,3),b=yearVocabulary(h,4);
 assert.ok(a.actualIds.has('doctor'));assert.ok(b.actualIds.has('father'));assert.ok(!b.actualIds.has('doctor'));
 assert.notDeepEqual(a.words.map(w=>w.id),b.words.map(w=>w.id));assert.equal(JSON.stringify(h),before);
});
test('sentence rounds start with different age-appropriate practice and persist mistakes at every level',()=>{
 for(const level of ['beginner','elementary','intermediate','advanced','immersion']){
  const a=buildSentenceRound([],0,8,{},level,4)[0],b=buildSentenceRound([],0,8,{},level,5)[0];
  assert.ok(a.year&&!a.personal);assert.notEqual(a.id,b.id);assert.ok(checkSentence(a,a.parts.map((_,i)=>i)));
  assert.equal(recordPractice({},'sentence',a.id,'missed',10)['sentence:'+a.id].attempts,1);
  assert.equal(retrySentences([a.id],[],level,4)[0].id,a.id);
 }
});
test('childhood decision fallback translates the recorded choice, not invented consequences',()=>{
 const {cards,lessons}=openingBundle(1329);const c=cards[0],entry={kind:'decision',age:c.min,text:c.title+': '+c.choices[0].text+'.'};
 assert.deepEqual(journalChoiceLearning(entry),lessons[0].choices[0]);
 assert.equal(journalChoiceLearning({...entry,text:'Different decision.'}),null);
 assert.equal(journalChoiceLearning({...entry,presentation:'redundant'}),null);
 assert.equal(journalMilestoneLearning({age:4,kind:'story',text:'Celebrated age 4.'}).hanzi,'我过生日了。');
});
