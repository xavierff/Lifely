// School social layer shares the existing classmate roster, not a second set of people.
const cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const age=(n,max=110)=>Number.isInteger(n)&&n>=6&&n<=max;
export const schoolCliques=[{id:'makers',name:'Creative crew',stat:'creativity'},{id:'scholars',name:'Study circle',stat:'knowledge'},{id:'athletes',name:'Sports crowd',stat:'health'},{id:'helpers',name:'Community crew',stat:'kindness'}];
const fresh=()=>({version:1,visibility:30,respect:50,clique:null,last:{},election:null,elections:[],history:[],graduated:null});
const state=e=>e.schoolSocial||fresh(),ensure=e=>e.schoolSocial??=fresh();
const schoolAge=s=>s.age>=6&&s.age<=18;
const peerGroup=(p,i)=>schoolCliques[i%schoolCliques.length].id;
const labelFor=(p)=>p.trust>=80&&p.rivalry<=25?'Close friend':p.rivalry>=65?'Rival':p.trust>=60?'Friendly':'Acquaintance';
export function schoolSocialView(s,e){const q=state(e),peers=(e.classmates||[]).map((p,i)=>({id:p.id,name:p.name,clique:schoolCliques.find(c=>c.id===peerGroup(p,i)).name,trust:p.trust,rivalry:p.rivalry,relationship:labelFor(p)}));return {school:schoolAge(s),visible:schoolAge(s)||!!e.schoolSocial&&peers.length>0,initialized:!!e.schoolSocial,visibility:q.visibility,respect:q.respect,clique:schoolCliques.find(c=>c.id===q.clique)?.name||'Independent',peers,election:q.election,elections:q.elections.slice().reverse(),history:q.history.slice(-4).reverse(),graduated:q.graduated};}
export function schoolSocialCommands(s,e){
 if(!s.alive||s.age<6||s.pending!==null||s.mini||e.active||s.justice?.years>0||s.justice?.case)return [];
 const q=state(e),out=[],student=schoolAge(s),put=(id,label,detail,ok=true)=>out.push({id:'scene:start:school-social:'+id,label,detail,enabled:s.actions>0&&ok});
 if(student&&!e.schoolSocial){put('meet','Meet your school circle','Meet four recurring classmates; one action');return out}
 if(!e.schoolSocial)return out;
 if(student){
  for(const c of schoolCliques)put('join:'+c.id,'Join '+c.name,'Change your school circle · once per year',q.clique!==c.id&&q.last.clique!==s.age);
  if(q.clique)put('leave','Stay independent','Leave your clique without losing friends',q.last.clique!==s.age);
  for(const p of e.classmates||[]){put('invite:'+p.id,'Invite '+p.name+' to hang out','Build trust, reduce rivalry · once per peer per year',q.last[p.id]!==s.age);put('challenge:'+p.id,'Challenge '+p.name+' to a friendly contest','Visibility rises; competitive tension may increase',q.last[p.id]!==s.age);if(p.rivalry>=25)put('repair:'+p.id,'Clear the air with '+p.name,'Lower rivalry and rebuild trust',q.last[p.id]!==s.age);}
  put('help','Help organize a school event','Earn respect and visibility · once per year',q.last.event!==s.age);
  put('prank','Plan a harmless classroom joke','Gain attention, but risk losing respect · once per year',q.last.event!==s.age);
  if(s.age>=12&&s.age<=17&&!q.election&&!q.elections.some(x=>x.age===s.age))put('election','Run for student council','Campaign now; election next school year');
  if(q.election&&q.last.campaign!==s.age){put('campaign:listen','Listen to student priorities','More support and respect');put('campaign:show','Host a creative campaign event','More visibility, uncertain support');}
 }else if(s.age>=19){
  for(const p of e.classmates||[])put('reunion:'+p.id,'Reconnect with '+p.name,'Revisit your school history · once per peer per year',q.last[p.id]!==s.age);
 }
 return out;
}
function record(q,s,ctx,text){q.history=[...q.history,{age:s.age,text}].slice(-24);ctx.add(s,text,'people')}
export function schoolSocialAct(s,e,id,ctx){
 if(!schoolSocialCommands({...s,actions:s.actions+1},e).some(c=>c.id===id&&c.enabled))throw Error('School social action unavailable.');
 const q=ensure(e),[, , ,verb,arg]=id.split(':');const p=e.classmates?.find(x=>x.id===arg);const shift=(v,r)=>{q.visibility=cap(q.visibility+v);q.respect=cap(q.respect+r)};
 if(verb==='meet'){record(q,s,ctx,'Met the school circle: '+e.classmates.map(x=>x.name).join(', ')+'.');return}
 if(verb==='join'||verb==='leave'){q.clique=verb==='join'?arg:null;q.last.clique=s.age;shift(3,0);if(q.clique){for(const [i,peer] of e.classmates.entries())if(peerGroup(peer,i)===q.clique)peer.trust=cap(peer.trust+6);}record(q,s,ctx,q.clique?'Joined '+schoolCliques.find(c=>c.id===q.clique).name+'.':'Chose to remain independent.');}
 else if(['invite','challenge','repair','reunion'].includes(verb)){if(!p)throw Error('Classmate unavailable');q.last[p.id]=s.age;if(verb==='challenge'){p.rivalry=cap(p.rivalry+9);p.trust=cap(p.trust-2);shift(7,-2);ctx.change(s,'confidence',3);}else{p.trust=cap(p.trust+(verb==='repair'?10:7));p.rivalry=cap(p.rivalry-(verb==='repair'?14:4));if(verb!=='reunion')shift(2,3);ctx.change(s,'happiness',3);}record(q,s,ctx,(verb==='challenge'?'Friendly competition with ':verb==='repair'?'Reconciled with ':verb==='reunion'?'Revisited school memories with ':'Spent time with ')+p.name+'.');}
 else if(verb==='help'||verb==='prank'){q.last.event=s.age;if(verb==='help'){shift(5,9);ctx.change(s,'kindness',3);record(q,s,ctx,'Helped organize a school event.');}else{const amused=ctx.rng(s)<.55;shift(amused?11:4,amused?2:-8);ctx.change(s,amused?'happiness':'stress',amused?4:3);record(q,s,ctx,amused?'The harmless classroom joke made classmates laugh.':'The classroom joke did not land; a teacher asked you to stop.');}}
 else if(verb==='election'){q.election={age:s.age,dueAge:s.age+1,support:cap((q.respect+q.visibility)/2),rivalId:e.classmates.slice().sort((a,b)=>b.rivalry-a.rivalry||a.id.localeCompare(b.id))[0].id};record(q,s,ctx,'Started a student council campaign.');}
 else if(verb==='campaign'){q.last.campaign=s.age;const listening=arg==='listen';q.election.support=cap(q.election.support+(listening?12:ctx.rng(s)<.5?15:4));shift(listening?2:8,listening?5:0);record(q,s,ctx,listening?'Listened to student priorities.':'Held a creative campaign event.');}
}
export function schoolSocialYear(s,e,ctx){if(!e?.schoolSocial)return;const q=e.schoolSocial;if(q.election&&s.age>=q.election.dueAge){const a=q.election,r=e.classmates.find(p=>p.id===a.rivalId),score=cap(Math.round(a.support*.6+q.respect*.25+q.visibility*.15)),threshold=50+Math.round((r?.rivalry||0)/5),won=score>=threshold;q.elections=[...q.elections,{age:s.age,score,threshold,won,rivalId:a.rivalId}].slice(-7);q.election=null;q.visibility=cap(q.visibility+(won?8:2));q.respect=cap(q.respect+(won?5:0));ctx.change(s,'confidence',won?5:1);record(q,s,ctx,won?'Won the student council election.':'Lost the student council election; the experience still mattered.');}
 if(s.age===19&&q.graduated===null){q.graduated={age:19,visibility:q.visibility,respect:q.respect,close:e.classmates.filter(p=>p.trust>=80&&p.rivalry<=25).map(p=>p.id)};record(q,s,ctx,'School life ended. Your classmates remain available for reunions.');}
}
export function validateSchoolSocial(s){const e=s.everydayScenes,q=e?.schoolSocial;if(q===undefined)return true;const peers=e.classmates||[],ids=new Set(peers.map(p=>p.id)),meter=n=>Number.isInteger(n)&&n>=0&&n<=100,ref=id=>ids.has(id);return !!q&&q.version===1&&peers.length===4&&ids.size===4&&meter(q.visibility)&&meter(q.respect)&&(q.clique===null||schoolCliques.some(c=>c.id===q.clique))&&!!q.last&&typeof q.last==='object'&&!Array.isArray(q.last)&&Object.entries(q.last).every(([k,v])=>['clique','event','campaign'].includes(k)||ref(k)?age(v,s.age):false)&&Array.isArray(q.history)&&q.history.length<=24&&q.history.every(x=>age(x.age,s.age)&&typeof x.text==='string'&&x.text.length<=200)&&Array.isArray(q.elections)&&q.elections.length<=7&&q.elections.every(x=>age(x.age,Math.min(18,s.age))&&x.age>=13&&meter(x.score)&&meter(x.threshold)&&typeof x.won==='boolean'&&x.won===(x.score>=x.threshold)&&ref(x.rivalId))&&(q.election===null||age(q.election.age,17)&&q.election.age>=12&&q.election.age<=s.age&&q.election.dueAge===q.election.age+1&&q.election.dueAge>s.age&&meter(q.election.support)&&ref(q.election.rivalId))&&(q.graduated===null||q.graduated.age===19&&s.age>=19&&meter(q.graduated.visibility)&&meter(q.graduated.respect)&&Array.isArray(q.graduated.close)&&q.graduated.close.length<=4&&q.graduated.close.every(ref));}

// Observe actual completed school activities. No additional actions or rewards.
export function schoolSocialObserve(s,e,type,result,ctx){const q=e.schoolSocial;if(!q||!schoolAge(s)||!result||e.active||result.outcome==='interrupted')return;let v=0,r=0;if(type==='school'){[v,r]=({breakthrough:[8,7],progress:[5,4],complicated:[2,1],setback:[1,-2]})[result.outcome]||[0,0];}else if(type==='exam'){[v,r]=[[0,0],[1,1],[3,3],[5,5]][result.score]||[0,0];}else if(type==='outing'){[v,r]=({'rare-memory':[6,4],standout:[5,2],'closer-bond':[2,4],memorable:[3,1],mixed:[1,0]})[result.outcome]||[0,0];}else return;q.visibility=cap(q.visibility+v);q.respect=cap(q.respect+r);if(v||r)record(q,s,ctx,'School reputation changed after '+(type==='exam'?'an academic challenge':type==='outing'?'a shared outing':'a classroom project')+'.');}
