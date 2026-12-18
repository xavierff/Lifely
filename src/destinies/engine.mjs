import {packs,packById,eventById,validateCatalog,legacies} from './catalog.mjs';
import {originProfile,validOrigin,originStats} from './origin-profiles.mjs';
import {originEvent,originEntry} from './origin-stories.mjs';
import {makeSociety,validSociety,tickSociety,arcOffers,resolveArc,projectView,startProject,projectAnswer,awardLabels,worldCounts} from './living-world.mjs';
import {makeFamily,validFamily,tickFamily,familyOptions,familyAction,familySummary,heirs} from './family.mjs';
import {finaleFor,finaleCount} from './endings.mjs';
import {descendantScenes,validDescendantProgress,descendantOffers} from './descendant-stories.mjs';
import {makeBoard,validBoard,boardModel,adjustBoard,scoreBoard,validBoardReceipt} from './specialist-boards.mjs';
import {challengeOptions} from './specialist-challenges.mjs';
import {turningOffers,resolveTurning,validTurningRecords,turningEpilogues} from './turning-points.mjs';
import {validChallengeBests,rememberChallenge} from './discoveries.mjs';
import {annualEvent,isAnnualId,validAnnualState,openAnnual,annualChoiceAvailable,recordAnnual} from './annual-stories.mjs';
export const SLOT_KEYS=Array.from({length:8},(_,i)=>'lifely.destinies.v1.slot.'+(i+1));
const keys=['mastery','energy','health','wealth','reputation','world','bond'];
const clone=x=>JSON.parse(JSON.stringify(x));
const clamp=n=>Math.max(0,Math.min(100,n));
const integer=(x,min,max)=>Number.isInteger(x)&&x>=min&&x<=max;
const string=x=>typeof x==='string'&&x.length>0&&x.length<=400;
const deltaValid=d=>d&&typeof d==='object'&&!Array.isArray(d)&&Object.entries(d).every(([k,v])=>keys.includes(k)&&integer(v,-100,100));
function validPerson(v,day,p){return v&&string(v.name)&&integer(v.generation,2,8)&&integer(v.startAge,18,87)&&integer(v.startDay,0,day)&&string(v.job)&&Array.isArray(v.ancestors)&&v.ancestors.length===v.generation-1&&v.ancestors.every(a=>string(a.name)&&integer(a.age,18,100)&&string(a.legacy)&&integer(a.resources,0,100));}
function coreValid(s,p,origin){
 return s&&integer(s.day,0,300000)&&validTurningRecords(s,p.id)&&validChallengeBests(s,p.id)&&validAnnualState(s,p.id,stateAge(s,p))&&typeof s.alive==='boolean'&&typeof s.retired==='boolean'&&
 (s.workbench==null||s.alive&&!s.person&&!s.event&&!s.society?.project&&!!s.society&&validBoard(s.workbench,p.id))&&(s.boardReceipt==null||validBoardReceipt(s.boardReceipt,s.day,p.id))&&(s.descendantProgress===undefined||validDescendantProgress(s.descendantProgress,s.person,s.day))&&(s.family===undefined||validFamily(s.family,p.id,s.day)&&((s.family.generation??1)===(s.person?.generation??1)||!!s.person&&s.family.generation===undefined))&&(s.person===undefined||validPerson(s.person,s.day,p))&&(s.society===undefined||validSociety(s.society,p.id,s.day))&&(s.event===null||isAnnualId(s.event)||!!eventById(p,s.event)||!s.person&&!!originEvent(p.id,origin,s.event))&&s.stats&&keys.every(k=>integer(s.stats[k],0,100))&&
 Array.isArray(s.flags)&&s.flags.length<=80&&s.flags.every(string)&&
 Array.isArray(s.npcs)&&s.npcs.length===p.npc.length&&p.npc.every(n=>s.npcs.filter(x=>x.id===n.id&&integer(x.trust,0,100)&&integer(x.age,0,130)&&typeof x.alive==='boolean'&&['working','retired','deceased'].includes(x.status)).length===1)&&
 Array.isArray(s.history)&&s.history.length<=120&&s.history.every(h=>integer(h.day,0,s.day)&&string(h.text)&&string(h.kind))&&
 Array.isArray(s.pending)&&s.pending.length<=20&&s.pending.every(x=>integer(x.day,s.day+1,300000)&&deltaValid(x.delta)&&string(x.text))&&
 (s.ending===null||['community','scholar','prosperity','family','quiet'].includes(s.ending))&&
 (s.alive?s.ending===null:s.ending!==null&&s.event===null);
}
export function validLife(g){try{const p=packById(g?.pack);return !!p&&g.version===1&&g.mode==='alternate-destinies'&&validOrigin(g.pack,g.origin)&&string(g.id)&&string(g.name)&&(g.parent===null||string(g.parent))&&coreValid(g.state,p,g.origin)&&Array.isArray(g.checkpoints)&&g.checkpoints.length<=15&&g.checkpoints.filter(c=>isAnnualId(c.state?.event)).length<=3&&g.checkpoints.filter(c=>!isAnnualId(c.state?.event)).length<=12&&g.checkpoints.every(c=>string(c.label)&&coreValid(c.state,p,g.origin)&&c.state.day<=g.state.day);}catch{return false}}
function rememberCheckpoint(n,label,state){
 const rows=[...n.checkpoints,{label,state:clone(state)}],annual=rows.filter(c=>isAnnualId(c.state.event)),other=rows.filter(c=>!isAnnualId(c.state.event));
 const keep=new Set([...annual.slice(-3),...other.slice(-12)]);
 n.checkpoints=rows.filter(c=>keep.has(c));
}
function log(s,kind,text){s.history=[...s.history,{day:s.day,kind,text}].slice(-120)}
function change(s,delta){for(const [k,v] of Object.entries(delta||{}))s.stats[k]=clamp(s.stats[k]+v)}
function stateAge(s,p){return s.person?s.person.startAge+Math.floor((s.day-s.person.startDay)/365):p.age+Math.floor(s.day/365)}
export function ageOf(g){return stateAge(g.state,packById(g.pack))}
export function personName(g){return g.state.person?.name||packById(g.pack).name}
const descendantLegacies={community:['Community Benefactor','A lifetime of ordinary work strengthened the world inherited from an earlier generation.'],scholar:['Master of a New Craft','Professional skill, developed independently of an ancestor’s extraordinary abilities, defines this life.'],prosperity:['Independent Provider','A new generation built resources through its own career and decisions.'],family:['Keeper of Family History','Close personal bonds and inherited memories define this life.'],quiet:['A Life of Their Own','This descendant followed a private path beyond the ancestor’s fame.']};
const legacyText=(s,p)=>s.person?descendantLegacies[s.ending]:legacies[p.id][s.ending];
export const legacyFor=g=>g.state.ending?legacyText(g.state,packById(g.pack)):null;
export function endingView(g){if(!validLife(g)||g.state.alive)return null;const s=g.state;const [title,...beats]=finaleFor(g.pack,s.ending,!!s.person);return {title,beats,turningPoints:turningEpilogues(s,g.pack),legacy:legacyFor(g)[0],age:ageOf(g),name:personName(g),generation:s.person?.generation??1,children:s.family?.children.length??0,stats:keys.map(key=>({key,value:s.stats[key]})),decisions:s.history.filter(h=>h.kind==='decision').slice(-5),ancestors:s.person?.ancestors||[]}}
export {finaleCount};
export function endingFor(s){if(s.stats.world>=76)return 'community';if(s.stats.mastery>=85)return 'scholar';if(s.stats.wealth>=85)return 'prosperity';if(s.stats.bond>=80)return 'family';return 'quiet'}
function advance(s,p,days){
 const before=Math.floor(s.day/365);s.day+=days;const years=Math.floor(s.day/365)-before;
 for(const n of s.npcs){if(!n.alive)continue;n.age+=years;if(n.age>=88){n.alive=false;n.status='deceased';log(s,'world',n.name+' passed away.')}else if(n.age>=65&&n.status!=='retired'){n.status='retired';log(s,'world',n.name+' retired independently.');}else if(years){n.trust=clamp(n.trust+(n.trust>=60?years:-years));}}
 const due=s.pending.filter(d=>d.day<=s.day);s.pending=s.pending.filter(d=>d.day>s.day);for(const d of due){change(s,d.delta);log(s,'consequence',d.text)}
 if(s.society)tickSociety(s.society,p.id,s.day,s.stats,t=>log(s,'world',t));
 if(s.family)tickFamily(s.family,p.id,s.day,t=>log(s,'family',t));
 if(years){change(s,{energy:Math.min(10,years*2),health:stateAge(s,p)>=65?-years*3:0,wealth:s.retired?-years:years*2});}
 if(stateAge(s,p)>=90||s.stats.health===0){s.alive=false;s.event=null;s.pending=[];if(s.society)s.society.project=null;s.workbench=null;s.ending=endingFor(s);log(s,'legacy',legacyText(s,p).join(' — '))}
}
export const alternateStarts={
 tide:{label:'One year later: The second warning',event:'gate',history:'A year of private pressure observations has brought you to the second flood warning. The fate of your discovery is still undecided.',delta:{mastery:12,energy:-5}},
 crown:{label:'One year later: The winter accounts',event:'budget',history:'A year of provisional administration has left the constitutional questions open. The winter budget is your first defining decision.',delta:{mastery:9,wealth:-10}},
 echo:{label:'One year later: The disputed record',event:'record',history:'A year of routine archival work has exposed a disputed record. You have not yet decided how to handle the public inquiry.',delta:{mastery:9,reputation:5}}
};
export function createLife(pack,id,name,start='origin'){const p=packById(pack);if(!p||!string(id)||!validateCatalog())throw Error('Invalid character pack');const g={version:1,mode:'alternate-destinies',pack,origin:start,id,name:String(name||p.name+' timeline').trim().slice(0,48)||p.name,parent:null,state:{day:0,alive:true,retired:false,event:p.start,stats:clone(p.initial),flags:[],npcs:p.npc.map(n=>({...n,alive:true,status:n.age>=65?'retired':'working'})),history:[],pending:[],ending:null,society:makeSociety(p.id),family:makeFamily(p.id)},checkpoints:[]};log(g.state,'origin',p.biography);if(start==='later'){const a=alternateStarts[pack];g.state.day=365;g.state.event=a.event;g.state.society=makeSociety(pack,365);g.state.family=makeFamily(pack,365);for(const n of g.state.npcs)n.age++;change(g.state,a.delta);log(g.state,'origin',a.history)}else if(start!=='origin'){const profile=originProfile(pack,start);if(!profile)throw Error('Unknown starting chapter');g.state.stats=originStats(pack,p.initial,start);for(const n of g.state.npcs)n.trust=clamp(n.trust+(profile.trust[n.id]||0));log(g.state,'origin',profile.history);}if(!validLife(g))throw Error('Invalid initial state');return g}
function working(g){if(!validLife(g)||!g.state.alive)throw Error('Life is not playable');const n=clone(g);if(!n.state.society)n.state.society=makeSociety(n.pack,n.state.day);if(!n.state.family||n.state.person&&(n.state.family.generation??1)!==n.state.person.generation)n.state.family=makeFamily(n.pack,n.state.day,n.state.person?.generation??1,ageOf(n));return n}
export function currentEvent(g){return annualEvent(g.state,g.pack)||eventById(packById(g.pack),g.state.event)||(!g.state.person?originEvent(g.pack,g.origin,g.state.event):undefined)}
export function choiceAvailable(g,c){return !!c&&(isAnnualId(g.state.event)?annualChoiceAvailable(g.state,c):(!c.requires?.flag||g.state.flags.includes(c.requires.flag)))}
export function choose(g,id){
 const n=working(g),s=n.state,p=packById(n.pack),e=currentEvent(n),c=e?.choices.find(x=>x.id===id);if(!choiceAvailable(n,c))throw Error('Choice unavailable');
 rememberCheckpoint(n,e.title,s);
 if(e.annual){const before={...s.stats};change(s,c.delta);const effects=keys.filter(k=>s.stats[k]!==before[k]).map(k=>(k==='wealth'?'Resources':k==='world'?'World stability':k[0].toUpperCase()+k.slice(1))+' '+(s.stats[k]>before[k]?'+':'')+(s.stats[k]-before[k]));recordAnnual(s,e,c);s.event=null;log(s,'decision',e.title+' — '+c.outcome+(effects.length?' ('+effects.join(' · ')+')':''));if(!validLife(n))throw Error('Invalid annual decision');return n;}
 change(s,c.delta);if(c.flag&&!s.flags.includes(c.flag))s.flags.push(c.flag);
 const npc=s.npcs.find(x=>x.id===c.npc&&x.alive);if(npc)npc.trust=clamp(npc.trust+(c.trust||0));
 log(s,'decision',e.title+' — '+c.label);s.event=s.person?c.next:originEntry(p.id,n.origin,e.id,c.next);
 if(c.due)s.pending.push({...clone(c.due),day:s.day+c.due.days});
 advance(s,p,e.days);if(!validLife(n))throw Error('Invalid consequence');return n;
}
const originLabel=g=>g.state.person?'Descendant':originProfile(g.pack,g.origin)?.title||(g.origin==='later'?'One year later':g.origin==='origin'?'Original opening':'Earlier save · unspecified opening');
export function compareTimelines(a,b){if(!validLife(a)||!validLife(b)||a.pack!==b.pack||personName(a)!==personName(b)||(a.state.person?.generation??1)!==(b.state.person?.generation??1)||a.id===b.id)throw Error('Select two separate timelines of the same character');return {nameA:a.name,nameB:b.name,originA:originLabel(a),originB:originLabel(b),turnsA:turningEpilogues(a.state,a.pack),turnsB:turningEpilogues(b.state,b.pack),ageA:ageOf(a),ageB:ageOf(b),decisionsA:a.state.history.filter(h=>h.kind==='decision').length,decisionsB:b.state.history.filter(h=>h.kind==='decision').length,stats:keys.map(key=>({key,a:a.state.stats[key],b:b.state.stats[key]})),uniqueA:a.state.flags.filter(x=>!b.state.flags.includes(x)),uniqueB:b.state.flags.filter(x=>!a.state.flags.includes(x)),legacyA:legacyFor(a)?.[0]||'Undiscovered',legacyB:legacyFor(b)?.[0]||'Undiscovered'}}
function ownFamily(g){const s=g.state,gen=s.person?.generation??1;return s.family&&(s.family.generation??1)===gen?s.family:makeFamily(g.pack,s.day,gen,ageOf(g))}
export function familyView(g){const f=ownFamily(g),gen=g.state.person?.generation??1;return {...familySummary(f),generation:gen,actions:g.state.alive&&!g.state.event&&!g.state.society?.project&&!g.state.workbench?familyOptions(f,ageOf(g),g.state.day,g.state.stats):[],canInherit:!g.state.alive&&gen<8&&!!heirs(f).length,canHandover:g.state.alive&&!g.state.event&&!g.state.society?.project&&!g.state.workbench&&g.state.retired&&ageOf(g)>=65&&gen<8&&!!heirs(f).length};}
export function playFamily(g,id){const n=working(g),s=n.state;if(s.event||s.society.project||s.workbench)throw Error('Family action unavailable');const r=familyAction(s.family,n.pack,ageOf(n),s.day,s.stats,id);change(s,r.delta);log(s,'family',r.text);advance(s,packById(n.pack),r.days);if(!validLife(n))throw Error('Invalid family result');return n}
function successor(g,heirId,id,early=false){if(!validLife(g)||!string(id)||id===g.id||!(early?familyView(g).canHandover:familyView(g).canInherit))throw Error('Succession unavailable');const n=clone(g),s=n.state,f=ownFamily(g),h=heirs(f).find(x=>x.id===heirId);if(!h)throw Error('Adult living heir required');const previous=personName(g),gen=(s.person?.generation??1)+1,resources=Math.floor(s.stats.wealth*(early?.25:f.will===h.id?.65:.35));const ancestors=[...(s.person?.ancestors||[]),{name:previous,age:ageOf(g),legacy:early?'Retired · living handover':legacyFor(g)?.[0]||'Private life',resources}];n.id=id;n.parent=g.id;n.name=(h.name+' · Generation '+gen).slice(0,48);n.checkpoints=[];s.person={name:h.name,generation:gen,startAge:h.age,startDay:s.day,job:h.job,ancestors};s.alive=true;s.retired=h.age>=65;s.event=null;s.ending=null;s.pending=[];s.flags=[];s.descendantProgress=[];delete s.annualMemory;s.turningRecords=[];s.challengeBests={};s.workbench=null;s.boardReceipt=null;s.stats={mastery:Math.floor(h.education/2),energy:80,health:85,wealth:resources,reputation:15,world:s.stats.world,bond:h.trust};s.family=makeFamily(n.pack,s.day,gen,h.age);s.society=s.society||makeSociety(n.pack,s.day);s.society.project=null;s.society.progress=Object.fromEntries(Object.entries(s.society.progress).filter(([,p])=>p.stage===2));s.society.awards=[];s.society.lastProjectDay=s.day;s.history=[];log(s,'origin',h.name+' continues the family legacy of '+previous+' as '+h.job+'.');if(!validLife(n))throw Error('Invalid succession');return n}
export function continueAsHeir(g,heirId,id){return successor(g,heirId,id)}
export function handoverAsHeir(g,heirId,id){return successor(g,heirId,id,true)}

export function descendantView(g){const s=g.state;return {offers:s.alive&&!s.event&&!s.society?.project&&!s.workbench?descendantOffers(s.person,s.day,s.descendantProgress||[]):[],completed:s.descendantProgress||[]}}
export function playDescendantStory(g,id,choice){const n=working(g),s=n.state,scene=descendantView(n).offers.find(x=>x.id===id),c=scene?.choices.find(x=>x.id===choice);if(!c)throw Error('Descendant choice unavailable');s.descendantProgress=[...(s.descendantProgress||[]),{id,choice,day:s.day}];change(s,c.delta);log(s,'decision',scene.title+' — '+c.label);advance(s,packById(n.pack),30);if(!validLife(n))throw Error('Invalid descendant decision');return n}
export function societyView(g){const w=g.state.society||makeSociety(g.pack,g.state.day);return {people:w.people,links:w.links,offers:g.state.alive&&!g.state.person&&!g.state.event&&!w.project&&!g.state.workbench?arcOffers(w,g.pack,g.state.day):[],project:projectView(w,g.pack),achievements:w.awards.map(id=>({id,label:awardLabels[id]})),projectReady:g.state.alive&&!g.state.person&&!g.state.event&&!w.project&&!g.state.workbench&&g.state.day-w.lastProjectDay>=365&&g.state.stats.energy>=15&&(g.pack!=='crown'||g.state.stats.wealth>=8)}}
export function playArc(g,arcId,choiceId){const n=working(g),s=n.state;if(s.person||s.event||s.society.project||s.workbench)throw Error('Finish the active chapter first');const r=resolveArc(s.society,n.pack,s.day,arcId,choiceId);change(s,r.delta);if(r.flag&&!s.flags.includes(r.flag))s.flags.push(r.flag);log(s,'decision',r.text);advance(s,packById(n.pack),r.days);if(!validLife(n))throw Error('Invalid world story');return n}
export function beginProject(g){if(!validLife(g)||!societyView(g).projectReady)throw Error('Project unavailable');const n=working(g),s=n.state;startProject(s.society,s.day);change(s,{energy:-15,...(n.pack==='crown'?{wealth:-8}:{})});log(s,'activity','Started '+packById(n.pack).specialist+' project.');return n}
export function answerProject(g,id){const n=working(g),s=n.state;const result=projectAnswer(s.society,n.pack,s.day,id);if(result){change(s,result.delta);log(s,'activity','Specialist project completed: '+result.score+'/9.');advance(s,packById(n.pack),30)}if(!validLife(n))throw Error('Invalid project');return n}
export function abandonProject(g){const n=working(g),s=n.state;if(!s.society.project)throw Error('No project');s.society.project=null;s.society.lastProjectDay=s.day;log(s,'activity','Specialist project abandoned; resources already spent.');return n}
export function workbenchView(g){return {active:g.state.workbench?boardModel(g.state.workbench,g.pack):null,receipt:g.state.boardReceipt||null,ready:societyView(g).projectReady,challenges:challengeOptions(g.pack)}}
export function beginWorkbench(g,challenge){if(!validLife(g)||!workbenchView(g).ready)throw Error('Specialist board unavailable');const n=working(g),s=n.state;s.workbench=makeBoard(n.pack,challenge);s.boardReceipt=null;change(s,{energy:-15,...(n.pack==='crown'?{wealth:-8}:{})});log(s,'activity','Opened specialist board.');return n}
export function editWorkbench(g,index,delta){const n=working(g),s=n.state;if(!s.workbench)throw Error('No active board');s.workbench=adjustBoard(s.workbench,n.pack,index,delta);if(!validLife(n))throw Error('Invalid board');return n}
export function submitWorkbench(g){const n=working(g),s=n.state;if(!s.workbench)throw Error('No active board');const r=scoreBoard(s.workbench,n.pack);s.workbench=null;s.society.lastProjectDay=s.day;s.boardReceipt={score:r.score,grade:r.grade,day:s.day,...(r.challenge?{challenge:r.challenge,feedback:r.feedback}:{})};rememberChallenge(s,n.pack,r);if(r.score>=7&&!s.society.awards.includes('first-project'))s.society.awards.push('first-project');change(s,r.delta);log(s,'activity','Specialist board: '+r.grade+' ('+r.score+'/9).');advance(s,packById(n.pack),30);if(!validLife(n))throw Error('Invalid board result');return n}
export function cancelWorkbench(g){const n=working(g),s=n.state;if(!s.workbench)throw Error('No active board');s.workbench=null;s.society.lastProjectDay=s.day;log(s,'activity','Board abandoned; entry resources spent.');return n}
export function turningPointView(g){return validLife(g)?turningOffers(g.state,g.pack):[];}
export function playTurningPoint(g,id,choiceId){const n=working(g),s=n.state,r=resolveTurning(s,n.pack,id,choiceId);rememberCheckpoint(n,r.title,g.state);change(s,r.delta);log(s,'decision',r.title+' — '+r.label);advance(s,packById(n.pack),r.days);if(!validLife(n))throw Error('Invalid turning point result');return n;}
export function actions(g){
 if(!validLife(g)||!g.state.alive||g.state.event!==null||g.state.society?.project||g.state.workbench)return [];
 const {stats,retired}=g.state,p=packById(g.pack);return [
 {id:'train',label:g.state.person?'Develop professional skills':'Train '+p.ability,detail:'30 days · energy −12, mastery +5',disabled:stats.energy<12},
 ...(!g.state.person?[{id:'specialist',label:p.specialist,detail:p.id==='tide'?'Mastery 45 · energy 20':p.id==='crown'?'Treasury 12 · energy 10':'Mastery 50 · energy 15',disabled:p.id==='tide'?stats.mastery<45||stats.energy<20:p.id==='crown'?stats.wealth<12||stats.energy<10:stats.mastery<50||stats.energy<15}]:[]),
 ...g.state.npcs.filter(n=>n.alive&&!g.state.person).map(n=>({id:'visit:'+n.id,label:'Spend time with '+n.name,detail:'30 days · relationship and wellbeing'})),
 
 {id:'rest',label:'Rest and recover',detail:'30 days · recover energy and health'},
 ...(!retired?[{id:'career',label:g.state.person?'Work as '+g.state.person.job:'Work on your career',detail:'90 days · earn resources and experience'}]:[]),
 ...(!retired&&ageOf(g)>=60?[{id:'retire',label:'Retire',detail:'30 days · stop career work'}]:[]),
 {id:'year',label:'Advance one year',detail:'Advance the world and face a new story decision'}
 ]}
export function act(g,id){const available=actions(g).find(a=>a.id===id&&!a.disabled);if(!available)throw Error('Action unavailable');const n=working(g),s=n.state,p=packById(n.pack);let days=30;
 if(id==='train')change(s,{energy:-12,mastery:5});
 else if(id==='specialist'){if(p.id==='tide')change(s,{energy:-20,world:11,reputation:5});else if(p.id==='crown')change(s,{wealth:-12,energy:-10,world:13,reputation:4});else change(s,{energy:-15,mastery:4,world:8,reputation:6});}
 else if(id.startsWith('visit:')){const npc=s.npcs.find(x=>x.id===id.slice(6));npc.trust=clamp(npc.trust+8);change(s,{bond:5,health:2});}
 
 else if(id==='rest')change(s,{energy:25,health:5});
 else if(id==='career'){days=90;change(s,{wealth:8,mastery:3,energy:-7});}
 else if(id==='retire'){s.retired=true;change(s,{energy:12,bond:5});}
 else if(id==='year')days=365;
 log(s,'activity',available.label);advance(s,p,days);if(id==='year'&&s.alive)openAnnual(s,p.id,stateAge(s,p));if(!validLife(n))throw Error('Invalid action result');return n;
}
export function fork(g,index,id,name){if(!validLife(g)||!integer(index,0,g.checkpoints.length-1)||!string(id)||id===g.id)throw Error('Invalid checkpoint');const n=clone(g);n.parent=g.id;n.id=id;n.name=String(name||g.name+' fork').slice(0,48);n.state=clone(g.checkpoints[index].state);n.checkpoints=n.checkpoints.slice(0,index);log(n.state,'timeline','Forked from '+g.name+'.');if(!validLife(n))throw Error('Invalid fork');return n}
export {worldCounts};
export function catalogCounts(){return {characters:packs.length,events:packs.reduce((a,p)=>a+p.events.length,0),choices:packs.reduce((a,p)=>a+p.events.reduce((b,e)=>b+e.choices.length,0),0),endingTypes:5,characterLegacies:Object.values(legacies).reduce((n,x)=>n+Object.keys(x).length,0)}}

