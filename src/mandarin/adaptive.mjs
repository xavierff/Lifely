import {yearSentences} from './year-learning.mjs';
import {vocabulary} from './catalog.mjs';
import {sentenceExercises} from './sentence-data.mjs';
const wordIds=new Set(vocabulary.map(w=>w.id)),sentenceIds=new Set([...sentenceExercises,...yearSentences].map(q=>q.id));
const modes=['recognition','listening','sentence'],outcomes=['correct','assisted','missed'];
const valid=(mode,id)=>modes.includes(mode)&&(mode==='sentence'?sentenceIds:wordIds).has(id);
const key=(mode,id)=>mode+':'+id;
export function sanitizePracticeStats(raw){
 const out={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
 for(const [k,v] of Object.entries(raw)){const split=k.indexOf(':'),mode=k.slice(0,split),id=k.slice(split+1);
 if(!valid(mode,id)||!v||!Array.isArray(v.recent)||!v.recent.length||!v.recent.every(x=>outcomes.includes(x))||!Number.isSafeInteger(v.attempts)||v.attempts<v.recent.length||v.attempts>9999||!Number.isSafeInteger(v.correct)||v.correct<0||v.correct>v.attempts||!Number.isSafeInteger(v.last)||v.last<0)continue;
 const recent=v.recent.slice(-5);if(v.correct<recent.filter(x=>x==='correct').length||v.attempts-v.correct<recent.filter(x=>x!=='correct').length)continue;
 out[k]={attempts:v.attempts,correct:v.correct,recent,last:v.last};}
 return out;
}
export function recordPractice(raw,mode,id,result,now=Date.now()){
 const out=sanitizePracticeStats(raw);if(!valid(mode,id)||!outcomes.includes(result)||!Number.isSafeInteger(now)||now<0)return out;
 const k=key(mode,id),v=out[k]||{attempts:0,correct:0,recent:[],last:0};
 if(v.attempts===9999)return out;
 out[k]={attempts:v.attempts+1,correct:v.correct+(result==='correct'?1:0),recent:[...v.recent,result].slice(-5),last:now};return out;
}
export const needsSupport=v=>!v||v.recent.slice(-2).length<2||!v.recent.slice(-2).every(x=>x==='correct');
export function weakItems(raw,mode){
 const clean=sanitizePracticeStats(raw);
 return Object.entries(clean).filter(([k,v])=>k.startsWith(mode+':')&&needsSupport(v)&&v.recent.some(x=>x!=='correct')).map(([k,v])=>({id:k.slice(mode.length+1),mode,...v,priority:v.recent.reduce((n,x)=>n+(x==='missed'?2:x==='assisted'?1:0),0)})).sort((a,b)=>b.priority-a.priority||a.last-b.last||a.id.localeCompare(b.id));
}
export function priorityWords(raw,limit=4){
 const rows=[...weakItems(raw,'listening'),...weakItems(raw,'recognition')].sort((a,b)=>b.priority-a.priority||a.last-b.last||a.id.localeCompare(b.id));
 return [...new Map(rows.map(r=>[r.id,rows.find(x=>x.id===r.id)])).values()].slice(0,Math.max(0,limit));
}
export function practiceSnapshot(raw){
 const clean=sanitizePracticeStats(raw),summarize=mode=>{const values=Object.entries(clean).filter(([k])=>k.startsWith(mode+':')).map(([,v])=>v),attempts=values.reduce((n,v)=>n+v.attempts,0),correct=values.reduce((n,v)=>n+v.correct,0);return {attempts,correct,accuracy:attempts?Math.round(100*correct/attempts):null,weak:weakItems(clean,mode).length};};
 return {recognition:summarize('recognition'),listening:summarize('listening'),sentence:summarize('sentence'),wordsToReview:priorityWords(clean,1000).length};
}
// Advisory only: never unlock a learning level or infer speaking ability from recognition.
export function nextLearningGoal(raw){
 const s=practiceSnapshot(raw);
 if(s.wordsToReview)return {panel:'practice',label:'Practice difficult vocabulary',detail:s.wordsToReview+' words with recent mistakes or assistance'};
 if(s.sentence.weak)return {panel:'sentences',label:'Revisit difficult sentences',detail:s.sentence.weak+' sentences to revisit'};
 if(s.recognition.attempts+s.listening.attempts<20)return {panel:'practice',label:'Build vocabulary familiarity',detail:'Try 20 answered listening or recognition questions'};
 return {panel:'sentences',label:'Build sentences from your life',detail:'Practice putting familiar words into sentences'};
}

