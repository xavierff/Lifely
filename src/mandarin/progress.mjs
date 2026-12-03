import {conversations} from './conversations.mjs';
import {dueWords} from './review.mjs';
export const DAILY_GOAL=5;
export const localDay=(now=Date.now())=>{const d=new Date(now);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');};
export function sanitizeActivity(raw){
 const out={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return out;
 for(const key of Object.keys(raw).sort().slice(-60)){const n=raw[key];if(/^\d{4}-\d{2}-\d{2}$/.test(key)&&Number.isSafeInteger(n)&&n>0&&n<=9999)out[key]=n;}return out;
}
export function recordActivity(raw,now=Date.now()){const day=localDay(now),out=sanitizeActivity(raw);out[day]=Math.min(9999,(out[day]||0)+1);return sanitizeActivity(out);}
export function learningSnapshot(prefs,now=Date.now()){return {saved:prefs.saved.length,due:dueWords(prefs.saved,prefs.review,now).length,reviewed:prefs.saved.filter(id=>!!prefs.review[id]).length,completed:prefs.completedConversations.length,total:conversations.length,today:prefs.activity?.[localDay(now)]||0,goal:DAILY_GOAL};}
export function recommendedConversations(context={},completed=[]){
 const age=Number.isFinite(context?.age)?context.age:null;
 const order=age===null?['family','restaurant','friends']:age<6?['family','home','red-envelope']:age<18?['school','friends','family']:context.working?['career','restaurant','friends']:age>=65?['home','family','friends']:['career','shopping','travel'];
 const score=c=>(order.includes(c.id)?10-order.indexOf(c.id):0)+(completed.includes(c.id)?0:20);
 return [...conversations].sort((a,b)=>score(b)-score(a)).slice(0,3);
}
