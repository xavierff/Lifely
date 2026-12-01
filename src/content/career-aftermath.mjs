// Persistent character responses and follow-up chapters for completed career projects.
// Fictional world systems: not political or medical instructions.
const clamp=x=>Math.max(0,Math.min(100,Math.round(x)));
const fallback={
 medical:{name:'Dr. Mina Park',role:'Care team coordinator'},
 business:{name:'Riley Chen',role:'Operations lead'},
 film:{name:'Avery Bell',role:'Production partner'},
 sports:{name:'Morgan Vale',role:'Sports rival'},
 election:{name:'Samira Noor',role:'Civic rival'}
};
export function ensureCareerSocial(s){
 const c=s.careerCampaigns??={active:null,completed:[],lastStarted:{},totals:{},news:[]};
 c.reactions??=[];c.aftermath??=[];c.contacts??={};
 return c;
}
export function careerContact(s,a){
 const ch=s.world?.characters||{};
 const group=a.type==='sports'?ch.athletes:a.type==='election'?ch.politicians:a.type==='film'?ch.agents:null;
 const match=group?.find(p=>p.id===a.stakeholderId)||group?.find(p=>a.type==='sports'?p.sport===a.theme:a.type==='film'?p.specialty===a.theme:true);
 if(match)return {id:match.id,name:match.name,role:a.type==='film'?'Talent representative':a.type==='sports'?'Sporting rival':'Civic opponent'};
 const c=ensureCareerSocial(s);const saved=c.contacts[a.type];
 if(saved)return {id:saved.id,name:saved.name,role:saved.role};
 const x=fallback[a.type];const contact={id:'career-npc-'+a.type,name:x.name,role:x.role,trust:50,history:[]};
 c.contacts[a.type]=contact;return {id:contact.id,name:contact.name,role:contact.role};
}
const lines={
 sports:{
  win:['acknowledges your tactical adjustment. The rivalry is getting sharper.','calls the match closely fought and asks for a rematch.'],
  loss:['praises the effort but is already studying your next move.','spots an opening and confidently predicts a tougher rematch.']},
 film:{
  win:['backs your creative judgment and offers to introduce another collaborator.','is impressed by the team’s patience under pressure.'],
  loss:['asks for a clearer production plan next time.','worries the crew may need more support to stay together.']},
 business:{
  win:['reports stronger customer confidence and improved team focus.','recommends reinvesting the goodwill into reliable delivery.'],
  loss:['warns that staff morale needs attention.','asks for clearer service promises before scaling further.']},
 election:{
  win:['acknowledges a fair answer and challenges you on implementation.','concedes a point, then promises a closer public debate.'],
  loss:['questions your credibility after the exchange.','raises public concerns that will not disappear after election night.']},
 medical:{
  win:['notes that the fictional team documented the handoff clearly.','welcomes the emphasis on consent and supervised coordination.'],
  loss:['requests additional oversight and a clearer documented review.','asks the team to slow down and confirm patient understanding.']}
};
export function careerReaction(s,a,{success,source='play',index=0}={}){
 const c=ensureCareerSocial(s);const contact=a.contact||careerContact(s,a);
 a.contact??=contact;
 const group=a.type==='sports'?s.world?.characters?.athletes:a.type==='election'?s.world?.characters?.politicians:a.type==='film'?s.world?.characters?.agents:null;
 const npc=group?.find(p=>p.id===contact.id)||c.contacts?.[a.type]||null;
 const effectiveSuccess=!!success;
 const delta=effectiveSuccess?3:-4;
 if(npc){
  if(typeof npc.respect==='number')npc.respect=clamp(npc.respect+(effectiveSuccess?3:1));
  if(typeof npc.rivalry==='number')npc.rivalry=clamp(npc.rivalry+(effectiveSuccess?2:4));
  if(typeof npc.trust==='number')npc.trust=clamp(npc.trust+delta);
  npc.history??=[];npc.history.push({age:s.age,kind:'career',type:a.type,source,positive:effectiveSuccess});npc.history=npc.history.slice(-18);
 }
 const options=lines[a.type][effectiveSuccess?'win':'loss'];const text=contact.name+' '+options[(a.stage+index)%options.length];
 const reaction={id:a.id+':'+source+':'+a.stage+':'+(a.reactions?.length||0),age:s.age,type:a.type,source,person:contact.name,role:contact.role,positive:effectiveSuccess,text,trustChange:delta,stage:a.stage};
 a.reactions??=[];a.reactions.push(reaction);a.reactions=a.reactions.slice(-20);
 c.reactions.push(reaction);c.reactions=c.reactions.slice(-60);
 return reaction;
}
const followups={
 sports:[
  ['Scouts remember the season','The performance is reviewed by coaches, and your rival is still watching.'],
  ['A rematch takes shape','A competitive rival returns with a revised strategy and a personal history.'],
  ['A career becomes a legacy','The season influences the next generation of competitors and coaches.']],
 film:[
  ['The film finds a second audience','An independent distributor revisits the production and asks about its collaborators.'],
  ['A creative partnership is tested','Your previous crew remembers how you treated people under pressure.'],
  ['The catalog tells its own story','The project becomes part of your lasting creative reputation.']],
 business:[
  ['The customer retention review','The launch has a reputation, and repeat customers are judging delivery.'],
  ['The team faces a new contract','Operational habits from the original launch influence negotiations.'],
  ['The brand outlasts the campaign','Decisions about reliability and fairness shape long-term demand.']],
 election:[
  ['The public asks for an update','People revisit promises made during the fictional election campaign.'],
  ['The rival returns to the conversation','Cooperation and public trust influence an important civic meeting.'],
  ['The community remembers','The long-term record matters more than the original applause.']],
 medical:[
  ['The fictional case receives follow-up','The coordinated care team checks its communication and continuity records.'],
  ['A structured quality review','Supervisors revisit the handoffs and patient feedback from the earlier case.'],
  ['The team shares what it learned','Responsible documentation becomes a training example for new colleagues.']]};
export function scheduleCareerAftermath(s,a,result){
 const c=ensureCareerSocial(s);
 const contact=a.contact||careerContact(s,a);
 const thread={id:a.id+':aftermath',type:a.type,title:a.type==='film'?'The film after the premiere':a.type==='sports'?'The season that changed things':a.type==='election'?'Promises after election night':a.type==='medical'?'The case after discharge':'The company after launch',
  startedAge:s.age,endedAge:s.age+5,nextAge:s.age+1,step:0,status:'active',result:!!result.succeeded,rating:result.rating,sourceId:a.id,contact,chapterLog:[]};
 c.aftermath.push(thread);c.aftermath=c.aftermath.slice(-24);
 return thread;
}
export function careerAftermathYear(s,ctx){
 const c=s.careerCampaigns;if(!c?.aftermath?.length)return;
 for(const t of c.aftermath){
  if(t.status!=='active'||s.age<t.nextAge)continue;
  const phase=t.step,def=followups[t.type]?.[phase];if(!def){t.status='completed';continue;}
  const strong=t.result&&t.rating>=55;
  const delta=strong?(phase===2?2:3):(phase===2?-2:-3);
  if(t.type==='sports'&&s.world?.sports){s.world.sports.form=clamp(s.world.sports.form+delta);ctx.change(s,'reputation',strong?1:-1);}
  if(t.type==='film'&&s.world?.entertainment){s.world.entertainment.fame=clamp(s.world.entertainment.fame+delta);ctx.change(s,'creativity',strong?1:0);}
  if(t.type==='business'&&s.business){s.business.demand=clamp((s.business.demand??50)+delta);s.business.quality=clamp(s.business.quality+(strong?1:0));}
  if(t.type==='election'&&s.world?.politics){s.world.politics.approval=clamp(s.world.politics.approval+delta);ctx.change(s,'reputation',strong?1:-1);}
  if(t.type==='medical'){ctx.change(s,'knowledge',strong?2:1);ctx.change(s,'reputation',strong?1:0);}
  // Named characters develop over time and keep their shared history.
  const cast=s.world?.characters||{};
  const np=[...(cast.athletes||[]),...(cast.politicians||[]),...(cast.agents||[])].find(x=>x.id===t.contact.id)||c.contacts?.[t.type];
  if(np){
   if(typeof np.respect==='number')np.respect=clamp(np.respect+(strong?2:1));
   if(typeof np.rivalry==='number')np.rivalry=clamp(np.rivalry+(strong?1:2));
   if(typeof np.trust==='number')np.trust=clamp(np.trust+(strong?2:-2));
   np.history??=[];np.history.push({age:s.age,kind:'career-aftermath',type:t.type,phase:phase+1,positive:strong});np.history=np.history.slice(-18);
  }
  const message=def[0]+': '+def[1]+' '+(strong?'Past preparation gives you a stronger foundation.':'Earlier tradeoffs still shape what happens next.');
  const chapter={age:s.age,phase:phase+1,title:def[0],message,delta};
  // Offer an optional, actionable response within this year, without blocking age progression.
  t.pending={age:s.age,phase,title:def[0],response:null};
  t.chapterLog.push(chapter);t.step++;t.nextAge=t.step===1?t.startedAge+3:t.step===2?t.startedAge+5:null;
  if(t.step===3)t.status='completed';
  c.news??=[];c.news.push({age:s.age,type:t.type,message});c.news=c.news.slice(-35);
  s.world??={};s.world.news??=[];s.world.news.push({age:s.age,text:message,domain:'career'});s.world.news=s.world.news.slice(-32);
  ctx.add(s,message,'career','My earlier career experience returned through '+t.contact.name+'. '+def[0]+': '+def[1]+' '+(strong?'The preparation I had done earlier gave me a stronger foundation.':'My earlier tradeoffs were still affecting my career.'));
 }
}
export function careerSocialHistory(s){
 const c=s.careerCampaigns||{};
 return {reactions:(c.reactions||[]).slice(-12).reverse(),aftermath:(c.aftermath||[]).slice(-16).reverse().map(x=>({...x,chapterLog:x.chapterLog.slice()}))};
}

const replies={
 sports:[['Prepare for the rematch','Improve athletic form and show respect'],['Prioritize recovery','Reduce stress and let the rivalry settle']],
 film:[['Reconnect with the crew','Strengthen creative partnerships'],['Pursue other inspirations','Reduce stress, maintain creative independence']],
 business:[['Listen to returning customers','Invest attention in reliable relationships'],['Focus on core operations','Protect wellbeing and preserve the cash position']],
 election:[['Publish a transparent public update','Invite accountable civic scrutiny'],['Step aside from the discussion','Avoid the spotlight this year']],
 medical:[['Support the documented team review','Contribute to careful shared learning'],['Entrust the follow-up to the care team','Preserve capacity while the team continues its process']]
};
export function careerAftermathCommands(s){
 if(!s.alive||s.pending!==null||s.mini||s.world?.network?.conversation||s.careerCampaigns?.active)return [];
 const c=s.careerCampaigns;if(!c?.aftermath?.length)return [];
 return c.aftermath.flatMap(t=>{
  if(!t.pending||t.pending.response!==null||t.pending.age!==s.age)return [];
  return replies[t.type].map(([label,detail],index)=>({id:'careerfollow:'+t.id+':'+index,label:t.contact.name+' · '+label,detail:t.title+' · '+detail,enabled:s.actions>0}));
 });
}
export function careerAftermathRespond(s,id,ctx){
 if(!id.startsWith('careerfollow:'))throw Error('Invalid follow-up action.');
 const tail=id.slice('careerfollow:'.length);const pos=tail.lastIndexOf(':');
 const threadId=tail.slice(0,pos),choice=Number(tail.slice(pos+1));
 const c=s.careerCampaigns;const t=c?.aftermath?.find(x=>x.id===threadId);
 if(!t?.pending||t.pending.response!==null||t.pending.age!==s.age||![0,1].includes(choice)||!Number.isInteger(choice))throw Error('This career follow-up is no longer available.');
 const positive=choice===0;const p=t.pending;p.response=choice;
 const current=t.chapterLog?.find(x=>x.age===s.age&&x.phase===p.phase+1);
 if(current)current.response=replies[t.type][choice][0];
 const cast=s.world?.characters||{};
 const np=[...(cast.athletes||[]),...(cast.politicians||[]),...(cast.agents||[])].find(x=>x.id===t.contact.id)||c.contacts?.[t.type];
 if(np){
  if(typeof np.trust==='number')np.trust=clamp(np.trust+(positive?3:-1));
  if(typeof np.respect==='number')np.respect=clamp(np.respect+(positive?2:0));
 }
 if(positive){
  if(t.type==='sports'&&s.world?.sports)s.world.sports.form=clamp(s.world.sports.form+3);
  if(t.type==='film'&&s.world?.entertainment)s.world.entertainment.fame=clamp(s.world.entertainment.fame+2);
  if(t.type==='business'&&s.business)s.business.demand=clamp((s.business.demand??50)+3);
  if(t.type==='election'&&s.world?.politics)s.world.politics.approval=clamp(s.world.politics.approval+2);
  if(t.type==='medical')ctx.change(s,'knowledge',2);
  ctx.change(s,'stress',2);
 }else ctx.change(s,'stress',-3);
 const message='Career follow-up with '+t.contact.name+': '+replies[t.type][choice][0]+'.';
 c.reactions??=[];c.reactions.push({id:id+':'+s.age,age:s.age,type:t.type,source:'follow-up',person:t.contact.name,role:t.contact.role,positive,text:message,trustChange:positive?3:-1,stage:p.phase});c.reactions=c.reactions.slice(-60);
 ctx.add(s,message,'career','I followed up with '+t.contact.name+', my '+t.contact.role+', about an earlier career experience. My choice: '+replies[t.type][choice][0]+'.');return t;
}
