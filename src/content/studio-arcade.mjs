// Fictional creative practice, independent of real production budgets, contracts and royalties.
const game=(id,name,age,goal,paths,professions)=>({id,name,age,stat:'creativity',kind:'studio',group:'entertainment',goal,paths,professions});
export const studioGames=[
 game('studio-screen','Screen test',12,'Work through casting, rehearsal, filming, editing and a preview. Match each director brief.',['Film actor','Film director'],['actor']),
 game('studio-music','Live show lab',10,'Build a set, rehearse, coordinate sound and finish a fictional live show.',['Recording musician'],['musician']),
 game('studio-creator','Creator studio',13,'Plan, shoot, edit and release a short original fictional video.',['Content creator','Influencer'],['influencer'])
];
// [label, craft, reach, teamwork, cost]. Different priorities reward different tradeoffs.
const stages={
 'studio-screen':[
 ['Casting','The director needs a believable lead.',[['Character reading',8,2,3,8],['Star presence',3,9,1,10],['Ensemble audition',4,3,8,5]]],
 ['Rehearsal','Prepare a difficult scene with the cast.',[['Private rehearsal',9,1,2,7],['Public rehearsal clip',2,8,2,6],['Partner rehearsal',5,2,9,6]]],
 ['Filming','Decide which setup to capture.',[['Careful close-up',9,2,3,10],['Dynamic tracking shot',5,9,1,11],['Ensemble master',5,3,8,5]]],
 ['Editing','Choose how to assemble the sequence.',[['Continuity pass',9,2,3,8],['Fast trailer cut',3,9,1,7],['Cast feedback cut',4,4,8,6]]],
 ['Preview','Introduce the finished short to its audience.',[['Critic screening',8,3,2,7],['Public premiere',3,10,2,10],['Crew Q&A',4,4,9,4]]]],
 'studio-music':[
 ['Set list','Choose the opening arrangement.',[['Original arrangement',9,2,3,8],['Popular chorus',3,9,2,6],['Band medley',4,4,8,5]]],
 ['Rehearsal','Prepare the ensemble for the show.',[['Technique session',9,1,3,8],['Preview performance',3,8,1,6],['Ensemble practice',4,2,10,7]]],
 ['Soundcheck','Adjust the fictional production setup.',[['Detailed sound mix',10,2,2,10],['Visual stage effects',3,9,1,11],['Shared cue check',5,3,8,5]]],
 ['Main set','Choose a performance direction.',[['Precision performance',9,3,2,8],['Crowd favorite',3,10,3,7],['Collaborative jam',4,4,9,6]]],
 ['Encore','Close the concert.',[['Artistic finale',9,3,2,7],['Singalong finale',3,10,3,8],['Full-band bows',4,4,9,3]]]],
 'studio-creator':[
 ['Concept','Plan a clear original video.',[['Write a tight script',9,2,2,7],['Pitch a catchy hook',3,9,2,5],['Co-create a concept',4,3,9,6]]],
 ['Shoot','Choose a production setup.',[['Precise framing',9,2,2,9],['Dynamic opening shot',4,9,1,8],['Crew-led shoot',4,3,9,5]]],
 ['Edit','Make the story coherent and accessible.',[['Continuity edit',9,3,2,8],['Short highlight reel',3,10,2,7],['Collaborative review',4,3,9,4]]],
 ['Release','Choose how to introduce the video.',[['Detailed explanation',8,3,2,6],['Audience teaser',3,10,2,8],['Creator collaboration',4,4,9,6]]],
 ['Feedback','Respond to fictional audience feedback.',[['Refine the next script',9,2,3,6],['Highlight popular moments',3,9,2,5],['Host a creator Q&A',4,3,9,4]]]]
};
const hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const keys=['craft','reach','team'];
const initial=()=>({budget:60,spent:0,craft:20,reach:20,team:20});
const cap=n=>Math.min(100,n);
function stage(a,r,q){
 const [title,brief,choices]=stages[a.game][r],salt=a.seed+':'+a.game+':'+r;
 // Briefs vary with the seed; at elite level the weakest current area takes priority.
 const priority=a.level===2?keys.slice().sort((x,y)=>q[x]-q[y]||x.localeCompare(y))[0]:keys[hash(salt+':priority')%3];
 const maxCost=Math.max(3,Math.floor(q.budget/(5-r))),preferred=a.level===0?11:Math.max(6,Math.min(11,maxCost));
 const entries=choices.map(([label,craft,reach,team,cost])=>{
  const actual=Math.min(cost,q.budget),affordable=actual===cost;
  const next={budget:q.budget-actual,spent:q.spent+actual,craft:cap(q.craft+(affordable?craft:0)),reach:cap(q.reach+(affordable?reach:0)),team:cap(q.team+(affordable?team:0))};
  return {label,detail:'Cost '+cost+' · Craft +'+craft+' · Reach +'+reach+' · Team +'+team,next,merit:(affordable?({craft,reach,team}[priority])-(cost>preferred?2:0):-100),cost};
 });
 const best=entries.slice().sort((x,y)=>y.merit-x.merit||x.cost-y.cost)[0],shift=hash(salt+':order')%3;
 const ordered=entries.slice(shift).concat(entries.slice(0,shift));
 return {title,prompt:brief+' Prioritize '+priority+'. '+(a.level?'Costs above '+preferred+' lose two priority points. ':'')+' If tied, choose the cheaper option.',clues:['Priority: '+priority,'Suggested spending limit: '+preferred],visual:'studio',studio:{...q,priority},cells:ordered.map((x,i)=>({label:x.label,detail:x.detail,value:['A','B','C'][i],points:x===best?3:0,next:x.next}))};
}
export function studioLedger(a){let q=initial();for(let i=0;i<a.results.length;i++)q=stage(a,i,q).cells[a.results[i].choice].next;return q;}
export function studioBoard(a){return stage(a,a.round,studioLedger(a));}
export function studioResult(a){const q=studioLedger(a),quality=Math.round(q.craft*.5+q.team*.3+q.reach*.2);return {...q,quality,reception:quality>=55?'acclaimed':quality>=45?'well received':'learning experience'};}
export function validStudioResult(r){const g=studioGames.find(x=>x.id===r.game),q=r.studio;if(!g)return q===undefined;return !!q&&['budget','spent'].every(k=>Number.isInteger(q[k])&&q[k]>=0&&q[k]<=60)&&q.budget+q.spent===60&&keys.every(k=>Number.isInteger(q[k])&&q[k]>=20&&q[k]<=100)&&q.quality===Math.round(q.craft*.5+q.team*.3+q.reach*.2)&&q.reception===(q.quality>=55?'acclaimed':q.quality>=45?'well received':'learning experience');}
export function studioMatch(g,s){return g?.group==='entertainment'&&!s.retired&&(g.paths.includes(s.world?.entertainment?.path)||g.professions.includes(s.profession?.id));}
export function studioBenefit(g,s,won,ctx){if(!won||!studioMatch(g,s))return false;ctx.change(s,'performance',2);const e=s.world?.entertainment;if(e&&g.paths.includes(e.path)&&Number.isFinite(e.fame))e.fame=cap(e.fame+2);if(s.profession&&g.professions.includes(s.profession.id)&&Number.isFinite(s.profession.metric))s.profession.metric=cap(s.profession.metric+2);return true;}
