import {yearTopic,currentYearEntries} from './year-learning.mjs';
import {vocabulary,authoredLessons} from './catalog.mjs';
import {preferredAlias} from './quality.mjs';
import {sanitizeReview} from './review.mjs';
import {sanitizeCompleted} from './conversations.mjs';
import {sanitizeActivity} from './progress.mjs';
import {sanitizeNpcPractice} from './npc-conversations.mjs';
import {sanitizePracticeStats} from './adaptive.mjs';
export const learningLevels=Object.freeze([
 {id:'beginner',label:'Beginner',description:'English story · Hanzi, Pinyin and English vocabulary always visible',available:true,policy:{story:'english',hanzi:true,pinyin:true,meaning:true}},
 {id:'elementary',label:'Elementary',description:'Bilingual stories · Hanzi, Pinyin and English together',available:true,policy:{story:'bilingual',hanzi:true,pinyin:true,meaning:true}},
 {id:'intermediate',label:'Intermediate',description:'Independent Mandarin reading · optional Pinyin and English · comprehension practice',available:true,policy:{story:'mandarin',hanzi:true,pinyin:false,meaning:false}},
 {id:'advanced',label:'Advanced',description:'Mandarin-first decisions and dialogue · inference, idioms and optional help',available:true,policy:{story:'mandarin',hanzi:true,pinyin:false,meaning:false}},
 {id:'immersion',label:'Immersion',description:'中文优先 · Mandarin definitions, contextual reading and optional help',available:true,policy:{story:'natural',hanzi:true,pinyin:false,meaning:false}}
]);
export const learningLevel=id=>learningLevels.find(x=>x.id===id)||learningLevels[0];
export function selectedLearningLevel(id){return learningLevels.find(x=>x.id===id&&x.available)||learningLevels[0];}
// Keep untranslated context visible, including any unmatched or unexpected suffix.
export function storyReading(level,prompt,story){const first=['elementary','intermediate','advanced','immersion'].includes(selectedLearningLevel(level).id)&&!!story&&typeof prompt==='string'&&typeof story.english==='string'&&(prompt===story.english||prompt.startsWith(story.english+'\n\n'));return first?{mandarinFirst:true,english:story.english,context:prompt.slice(story.english.length).trim()}:{mandarinFirst:false,english:prompt,context:''};}
export const modeStorage=(experience='classic')=>experience==='mandarin'?{save:'lifely.mandarin.save.v1',slot:'lifely.mandarin.active.slot.v1',profile:'lifely.mandarin.player.profile.v1'}:{save:'lifely.save.v2',slot:'lifely.active.slot',profile:'lifely.player.profile.v1'};
export const lifeSlotKey=(experience,slot)=>modeStorage(experience).save+(slot===1?'':'.'+slot);
export const learnerKey='lifely.mandarin.learning.v1';
const byId=new Map(vocabulary.map(v=>[v.id,v]));
const byScenario=new Map(authoredLessons.map(v=>[v.id,v]));
export const wordById=id=>byId.get(id)||null;
const normalize=text=>String(text||'').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' -]+/g,' ').replace(/\s+/g,' ').trim();
const matchers=vocabulary.filter(word=>word.contextMatch!==false).flatMap(word=>word.aliases.map(alias=>({word,alias:normalize(alias)}))).sort((a,b)=>b.alias.length-a.alias.length);
export function wordsForText(text,limit=5){
 if(!Number.isInteger(limit)||limit<=0)return [];
 const source=' '+normalize(text)+' ',selected=[],seen=new Set();let remaining=source;
 for(const {word,alias} of matchers){const preferred=preferredAlias(alias,source);if(preferred!==undefined&&preferred!==word.id)continue;if(seen.has(word.id)||!remaining.includes(' '+alias+' '))continue;selected.push(word);seen.add(word.id);remaining=remaining.replaceAll(' '+alias+' ',' ');if(selected.length>=limit)break;}
 return selected;
}
export function authoredLesson(event){
 const a=byScenario.get(event?.id);return a&&a.title===event.title&&a.choices.length===event.choices?.length&&a.choices.every((c,i)=>c.english===event.choices[i].text)?a:null;
}
// Translate only a verified source paragraph; never infer an NPC's identity from free text.
const promiseTranslations=new Map([
 ['Preserve a relative’s collection of letters',['保存亲戚的书信收藏','bǎocún qīnqi de shūxìn shōucáng']],
 ['Keep a family craft accessible to the next generation',['让下一代有机会学习家族手艺','ràng xià yí dài yǒu jīhuì xuéxí jiāzú shǒuyì']],
 ['Restore a community garden tied to your family history',['修复与家族历史有关的社区花园','xiūfù yǔ jiāzú lìshǐ yǒuguān de shèqū huāyuán']],
 ['Honor a promise to fund learning for future relatives',['履行为后代亲属提供教育资助的承诺','lǚxíng wèi hòudài qīnshǔ tígōng jiàoyù zīzhù de chéngnuò']],
 ['the family promise',['家族承诺','jiāzú chéngnuò']]
]);
function characterStory(story,event,prompt,context){
 if(event.origin!=='character-drama'||!context||typeof context!=='object')return null;
 const tokens=[...new Set([...story.english.matchAll(/\{(npc|promise)\}/g)].map(m=>m[1]))];
 if(!tokens.length)return null;
 const values={};
 for(const k of tokens){
  const value=context[k];if(typeof value!=='string'||!value.trim())return null;
  const translated=k==='promise'?promiseTranslations.get(value):value==='someone you know'?['你认识的人','nǐ rènshi de rén']:[value,value];
  if(!translated)return null;
  values[k]={english:value,hanzi:translated[0],pinyin:translated[1]};
 }
 const render=field=>story[field].replace(/\{(npc|promise)\}/g,(_,key)=>values[key][field]);
 const english=render('english');
 if(prompt!==english&&!(typeof prompt==='string'&&prompt.startsWith(english+'\n\n')))return null;
 return {english,hanzi:render('hanzi'),pinyin:render('pinyin'),partial:prompt!==english};
}
const personalities=new Map([
 ['driven',['有进取心','yǒu jìnqǔxīn']],['supportive',['乐于支持别人','lèyú zhīchí biérén']],['independent',['独立自主','dúlì zìzhǔ']],['cautious',['谨慎','jǐnshèn']],['competitive',['好胜','hàoshèng']],['creative',['富有创造力','fùyǒu chuàngzàolì']]
]);
const relationshipContext=new Map([
 ['There is already significant tension between you.',['你们之间已经存在明显的紧张关系。','Nǐmen zhījiān yǐjīng cúnzài míngxiǎn de jǐnzhāng guānxì.']],
 ['They have generally trusted you in the past.',['过去对方通常信任你。','Guòqù duìfāng tōngcháng xìnrèn nǐ.']],
 ['Trust between you is fragile.',['你们之间的信任很脆弱。','Nǐmen zhījiān de xìnrèn hěn cuìruò.']],
 ['Your past interactions still matter.',['你们过去的互动仍然很重要。','Nǐmen guòqù de hùdòng réngrán hěn zhòngyào.']]
]);
function socialStory(story,prompt,ctx){
 if(!ctx||typeof ctx!=='object'||typeof ctx.contact!=='string'||!ctx.contact.trim())return null;
 const name=ctx.contact,base=story.english.replaceAll('{contact}',()=>name);
 const fallback=ctx.former===true&&name==='Your former contact';
 let hanzi=story.hanzi.replaceAll('{contact}',()=>fallback?'你以前认识的人':name);
 let pinyin=story.pinyin.replaceAll('{contact}',()=>fallback?'nǐ yǐqián rènshi de rén':name);
 if(fallback)return prompt===base?{english:base,hanzi,pinyin,partial:false}:null;
 const trait=personalities.get(ctx.personality),relation=relationshipContext.get(ctx.relationship);
 if(!trait||!relation)return null;
 const english=base+' '+name+' tends to be '+ctx.personality+'. '+ctx.relationship;
 if(prompt!==english)return null;
 hanzi+=' '+name+'往往'+trait[0]+'。'+relation[0];
 pinyin+=' '+name+' wǎngwǎng '+trait[1]+'. '+relation[1];
 return {english,hanzi,pinyin,partial:false};
}
export function storyForPrompt(lesson,event,prompt,personName){
 const story=lesson?.story;if(!story||story.english!==event?.prompt)return null;
 if(story.english===prompt)return story;
 if(event.origin==='character-drama')return characterStory(story,event,prompt,personName);
 if(event.socialStage)return socialStory(story,prompt,personName);
 if(!story.english.includes('{')&&typeof prompt==='string'&&prompt.startsWith(story.english+'\n\n'))return {...story,partial:true};
 if(!event.saga||!story.english.includes('{person}')||typeof personName!=='string'||!personName.trim())return null;
 const base=story.english.replaceAll('{person}',()=>personName);
 const former=' Your relationship has since ended, but this chapter still concerns your former partner.';
 const first=String(prompt||'').split('\n\n')[0];
 if(first!==base&&first!==base+former)return null;
 const fallback=personName==='someone close to you';
 let hanzi=story.hanzi.replaceAll('{person}',()=>fallback?'你亲近的人':personName);
 let pinyin=story.pinyin.replaceAll('{person}',()=>fallback?'nǐ qīnjìn de rén':personName);
 if(first===base+former){hanzi+=' 你们的关系后来结束了，但这段故事仍与前任伴侣有关。';pinyin+=' Nǐmen de guānxì hòulái jiéshù le, dàn zhè duàn gùshi réng yǔ qiánrèn bànlǚ yǒuguān.';}
 return {english:first,hanzi,pinyin,partial:prompt!==first};
}
export function scenarioLearning(event,prompt,personName){
 const lesson=authoredLesson(event),matched=wordsForText([event?.title,prompt,...(event?.choices||[]).map(c=>c.text)].join(' '),5);
 const words=[...new Map([...(lesson?.words||[]).map(wordById).filter(Boolean),...matched].map(v=>[v.id,v])).values()].slice(0,5);
 return {words:words.length?words:[wordById('choice')],authored:!!lesson,story:storyForPrompt(lesson,event,prompt,personName),choices:(event?.choices||[]).map((c,i)=>({phrase:lesson?.choices[i]||null,words:wordsForText(c.text,2)}))};
}
export function encounteredVocabulary(history){
 const ids=new Set();for(const h of history||[]){if(h?.presentation==='redundant')continue;for(const w of wordsForText(h.narrative||h.text,5))ids.add(w.id);}
 return [...ids].map(wordById).filter(Boolean);
}
export function learnerSettings(raw){try{const o=typeof raw==='string'?JSON.parse(raw):raw;return {level:selectedLearningLevel(o?.level).id,saved:[...new Set(Array.isArray(o?.saved)?o.saved.filter(id=>byId.has(id)):[])],review:sanitizeReview(o?.review,byId.keys()),completedConversations:sanitizeCompleted(o?.completedConversations),activity:sanitizeActivity(o?.activity),npcPractice:sanitizeNpcPractice(o?.npcPractice),practiceStats:sanitizePracticeStats(o?.practiceStats)};}catch{return {level:'beginner',saved:[],review:{},completedConversations:[],activity:{},npcPractice:{},practiceStats:{}};}}
export function coverageAudit(events){return {scenarios:events.length,authored:events.filter(e=>!!authoredLesson(e)).length,bilingualStories:events.filter(e=>authoredLesson(e)?.story?.english===e.prompt).length,starterVocabulary:vocabulary.length,withContext:events.filter(e=>wordsForText([e.title,e.prompt,...e.choices.map(c=>c.text)].join(' '),1).length).length};}


// Prioritize the newest actual journal entries, then age-appropriate examples. Historical
// vocabulary remains available without pretending that practice examples happened in-game.
export function yearVocabulary(history=[],age=0){
 const actual=currentYearEntries(history,age).flatMap(h=>wordsForText(h.narrative||h.text,4));
 const topic=yearTopic(age),fresh=[...new Map(actual.map(w=>[w.id,w])).values()].slice(0,9),words=[...new Map([...fresh,...topic.wordIds.map(wordById).filter(Boolean)].map(w=>[w.id,w])).values()];
 return {topic,words:words.slice(0,12),actualIds:new Set(actual.map(w=>w.id))};
}
