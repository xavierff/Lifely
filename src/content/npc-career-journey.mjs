// Capture observed career changes, not fictional promotions or extra cash.
const int=n=>Number.isSafeInteger(n)&&n>=0;
const clip=(v,n=160)=>String(v??'').slice(0,n);
const snapshot=p=>({age:p.age,job:int(p.world.job)?p.world.job:null,level:int(p.world.level)?p.world.level:0,education:int(p.world.education)?p.world.education:0,ambition:clip(p.world.ambition,80)});
export function careerJourneyBefore(s){return new Map(s.people.filter(p=>p.alive&&p.world).map(p=>[p.id,snapshot(p)]));}
const kinds=['hired','career-change','job-end','promotion','level-decrease','qualification','retired','ambition-change'];
const jobTitle=(careers,id)=>careers[id]?.title||'a position';
export function careerJourneyYear(s,before,careers,degrees=[]){
 for(const p of s.people){
  if(!p.alive||!p.world||p.age<18)continue;
  const prev=before.get(p.id);if(!prev)continue;
  const now=snapshot(p),w=p.world,h=w.careerJourney??={events:[],promotions:0,jobChanges:0,qualifications:0,jobEnds:0,last:null};
  if(h.last?.generation===s.generation&&h.last.age===s.age)continue;
  const add=(kind,text)=>h.events.push({generation:s.generation,age:s.age,personAge:p.age,kind,text:clip(text)});
  if(prev.age<65&&now.age>=65){add('retired','Reached retirement age.');}
  else if(prev.job!==now.job){
   if(now.job===null){h.jobEnds++;add('job-end','Left work as '+jobTitle(careers,prev.job)+'.');}
   else if(prev.job===null){add('hired','Started work as '+jobTitle(careers,now.job)+'.');}
   else{h.jobChanges++;add('career-change','Changed from '+jobTitle(careers,prev.job)+' to '+jobTitle(careers,now.job)+'.');}
  }else if(now.job!==null&&now.level!==prev.level){
   if(now.level>prev.level){h.promotions+=now.level-prev.level;add('promotion','Advanced to career level '+(now.level+1)+'/6 as '+jobTitle(careers,now.job)+'.');}
   else add('level-decrease','Moved to career level '+(now.level+1)+'/6 as '+jobTitle(careers,now.job)+'.');
  }
  if(now.education>prev.education){h.qualifications+=now.education-prev.education;add('qualification','Reached '+(degrees[now.education]||'education level '+now.education)+'.');}
  if(now.ambition!==prev.ambition&&now.ambition)add('ambition-change','Priorities changed to '+now.ambition.toLowerCase()+'.');
  h.events=h.events.slice(-18);h.last={generation:s.generation,age:s.age};
 }
}
export function careerJourneyView(p,careers=[]){
 if(!p?.world)return null;
 const w=p.world,h=w.careerJourney;
 return {occupation:p.age<18?'Student':p.age>=65?'Retired':w.job===null?'Seeking work':jobTitle(careers,w.job),level:p.age>=18&&p.age<65&&w.job!==null?w.level+1:null,ambition:w.ambition,events:h?.events.slice().reverse()||[],promotions:h?.promotions||0,jobChanges:h?.jobChanges||0,qualifications:h?.qualifications||0,jobEnds:h?.jobEnds||0};
}
export function validCareerJourneys(s){
 return s.people.every(p=>{const h=p.world?.careerJourney;if(h===undefined)return true;const stamp=x=>x&&int(x.generation)&&x.generation>=1&&x.generation<=s.generation&&int(x.age)&&x.age<=110&&(x.generation<s.generation||x.age<=s.age);return !!h&&['promotions','jobChanges','qualifications','jobEnds'].every(k=>int(h[k]))&&stamp(h.last)&&Array.isArray(h.events)&&h.events.length<=18&&h.events.every((e,i)=>stamp(e)&&int(e.personAge)&&e.personAge>=18&&kinds.includes(e.kind)&&typeof e.text==='string'&&e.text.length<=160&&(i===0||e.generation>h.events[i-1].generation||e.generation===h.events[i-1].generation&&e.age>=h.events[i-1].age));});
}
