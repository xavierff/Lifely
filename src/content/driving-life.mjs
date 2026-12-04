// Fictional, country-neutral driving progression. Not a real-world licensing exam.
const cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const initial=()=>({version:1,skill:20,practiceAge:null,theoryAge:null,theoryPassed:null,practicalAge:null,licenseAge:null,tripAge:null,trips:0,failures:0,firstCarAge:null});
const read=s=>s.drivingLife||initial();
const ensure=s=>s.drivingLife??=initial();
const questions=[
 {prompt:'You are too tired to concentrate. What do you do?',options:['Stop and rest somewhere safe','Keep going to save time','Ignore how tired you feel'],correct:0},
 {prompt:'A friend wants you to check a message while driving. What do you do?',options:['Read it quickly','Wait until safely parked','Ask them to hold the phone in front of you'],correct:1},
 {prompt:'Your car has a warning you do not understand. What is the sensible choice?',options:['Ignore it','Assume it will disappear','Stop safely and arrange a check'],correct:2},
 {prompt:'You feel pressured to rush a journey. What do you do?',options:['Plan more time and drive calmly','Rush to impress your friends','Treat the trip as a race'],correct:0}
];
export function drivingView(s){const q=read(s),car=s.properties.find(p=>p.id==='car')||null,question=questions[(s.age+(s.country||0))%questions.length];return {...q,available:s.age>=16,car,question:{prompt:question.prompt,options:question.options},ready:q.skill>=60,licensed:q.licenseAge!==null};}
export function drivingCommands(s,country){
 if(!s.alive||s.age<16||s.justice?.years>0||s.justice?.case)return [];
 const q=read(s),out=[],a=s.actions>0,put=(id,label,detail,ok=true)=>out.push({id:'driving:'+id,label,detail,enabled:a&&ok}),fee=Math.round(100*country.cost);
 if(q.licenseAge===null){
  put('practice','Take a driving lesson','Simulated supervised practice · +20 skill',q.practiceAge!==s.age);
  if(q.theoryPassed===null){const question=questions[(s.age+(s.country||0))%questions.length];question.options.forEach((label,i)=>put('theory:'+i,label,'Driving theory test · '+question.prompt,q.theoryAge!==s.age));}
  put('practical','Take practical test','$'+fee+' test fee · requires theory pass and 60 skill',q.theoryPassed!==null&&q.skill>=60&&q.practicalAge!==s.age&&s.cash>=fee);
 }else{
  const car=s.properties.find(p=>p.id==='car'),ready=car&&(!car.vehicle?.fault)&&(car.vehicle?.condition??85)>=35;
  if(car){put('trip:solo',q.trips?'Take a scenic drive':'Take your first drive','Create a memory · +3 happiness',ready&&q.tripAge!==s.age);put('trip:friend','Take a friend on a drive','Share a memory with a friend',ready&&q.tripAge!==s.age&&s.people.some(p=>p.alive&&p.role==='friend'&&p.age>=16));}
 }
 return out;
}
export function drivingAct(s,id,country,ctx){
 if(!drivingCommands({...s,actions:s.actions+1},country).some(c=>c.id===id&&c.enabled))throw Error('Driving action unavailable.');
 const q=ensure(s),[,verb,arg]=id.split(':');let story;
 if(verb==='practice'){q.practiceAge=s.age;q.skill=cap(q.skill+20);ctx.change(s,'confidence',2);story='I took a supervised driving lesson. I felt a little more confident behind the wheel.';}
 else if(verb==='theory'){q.theoryAge=s.age;const success=Number(arg)===questions[(s.age+(s.country||0))%questions.length].correct;if(success){q.theoryPassed=s.age;story='I passed my driving theory test.';}else{q.failures++;ctx.change(s,'stress',2);story='I failed my driving theory test. I will try again next year.';}}
 else if(verb==='practical'){q.practicalAge=s.age;ctx.spend(s,Math.round(100*country.cost));q.licenseAge=s.age;ctx.change(s,'confidence',5);story='I passed my practical driving test and earned my driving license!';}
 else if(verb==='trip'){q.tripAge=s.age;q.trips++;const first=q.trips===1,friend=arg==='friend'?s.people.filter(p=>p.alive&&p.role==='friend'&&p.age>=16).sort((a,b)=>b.bond-a.bond||a.id-b.id)[0]:null;ctx.change(s,'happiness',3);if(friend)ctx.bond(s,friend,4,'Shared a scenic drive');story=first?'I took my first drive in my own car'+(friend?' with '+friend.name:'')+'.':friend?'I went for a scenic drive with '+friend.name+'.':'I took a quiet scenic drive and enjoyed the freedom of having my own car.';}
 ctx.add(s,story,verb==='practical'?'milestone':'activity',story);
}
export function rememberFirstCar(s,ctx){const q=ensure(s);if(q.firstCarAge!==null)return;q.firstCarAge=s.age;ctx.add(s,'Bought my first car.','milestone','I bought my first used car. It was not glamorous, but it was mine.');}
export function validateDriving(s){const q=s.drivingLife;if(q===undefined)return true;const age=(v,min=16)=>v===null||Number.isInteger(v)&&v>=min&&v<=s.age;return !!q&&q.version===1&&Number.isInteger(q.skill)&&q.skill>=20&&q.skill<=100&&['practiceAge','theoryAge','theoryPassed','practicalAge','licenseAge','tripAge'].every(k=>age(q[k]))&&age(q.firstCarAge,18)&&Number.isInteger(q.trips)&&q.trips>=0&&q.trips<=Math.max(0,s.age-15)&&Number.isInteger(q.failures)&&q.failures>=0&&q.failures<=Math.max(0,s.age-15)&&(q.theoryPassed===null||q.theoryPassed===q.theoryAge)&&(q.licenseAge===null?q.practicalAge===null:q.licenseAge===q.practicalAge&&q.theoryPassed!==null&&q.theoryPassed<=q.licenseAge&&q.skill>=60)&&(q.trips===0?q.tripAge===null:q.licenseAge!==null&&q.tripAge!==null&&q.tripAge>=q.licenseAge);}
