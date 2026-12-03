import {identityTraits} from './life-identity.mjs';
const names=Object.fromEntries(identityTraits.map(x=>[x.id,x.name]));
const validAge=(a,max)=>Number.isInteger(a)&&a>=0&&a<=max;
const text=x=>typeof x==='string'&&x.trim()?x.trim():'';
export function personalReflections(s){
 const age=s?.age??0,q=s?.identity||{},book=s?.ambitions||{};
 const years=new Map([...(q.history||[]),...Object.values(q.journey||{})].filter(x=>x&&validAge(x.age,age)&&names[x.dominant]).map(x=>[x.age,x]));
 const ordered=[...years.values()].sort((a,b)=>a.age-b.age),first=ordered[0],last=ordered.at(-1);
 const evolution=first&&last?{first:{age:first.age,trait:names[first.dominant],fulfilled:first.fulfilled},last:{age:last.age,trait:names[last.dominant],fulfilled:last.fulfilled},changed:first.dominant!==last.dominant,years:ordered.length}:null;
 const decisions=Object.entries(q.decisionYears||{}).filter(([a,x])=>validAge(Number(a),age)&&x?.delta>0&&names[x.trait]&&text(x.title)).map(([a,x])=>({age:Number(a),title:x.title,choice:x.choice,trait:names[x.trait],delta:x.delta})).sort((a,b)=>a.age-b.age);
 const highlights=decisions.length>6?[...decisions.slice(0,3),...decisions.slice(-3)]:decisions;
 const goals=[...(book.completed||[]),...(book.unfulfilled||[])].filter(x=>x&&validAge(x.startedAge,age)&&validAge(x.endedAge,age)&&x.startedAge<=x.endedAge&&['completed','abandoned','expired'].includes(x.status)&&text(x.name)).sort((a,b)=>b.endedAge-a.endedAge).slice(0,6).map(x=>({id:x.id+':'+x.startedAge,age:x.endedAge,started:x.startedAge,name:x.name,status:x.status,mentor:text(x.mentor)}));
 const reunions=(s?.emotional?.threads||[]).filter(x=>x&&x.status==='resolved'&&validAge(x.sourceAge,age)&&validAge(x.resolvedAge,age)&&x.resolvedAge>=x.sourceAge&&text(x.personName)&&['trusted','strained','understood'].includes(x.reunionOutcome)).sort((a,b)=>b.resolvedAge-a.resolvedAge).slice(0,6).map(x=>({id:x.id,person:x.personName,theme:x.theme,age:x.sourceAge,reunionAge:x.resolvedAge,outcome:x.reunionOutcome,reflection:text(x.finalLine)}));
 return {evolution,decisions:highlights,goals,reunions,hasData:!!(evolution||highlights.length||goals.length||reunions.length)};
}
