// One searchable index over the authoritative engine command list.
// No action is generated, enabled or executed by this presentation helper.
export const actionCategories=['All','Life','People','Work','World','Money','Justice'];
const groups={
 People:['familylife','socialinvite','date','marry','breakup','child','friend','visit','gift','support','askhelp','reconcile','dialogue','family','household','transition','romance','estate','npcgoal','cross','clash','influence'],
 Work:['interview','office','university','parttime','careerchapter','specialist','economy','job','study','education','profession','pro','company','business','mini','campaign','careerfollow','workplace','celebrity','sportdeal','spotlight','side','retire','returnwork','quit','skill'],
 World:['production','matchleague','neighborhood','international','city','world','character','circle','intergroup','publicplay','afterlife','mandate','pulse','autonomy'],
 Money:['connected','globalmarket','propertymarket','corporate','lifestyle','buy','sell','invest','withdraw','bank','marketbuy','marketsell','renttenant','rentrepair','rentraise','rentlower','budget','debt','repay','save','unsave','luxury','empire'],
 Justice:['justice','justicejourney'],
 Life:['opportunity','replay','drama','arcade','identity','rest','exercise','learn','create','volunteer','pet','petcare','club','hobby','scene','fate','episode','ambition','ripple','clinic']
};
// Branch decisions require their original story, not a context-free shortcut.
export const requiresSceneContext=id=>id.startsWith('romance:moment:')||id.startsWith('university:story:')||id.startsWith('office:review:')||id.includes(':school-social:dilemma:')||id.includes(':school-social:memory:');
export function categoryForAction(id){
 if(id.startsWith('lifestyle:experience:'))return 'Life';
 if(id.startsWith('scene:start:court'))return 'Justice';
 if(id.startsWith('scene:start:exam')||id.startsWith('scene:start:school-social:')||id.startsWith('scene:start:teacher:'))return 'Work';
 if(/^scene:start:outing:(market-date|game-night|picnic|weekend|craft-evening|senior-club):/.test(id))return 'People';
 if(id.startsWith('scene:start:bond')||id.startsWith('scene:start:outing:first-date')||id.startsWith('scene:start:outing:reunion'))return 'People';
 if(id.startsWith('company:lab-'))return 'Money';
 if(id.startsWith('world:ent:')||id.startsWith('world:sport:')||id.startsWith('character:agent:')||id.startsWith('character:sport:'))return 'Work';
 const key=id.split(':')[0];
 return Object.keys(groups).find(g=>groups[g].includes(key))||'Life';
}
// Search everyday language as well as the engine's labels; aliases never create actions.
export function searchAliases(id){
 const rules=[
 ['scene:start:school-social:','school popularity classmates clique student election reunion teen crush dating first love friendship'],
 ['scene:start:teacher:','school teacher mentor tutoring academic feedback relationship'],
 ['scene:start:outing:','fun outing activity adventure experience funny memory'],
 ['lifestyle:experience:','personal activity leisure experience hobby culture fun'],
 ['international:trip:','vacation holiday travel destination tourism'],
 ['international:itinerary:','trip travel itinerary sightseeing visit tourism'],
 ['company:lab-','business entrepreneurship product launch customer feedback staff'],
 ['empire:','company business acquisition competitor pricing employee'],
 ['parttime:','part time weekend work teenager school employment pay hours'],
 ['university:','college university major student loan tuition scholarship academic degree graduation'],
 ['interview:','job application interview hiring employment career'],
 ['office:','boss team lead coworker colleague work promotion feedback rivalry'],
 ['driving:','driving license licence road car lesson test first vehicle trip'],
 ['returnwork','retirement pension second career employment'],
 ['careerchapter:','career goal ambition career change second life'],
 ['production:','film actor music concert entertainment creative'],
 ['matchleague:','football basketball sports game league match'],
 ['ambition:','personal goal lifestyle fulfillment purpose'],
 ['arcade:','game fun minigame'],
 ['rest','relax recovery wellbeing health stress'],
 ['learn','study education reading knowledge'],
 ['date','dating romance relationship'],
 ['friend','friendship social people'],
 ['visit:','spend time relationship visit family friend'],
 ['gift:','present relationship gift family friend']
 ];
 return rules.filter(([key])=>id===key||(key.endsWith(':')||key.endsWith('-'))&&id.startsWith(key)).map(([,words])=>words).join(' ');
}
export function findActions(commands,{query='',category='All',includeLocked=false}={}){
 const terms=String(query).trim().toLowerCase().split(/\s+/).filter(Boolean);
 return commands.filter(c=>c&&typeof c.id==='string'&&!requiresSceneContext(c.id)&&(includeLocked||c.enabled)).map(c=>({...c,category:categoryForAction(c.id)})).filter(c=>(category==='All'||c.category===category)&&terms.every(term=>(c.label+' '+c.detail+' '+c.id+' '+c.category+' '+searchAliases(c.id)).toLowerCase().includes(term))).sort((a,b)=>Number(b.enabled)-Number(a.enabled)||a.label.localeCompare(b.label)||a.id.localeCompare(b.id));
}
export function actionReceipt(before,after,label){
 if(!before||!after||before.lifeId!==after.lifeId)return null;
 const changes=Object.keys(after.stats||{}).filter(k=>Number.isFinite(before.stats?.[k])&&after.stats[k]!==before.stats[k]).map(k=>({key:k,delta:after.stats[k]-before.stats[k]}));
 return {label,age:after.age,actions:after.actions,spent:Math.max(0,before.actions-after.actions),cash:after.cash-before.cash,changes:changes.sort((a,b)=>Math.abs(b.delta)-Math.abs(a.delta)||a.key.localeCompare(b.key)).slice(0,4)};
}

// Diverse suggestions from real enabled commands, never fabricate or unlock an action.
// One per group, up to three. Prefer less recently used actions within equally ranked groups.
export function suggestedActions(commands,game,category='All'){
 if(!game?.alive||game.actions<=0)return [];
 const candidates=commands.filter(c=>c.enabled&&!requiresSceneContext(c.id)&&(category==='All'||categoryForAction(c.id)===category));
 const recent=new Set((game.recentActivities||[]).filter(x=>x.age>=game.age-1).map(x=>x.id));
 const rules=[];
 const add=(reason,score,match)=>rules.push({reason,score,match});
 if(game.stats?.health<=40)add('Prioritize your health',105,c=>c.id==='clinic');
 if(game.stats?.stress>=65||game.stats?.health<=40)add('Take care of yourself',100,c=>c.id==='rest'||c.id==='clinic');
 if(game.age>=6&&game.age<=18)add('Make school memories',85,c=>c.id.startsWith('scene:start:school-social:')||c.id==='scene:start:school');
 if(game.age>=16&&game.age<18&&!game.partTime?.active)add('Explore your first paid job',84,c=>c.id.startsWith('parttime:start:'));
 if(game.study)add('Build your academic future',86,c=>c.id==='university:focus');
 if(game.job)add('Get to know your workplace',79,c=>c.id==='office:meet');
 if(game.age>=18&&game.people?.some(p=>p.alive&&p.role==='partner'))add('Make time for your relationship',77,c=>game.people.some(p=>p.alive&&p.role==='partner'&&c.id==='visit:'+p.id));
 if(game.age>=18&&game.people?.some(p=>p.alive&&p.role==='child'))add('Make a memory with your child',76,c=>game.people.some(p=>p.alive&&p.role==='child'&&c.id==='visit:'+p.id));
 if(game.business?.launchLab?.active)add('Continue your product launch',90,c=>c.id.startsWith('company:lab-')&&!['company:lab-start','company:lab-cancel','company:lab-staff','company:lab-feedback'].includes(c.id));
 if(game.business)add('Develop your company',85,c=>c.id==='company:lab-start'||c.id==='company:lab-feedback'||c.id==='company:lab-staff');
 if(game.retired)add('Explore a second chapter',85,c=>c.id==='returnwork'||c.id==='careerchapter:start:retirement-return');
 if(game.world?.sports?.sport)add('Play your next fixture',83,c=>c.id==='matchleague:start');
 if(game.world?.entertainment?.path)add('Create something new',83,c=>c.id.startsWith('production:start:'));
 if(game.ambitions?.active)add('Continue your ambition',78,c=>c.id.startsWith('ambition:turn:'));
 add('Make a memorable experience',72,c=>c.id.startsWith('scene:start:outing:'));
 add('Try a personal experience',74,c=>c.id.startsWith('lifestyle:experience:'));
 if(game.age>=18&&game.internationalLife?.trip)add('Explore your current destination',81,c=>c.id.startsWith('international:itinerary:'));
 else if(game.age>=18)add('Explore somewhere new',71,c=>c.id.startsWith('international:trip:'));
 add('Try a personal goal',65,c=>c.id.startsWith('ambition:begin:'));
 add('Play a skill challenge',60,c=>c.id.startsWith('hobby:start:')||c.id.startsWith('arcade:'));
 add('Spend time with someone',55,c=>c.id.startsWith('visit:')||c.id.startsWith('dialogue:open:'));
 if(game.age>=18&&!game.job&&!game.business&&!game.profession&&!game.retired)add('Explore employment',70,c=>c.id.startsWith('job:')||c.id.startsWith('economy:apply:'));
 add('Build your everyday skills',30,c=>['create','learn','exercise','rest'].includes(c.id));
 const result=[],used=new Set(),usedGroups=new Set();
 const groupOf=id=>id.startsWith('scene:start:school-social:')?'school':id.startsWith('scene:start:outing:')?'outing':id.split(':')[0];
 const ordered=rules.sort((a,b)=>b.score-a.score);
 // First surface unfamiliar options across different groups, except urgent health or active projects.
 // If there are not enough, retain useful recurring choices as a fallback.
 for(const freshOnly of [true,false]){
  for(const rule of ordered){
   const list=candidates.filter(c=>!used.has(c.id)&&!usedGroups.has(groupOf(c.id))&&rule.match(c)&&(!freshOnly||rule.score>=90||!recent.has(c.id))).sort((a,b)=>Number(recent.has(a.id))-Number(recent.has(b.id))||a.label.localeCompare(b.label)||a.id.localeCompare(b.id));
   if(!list.length)continue;const chosen=list[0],group=groupOf(chosen.id);
   result.push({...chosen,reason:rule.reason});used.add(chosen.id);usedGroups.add(group);if(result.length===3)return result;
  }
 }
 return result;
}
