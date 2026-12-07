import {visibleJournal} from './story-journal.mjs';
// Recorded facts are captured at the moment of an action, never reconstructed from later state.
const dollars=n=>'$'+Math.round(Math.abs(n)).toLocaleString('en-US');
const clean=s=>String(s||'').trim().replace(/[.!?]+$/,'');
const personLabel=p=>p?'my '+({parent:'parent',child:'child',partner:p.married?'spouse':'partner',ex:'former partner'}[p.role]||p.role)+' '+p.name:'someone I know';
const delta=(a,b,k)=>(b.stats?.[k]||0)-(a.stats?.[k]||0);
function wellbeing(a,b){const lines=[];if(delta(a,b,'health')>0)lines.push('I felt physically better afterward.');if(delta(a,b,'stress')<0)lines.push('I felt less stressed.');if(delta(a,b,'happiness')>0)lines.push('It lifted my spirits.');return lines.join(' ');}
const cashDetail=(a,b)=>a.cash>b.cash?' It cost me '+dollars(a.cash-b.cash)+'.':b.cash>a.cash?' I received '+dollars(b.cash-a.cash)+'.':'';
const occupation=(s,careers)=>s.job?careers[s.job.id]?.title:null;
export function actionNarrative(before,after,id,{careers=[],degrees=[],assets=[],countries=[],clubs=[]}={}){
 const [cmd,arg]=id.split(':'),n=Number(arg),p=before.people.find(x=>x.id===n),q=after.people.find(x=>x.id===n),newPerson=after.people.find(x=>!before.people.some(y=>y.id===x.id)&&x.role===({date:'partner',child:'child',friend:'friend'}[cmd])),pet=after.pets?.find(x=>!before.pets?.some(y=>y.id===x.id)),oldPet=before.pets?.find(x=>x.id===n),oldJob=occupation(before,careers),job=occupation(after,careers),asset=assets.find(x=>x.id===arg),money=cashDetail(before,after);
 const ordinal=(before.progression?.actions?.[cmd]||0);
 const vary=options=>options[ordinal%options.length];
 let story='';
 switch(cmd){
 case 'visit':if(p&&q){const memory=q.memories.at(-1);story='I spent time with '+personLabel(p)+'.'+(memory?.age===after.age&&memory.text.startsWith('Visit: ')?' '+memory.text.slice(7):'');if(q.bond>p.bond)story+=' We grew closer.';break;}return null;
 case 'gift':if(p){story='I gave '+personLabel(p)+' '+dollars(100)+' as a gift.';if(q?.bond>p.bond)story+=' It brought us closer.';break;}return null;
 case 'support':if(p){story='I gave '+personLabel(p)+' '+dollars(500)+' to help with their finances.';if(q?.world?.debt<p.world?.debt)story+=' Some of it went toward their debt.';break;}return null;
 case 'askhelp':if(p){story='I asked '+personLabel(p)+' for financial help and received '+dollars(500)+'.';if(q?.bond<p.bond)story+=' It put a little strain on our relationship.';break;}return null;
 case 'reconcile':if(p){story='I tried to put my rivalry with '+p.name+' behind me.';if(q?.world?.rivalry<p.world?.rivalry)story+=' Some of the tension between us eased.';break;}return null;
 case 'date':if(newPerson)return 'I started a relationship with '+newPerson.name+', aged '+newPerson.age+'. '+wellbeing(before,after);return null;
 case 'marry':{const partner=after.people.find(x=>x.alive&&x.role==='partner'&&x.married);return partner?weddingNarrative(after,partner):null;}
 case 'breakup':{const partner=before.people.find(x=>x.alive&&x.role==='partner');return partner?'My relationship with '+partner.name+' came to an end.':null;}
 case 'child':return newPerson?'I welcomed a child named '+newPerson.name+' into my family. '+wellbeing(before,after):null;
 case 'friend':return newPerson?'I made a new friend, '+newPerson.name+', aged '+newPerson.age+'.':null;
 case 'pet':return pet?'I adopted a '+pet.type+' and named it '+pet.name+'.'+money+' '+wellbeing(before,after):null;
 case 'petcare':return oldPet?'I looked after '+oldPet.name+', my '+oldPet.type+'. '+wellbeing(before,after):null;
 case 'clinic':if(before.condition){story='I visited '+doctorName(before)+' for '+before.condition.name.toLowerCase()+'.'+money;if(!after.condition)story+=' The condition cleared up after treatment.';else if(after.condition.severity<before.condition.severity)story+=' My symptoms improved, but I still needed further care. '+(after.condition.severity===1?'The symptoms were now mild.':'The symptoms were still moderate.');return story;}return null;
 case 'job':return job?'I accepted a job as '+job+employerPhrase(after.job)+'.'+(oldJob?' I left my previous role as '+oldJob+'.':' This was a new chapter in my working life.'):null;
 case 'work':return job?vary(['I worked hard at my job as '+job+employerPhrase(after.job)+'.','I devoted extra effort to my work as '+job+'.','I focused on my responsibilities as '+job+'.'])+(delta(before,after,'performance')>0?' My performance improved.':'')+(delta(before,after,'stress')>0?' The extra effort was stressful.':''):null;
 case 'careertrain':return job?'I trained to improve my '+(careers[after.job.id]?.skill||'professional')+' skills for my work as '+job+'.':null;
 case 'quit':return oldJob?'I resigned from my job as '+oldJob+'.':null;
 case 'retire':return 'I retired after '+after.yearsWorked+' years of work. My annual pension is '+dollars(after.pension)+'.';
 case 'study':return after.study?'I enrolled in '+degrees[after.study.level]+'. The course is scheduled to last '+after.study.remaining+' years.'+money:null;
 case 'move':return 'I moved from '+countries[before.country]?.name+' to '+countries[after.country]?.name+'.'+money+(oldJob?' I left my job as '+oldJob+'.':'');
 case 'buy':return asset?'I purchased '+asset.name.toLowerCase()+'.'+money+(arg==='car'?' I now had a vehicle of my own.':asset.rent?' I became responsible for managing a rental investment.':' I now owned a place of my own.'):null;
 case 'sell':return asset?'I sold my '+asset.name.toLowerCase()+'.'+money+((before.properties||[]).find(p=>p.id===arg)?.value? ' Its recorded value before the sale was '+dollars(before.properties.find(p=>p.id===arg).value)+'.':''):null;
 case 'side':return 'I took on some extra work to earn money.'+money+(delta(before,after,'stress')>0?' It added to my stress.':'');
 case 'save':return 'I deposited '+dollars(n)+' into my savings account.';
 case 'unsave':return 'I withdrew '+dollars(n)+' from my savings account.';
 case 'invest':return 'I put '+dollars(n)+' into my investments.';
 case 'withdraw':return 'I withdrew '+dollars(n)+' from my investments.';
 case 'repay':return 'I paid '+dollars(before.debt-after.debt)+' toward my debt.';
 case 'rest':story=vary(["I took some time to rest and recharge.","I made time to rest.","I took a break from my usual activities."]);break;
 case 'exercise':story=vary(["I made time for physical exercise.","I spent some time exercising.","I kept up with my physical activity."]);break;
 case 'learn':story=vary(["I spent time studying independently.","I devoted some time to learning on my own.","I continued my independent studies."]);break;
 case 'create':story=vary(["I spent time on a creative hobby.","I made time for creative work.","I returned to a creative pastime."]);break;
 case 'volunteer':story=vary(["I volunteered my time to help others.","I made time for volunteering.","I offered my time as a volunteer."]);break;
 case 'skill':story='I practiced my '+arg+' skills.';break;
 case 'publish':return 'I published a creative project.'+money+(after.audience>before.audience?' My audience grew by '+(after.audience-before.audience).toLocaleString('en-US')+' people.':'');
 case 'club':{const club=clubs.find(x=>x.id===(after.club?.id||before.club?.id));return club?(arg==='leave'?'I left ':arg==='practice'?'I practiced with ':'I joined ')+club.name+'.':null;}
 case 'business':{
  const b=before.business,a=after.business;
  if(arg==='improve'&&b&&a)return 'I invested in improving my business.'+money+(a.quality>b.quality?' Quality improved from '+b.quality+'% to '+a.quality+'%.':' Quality was already at its current limit.');
  if(arg==='sell'&&b&&!a)return 'I sold my business.'+money;
  if(!b&&a)return 'I started my own business'+(a.sector?' in '+a.sector.replaceAll('-',' '):'')+'.'+money;
  return null;
 }
 case 'company':{
  const b=before.business,a=after.business;if(!b||!a)return null;
  if(arg==='hire'&&a.employees>b.employees)return 'I hired another employee. My team grew to '+a.employees+' people.'+money;
  if(arg==='reduce'&&a.employees<b.employees)return 'I reduced my team to '+a.employees+' employees.'+money;
  if(arg==='product'&&Array.isArray(a.products)&&a.products.length>(b.products?.length||0))return 'I launched a new product, '+a.products.at(-1)+'.'+money+(a.demand>b.demand?' Demand increased from '+b.demand+'% to '+a.demand+'%.':'');
  if(arg==='marketing')return 'I invested in marketing my company.'+money+(a.demand>b.demand?' Demand increased from '+b.demand+'% to '+a.demand+'%.':' Demand did not increase further.');
  if(arg==='capital'&&a.capital>b.capital)return 'I reinvested '+dollars(a.capital-b.capital)+' into my company.'+money;
  // Launch-lab actions already have their own detailed records.
  return null;
 }
 case 'budget':return 'I chose a '+arg+' household budget.';
 default:return null;
 }
 return (story+' '+wellbeing(before,after)).trim();
}
export function npcNarrative(p,message){const who=personLabel(p),m=clean(message);if(!m)return null;return who.charAt(0).toUpperCase()+who.slice(1)+' '+m.charAt(0).toLowerCase()+m.slice(1)+'.';}
export function decisionNarrative(title,prompt,choice,outcome=null){
 const scene=clean(firstPersonDecisionContext(prompt)),answer=clean(choice),key=outcome?.variant??0;
 const lead=['My decision: ','I chose: ','My response was: '][key%3];
 const notes=[];
 if(outcome){
  if(outcome.cashDelta>0)notes.push('I received '+dollars(outcome.cashDelta)+'.');
  if(outcome.cashDelta<0)notes.push('I spent '+dollars(outcome.cashDelta)+'.');
  if(outcome.debtDelta>0)notes.push('My debt increased by '+dollars(outcome.debtDelta)+'.');
  if(outcome.debtDelta<0)notes.push('My debt decreased by '+dollars(outcome.debtDelta)+'.');
  const b=(outcome.bonds||[]).slice().sort((x,y)=>Math.abs(y.change)-Math.abs(x.change))[0];
  if(b?.change)notes.push(b.change>0?'My bond with '+b.name+' grew stronger.':'My relationship with '+b.name+' became more strained.');
  const changes=outcome.changes||{};
  const meaningful=[['health',changes.health>0?'My health improved.':'My health suffered.'],['stress',changes.stress>0?'The experience added to my stress.':'I felt less stressed afterward.'],['happiness',changes.happiness>0?'It lifted my spirits.':'I felt less happy afterward.'],['confidence',changes.confidence>0?'I gained confidence.':'My confidence took a hit.']].filter(([k])=>Math.abs(changes[k]||0)>=3).sort(([x],[y])=>Math.abs(changes[y])-Math.abs(changes[x]));
  if(meaningful.length)notes.push(meaningful[0][1]);
 }
 return (scene?scene+'. ':'')+lead+answer+'.'+(notes.length?' '+notes.join(' '):'');
}
export function annualNarrative(balance,salary,job){return (job&&salary>0?'I earned '+dollars(salary)+' from my job as '+job+' this year. ':'')+(balance>=0?'After income and expenses, I ended the year with a surplus of '+dollars(balance)+'.':'My expenses exceeded my income by '+dollars(balance)+' this year.');}
// These small authored scenes are new simulation events, recorded in the trip itself.
// Select from the destination's existing theme without consuming the gameplay RNG stream.
const scenes={
 craft:['I watched a craft demonstration and learned how much patience the work takes.','I browsed a workshop and studied the designs on display.','I discovered a small craft exhibition and spent time looking at the details.'],
 art:['I wandered through an exhibition and noticed how differently each artist saw the world.','I explored a creative district and came away with fresh ideas.','I spent time looking at local artwork and designs.'],
 nature:['I took a walk outdoors and enjoyed the change of scenery.','I stopped to appreciate the landscape and took my time exploring.','I found a quiet outdoor spot and enjoyed a break from my usual routine.'],
 food:['I explored local food stalls and discovered dishes I had never tried.','I spent time browsing the local food scene and learning about regional tastes.','I tried to navigate a busy food district and enjoyed the unfamiliar sights.'],
 history:['I visited a heritage area and learned about the stories behind the buildings.','I explored the historic streets and paid attention to the architecture.','I spent time learning about the local history and traditions.'],
 general:['I explored the city and spent time noticing how everyday life differed from home.','I walked through a local district and learned more about the culture.','I spent time sightseeing and getting to know the area.']
};
export function travelExperience(destination,age,ordinal,seed){
 const t=destination.theme.toLowerCase(),key=/craft/.test(t)?'craft':/art|design|museum|theater/.test(t)?'art':/nature|coast|outdoor|environment|harbor/.test(t)?'nature':/food/.test(t)?'food':/history|heritage|architecture|literature/.test(t)?'history':'general';
 const index=((seed>>>0)+age+ordinal+Array.from(destination.id).reduce((n,c)=>n+c.charCodeAt(0),0))%scenes[key].length;
 return {id:key+'-'+index,text:scenes[key][index]};
}
export function travelNarrative(destination,countryName,cost,first,experience,details){return 'I travelled to '+destination.name+(countryName?', '+countryName:'')+' for '+destination.theme.toLowerCase()+'. '+(details?'I spent '+details.days+' days there'+(details.companion?' with '+details.companion.name:'')+'. ':'')+experience.text+' '+(details?details.outing+' '+details.incident.text+' ':'')+'The trip cost me '+dollars(cost)+'. '+(first?'It was my first visit to this destination.':'I was glad to explore a familiar destination again.');}
const oldActivityLanguage={'Rested and recharged.':'I rested and recharged.','Exercised.':'I exercised.','Studied independently.':'I studied independently.','Enjoyed a creative hobby.':'I spent time on a creative hobby.','Volunteered.':'I volunteered.','Worked a side job.':'I worked a side job.','Accepted a job.':'I accepted a job.','Resigned.':'I resigned from my job.','Retired.':'I retired.','Received medical support.':'I received medical support.','Purchased an asset.':'I made a purchase.','Sold an asset.':'I sold an asset.','Started a relationship.':'I started a relationship.','Got married.':'I got married.','Ended a relationship.':'I ended a relationship.','Welcomed a child.':'I welcomed a child.','Made a new friend.':'I made a new friend.','Spent time with someone.':'I spent time with someone.','Gave a gift.':'I gave a gift.'};
export function journalText(entry){return typeof entry?.narrative==='string'&&entry.narrative.trim()?entry.narrative:oldActivityLanguage[entry?.text]||entry?.text||'';}

const narrativeHash=value=>{let h=2166136261;for(const c of String(value))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const pickDetail=(list,key)=>list[narrativeHash(key)%list.length];
// Fictional recurring practitioners; not real doctors or clinical advice.
const doctors=[['Morgan','Brooks','Chen','Rivera'],['Wijaya','Santoso','Pratama','Lestari'],['Sato','Tanaka','Mori','Ito'],['Campbell','Singh','Nguyen','Martin'],['Patel','Clarke','Wilson','Hughes'],['Taylor','Wong','Kelly','Brown']];
export function doctorName(s){return 'Dr. '+pickDetail(doctors[s.country]||doctors[0],(s.lifeId||s.name)+':'+s.country);}
const itineraries={
 newyork:['I walked through a busy market and watched street performers.','I spent an afternoon exploring a gallery district.'],
 sanfrancisco:['I explored a hillside neighborhood and watched the boats on the bay.','I browsed a design exhibition and walked along the waterfront.'],
 seattle:['I walked along the waterfront and explored a technology exhibition.','I spent an afternoon exploring a park and looking at local inventions.'],
 jakarta:['I explored a busy food market and watched the city come alive after sunset.','I wandered through a shopping district and sampled local street food.'],
 yogyakarta:['I watched an artisan demonstrate batik-making.','I explored a heritage district and browsed traditional artwork.'],
 bali:['I walked along the coast and stopped to watch the sunset.','I explored a coastal village and watched a traditional craft demonstration.'],
 tokyo:['I explored a design exhibition and browsed a stationery shop.','I wandered through a lively shopping district and studied the window displays.'],
 kyoto:['I explored a traditional neighborhood and watched a pottery demonstration.','I browsed a small craft shop and admired the handmade ceramics.'],
 osaka:['I explored a street-food district and tried a local snack.','I wandered through a lively market and watched cooks preparing regional dishes.'],
 toronto:['I explored a multicultural neighborhood and browsed local shops.','I spent an afternoon discovering different cuisines in a market district.'],
 vancouver:['I walked along the seawall and admired the mountain views.','I explored a waterfront park and stopped to enjoy the scenery.'],
 montreal:['I wandered through a historic street and browsed a local art exhibition.','I explored a neighborhood where I heard several languages spoken.'],
 london:['I browsed a museum exhibition and explored a theater district.','I spent an afternoon studying exhibits in a museum.'],
 edinburgh:['I walked along historic streets and browsed a bookshop.','I explored the old town and read about local history.'],
 bath:['I explored streets lined with historic stone buildings.','I spent an afternoon admiring the architecture in a heritage district.'],
 sydney:['I walked around the harbor and explored the performing-arts district.','I watched boats crossing the harbor and stopped to enjoy the view.'],
 melbourne:['I explored a creative laneway and browsed local design work.','I wandered through a neighborhood full of small galleries.'],
 brisbane:['I walked through a riverside park and enjoyed the outdoor spaces.','I explored a riverfront district and stopped for a break outdoors.']
};
const incidents=[
 {id:'wrong-turn',text:'I took a wrong turn and ended up walking in a circle. Eventually I found my way back.'},
 {id:'photo',text:'I tried to take a scenic photograph, only to realize my finger was covering the lens.'},
 {id:'translation',text:'I misunderstood a sign and had to ask someone for directions.'},
 {id:'weather',text:'A sudden shower interrupted my plans, so I waited under an awning until it passed.'},
 {id:'souvenir',text:'I nearly left a small souvenir behind but remembered it before I departed.'},
 {id:'quiet',text:'The rest of the trip went smoothly.'}
];
export function tripDetails(s,d,ordinal){
 const key=(s.lifeId||s.name)+':'+s.age+':'+ordinal+':'+d.id;
 const candidates=s.people.filter(p=>p.alive&&p.age>=6&&p.bond>=75&&['partner','friend','parent','child','sibling'].includes(p.role)).sort((a,b)=>b.bond-a.bond||a.id-b.id);
 const companion=candidates.length&&narrativeHash(key+':company')%4!==0?candidates[0]:null;
 return {days:d.country===s.country?2+narrativeHash(key+':days')%3:4+narrativeHash(key+':days')%5,outing:pickDetail(itineraries[d.id]||['I explored the area.'],key+':outing'),incident:{...pickDetail(incidents,key+':incident')},companion:companion?{id:companion.id,name:companion.name,role:companion.role}:null};
}
const visits=[
 {id:'walk',text:'We went for a walk and caught up on what had been happening in our lives.'},
 {id:'photos',text:'We looked through old photographs and talked about the memories they brought back.'},
 {id:'chat',text:'We sat down for a long conversation and lost track of the time.'},
 {id:'game',text:'We played a simple game together and laughed at our mistakes.'},
 {id:'plans',text:'We talked about our plans for the coming year and listened to each other.'},
 {id:'story',text:'We traded stories about our most embarrassing moments.'}
];
export function visitExperience(s,p){const pool=s.age<6||p.age<6?visits.filter(x=>['walk','photos','game'].includes(x.id)):visits;return {...pickDetail(pool,(s.lifeId||s.name)+':'+s.age+':'+p.id+':'+p.memories.length)};}
export function outingNarrative(result){
 const who=result.personName&&result.personName!=='On your own'?' with '+result.personName:' on my own';
 const choices=result.choices.map(c=>'I chose to '+clean(c.approach).replace(/^./,x=>x.toLowerCase())+'.');
 const grade=result.outcome==='mixed'?'Not everything went to plan.':result.outcome==='closer-bond'?'We came away feeling closer.':result.outcome==='rare-memory'?'It became a special memory.':'I came away with a memorable experience.';
 return (result.activityId==='first-date'?'I went on a date'+who+'.':'I took part in '+result.track+who+'.')+' '+choices.join(' ')+' '+grade+(result.collectible?' I collected a keepsake: '+result.collectible+'.':'');
}
export function narrativeJournal(history,limit=40){
 const recent=visibleJournal(history).slice(-Math.max(1,limit)),groups=new Map();for(const h of recent){if(!groups.has(h.age))groups.set(h.age,[]);groups.get(h.age).push(h);}return [...groups.keys()].sort((a,b)=>b-a).flatMap(age=>groups.get(age));
}

const employerPrefixes=['Alderbrook','Northmere','Silverfern','Westbridge','Meadowstone','Harborfield','Cedarwell','Oakridge'];
const employerSuffixes=[
 [/health|medical|care/i,'Health Services'],[/education|school/i,'Learning Centre'],[/hospitality|service|food/i,'Hospitality'],[/construction|trade/i,'Works'],[/technology|engineering/i,'Systems'],[/finance|account/i,'Financial Services'],[/creative|media|entertainment/i,'Studio'],[/legal|public/i,'Services']
];
export function fictionalEmployer(s,career){const suffix=employerSuffixes.find(([re])=>re.test(career.industry||career.title))?.[1]||'Group';return pickDetail(employerPrefixes,(s.lifeId||s.name)+':'+s.country+':'+career.title)+ ' '+suffix;}
export function employerPhrase(job){return job?.narrativeEmployer?' at '+job.narrativeEmployer:'';}
const birthdayAges=[6,10,13,16,18,21,30,40,50,60,70,80,90,100];
const birthdayScenes=['We shared stories about the past year.','We spent time talking about the things I wanted to do next.','We looked back at some of my favorite memories.','We laughed about how much life had changed.'];
export function birthdayMemory(s){if(!birthdayAges.includes(s.age)||!s.alive)return null;const guests=s.people.filter(p=>p.alive&&p.age>=5&&p.bond>=55&&['parent','sibling','partner','child','friend'].includes(p.role)).sort((a,b)=>b.bond-a.bond||a.id-b.id).slice(0,3);const key=(s.lifeId||s.name)+':birthday:'+s.age;return {guests:guests.map(p=>p.id),text:'I turned '+s.age+'. '+(guests.length?'I marked the occasion with '+guests.map(p=>p.name).join(', ')+'. '+pickDetail(birthdayScenes,key):'I took a moment to mark another year of my life.')};}
export function weddingNarrative(s,partner){const guests=s.people.filter(p=>p.alive&&p.id!==partner.id&&p.age>=5&&p.bond>=65&&['parent','sibling','child','friend'].includes(p.role)).sort((a,b)=>b.bond-a.bond||a.id-b.id).slice(0,3);const moments=['We exchanged promises for the future.','We took a moment to appreciate how far we had come together.','We talked about the life we hoped to build together.'];return 'I married '+partner.name+'. '+pickDetail(moments,(s.lifeId||s.name)+':wedding:'+partner.id+':'+s.age)+(guests.length?' '+guests.map(p=>p.name).join(', ')+' joined us to celebrate.':'');}
const cityExperiences={
 park:['I wandered along the paths and paused to enjoy the surroundings.','I found a quiet spot and took a break from my usual routine.'],
 cafe:['I sat down for refreshments and watched people passing by.','I spent a little time relaxing over a drink.'],
 arts:['I looked at creative work and noticed a few details that inspired me.','I explored the displays and considered trying a new creative technique.'],
 community:['I spent time helping with a local community activity.','I listened to people discuss ways to improve their neighborhood.'],
 exclusive:['I attended the reception and spent time getting to know other guests.','I listened to conversations at the reception and learned about other people’s work.'],
 festival:['I wandered among the displays and enjoyed the lively atmosphere.','I watched part of the celebration and stopped to see what people were making.']
};
export function localOutingNarrative(s,m,cityName,contact){const key=(s.lifeId||s.name)+':'+s.age+':'+m.city+':'+m.venue;const activity=pickDetail(cityExperiences[m.venue]||['I explored the venue.'],key);return 'I visited '+m.title+' in '+cityName+(m.first?' for the first time':' again')+'. '+activity+(contact?' I spent time with '+contact+'.':'')+(m.cost?' I spent '+dollars(m.cost)+'.':' The outing was free.');}
export function invitationNarrative(row,status,label){const host=row.hostName;const event=label.toLowerCase();if(status==='attended')return 'I attended '+event+' with '+host+'.'+(row.attendance?.length?' '+row.attendance.join(', ')+' also joined us.':'')+(row.context?' '+row.context:'')+(row.cost>0?' I spent '+dollars(row.cost)+' on the occasion.':'');if(status==='declined')return 'I declined '+host+'’s invitation to '+event+'.';if(status==='missed')return 'I missed '+host+'’s invitation to '+event+'.';if(status==='conversation')return 'I accepted '+host+'’s invitation to talk.';return null;}
export function workplaceNarrative(a,record,prompt){return 'At work as '+a.jobTitle+', I faced a new challenge involving '+a.lead+' and '+a.rival+'. '+clean(prompt)+'. My decision: '+clean(record.choice)+'. '+record.reaction.replaceAll('Your ','My ').replaceAll('your ','my ');}

const schoolPrefixes=['Alderwood','Maplebridge','Silver Oak','Riverstone','Cedar Grove','Meadowbrook','Northfield','Willow Park'];
const teacherNames=[['Morgan','Brooks','Rivera','Chen'],['Wijaya','Lestari','Santoso','Pratama'],['Sato','Mori','Tanaka','Ito'],['Martin','Campbell','Singh','Nguyen'],['Clarke','Patel','Wilson','Hughes'],['Taylor','Brown','Wong','Kelly']];
export function schoolIdentity(s,stage=s.age<12?'primary':'secondary'){
 const key=(s.lifeId||s.name)+':'+s.country+':'+stage;
 return {name:pickDetail(schoolPrefixes,key)+ (stage==='primary'?' Primary School':' Secondary School'),teacher:'Teacher '+pickDetail(teacherNames[s.country]||teacherNames[0],key+':teacher')};
}
export function schoolPeerNarrative(verb,p){
 if(!p)return null;
 switch(verb){
 case 'invite':return 'I spent some time with my classmate '+p.name+'. We got to know each other a little better.';
 case 'challenge':return 'I challenged '+p.name+' to some friendly competition. It added a little rivalry between us.';
 case 'repair':return 'I approached '+p.name+' to clear the air. We began to rebuild our friendship.';
 case 'reunion':return 'I caught up with '+p.name+', an old classmate. We looked back on our school years.';
 default:return null;
 }
}
export function relationshipStory(p,kind,description){
 const name=p.name;
 const variants={
 met:'A new chapter began when I started a relationship with '+name+'.',
 married:'I entered a marriage with '+name+'.',
 separated:'My relationship with '+name+' ended. The memories remain.',
 boundary:name+' told me that our relationship might not survive unless we rebuilt trust and closeness.',
 disclosure:'I admitted to '+name+' that I had broken a promise. They needed time to think about what it meant.',
 'partner-left':name+' decided to end our relationship after their earlier warning.',
 postponed:name+' and I agreed to take more time before getting married.',
 reunited:name+' and I agreed to try again, without rushing into marriage.'
 };
 return variants[kind]||'My relationship with '+name+': '+description.replace(/\bYour partner\b/g,name).replace(/\bYour\b/g,'My').replace(/\byour\b/g,'my').replace(/\bYou both\b/g,'We').replace(/\bYou\b/g,'I').replace(/\byou\b/g,'me');
}
export function sceneNarrative(record){
 const choices=(record.choices||[]).map(c=>c.label||c.approach||c.choice).filter(Boolean).map(c=>'My choice: '+clean(c)+'.').join(' ');
 const start=record.type==='school'?'I worked with '+record.personName+' on a '+record.track+' project.':record.type==='bond'?'I spent a meaningful day with '+record.personName+'.':'I took part in a fictional court hearing.';
 const result=record.type==='court'?'The recorded verdict was '+record.verdict+'.':record.outcome==='breakthrough'?'The experience went especially well.':record.outcome==='progress'?'We made progress.':record.outcome==='complicated'?'The outcome was complicated.':'Things did not go as well as I hoped.';
 return [start,choices,result].filter(Boolean).join(' ');
}
export function familyGatheringNarrative(kind,guests,cost){
 const intro={meal:'I hosted a family meal.',outing:'I organized a family outing.',quiet:'I arranged a quiet family gathering.'}[kind];
 return intro+(guests.length?' I spent time with '+guests.map(p=>p.name).join(', ')+'.':'')+(cost?' It cost me '+dollars(cost)+'.':'');
}

export function spendingNarrative(text,cost){return text+(cost?' I spent '+dollars(cost)+'.':'');}
export function healthOnsetNarrative(name){const details={'Persistent fatigue':'I found myself feeling unusually tired.','Recurring joint pain':'I noticed that discomfort in my joints kept returning.','Sleep difficulty':'I was having trouble getting a good night’s sleep.'};return (details[name]||'I started experiencing '+name.toLowerCase()+'.')+' It became a recurring health concern.';}

export function invitationArrivalNarrative(row,host,guests,label){
 const occasion=row.kind==='birthday'&&host?'a celebration for their '+host.age+'th birthday':row.kind==='conversation'?'a conversation':row.kind==='reunion'?'a reunion with old friends':label.toLowerCase();
 return row.hostName+' invited me to '+occasion+'.'+(guests.length?' Other invited guests included '+guests.map(p=>p.name).join(', ')+'.':'')+(row.context?' '+row.context:'');
}
export function independentFamilyNarrative(kind,union,text,year){
 const names=union.names.join(' and ');
 if(kind==='wedding')return 'I learned that '+names+' got married.';
 if(kind==='anniversary')return names+' celebrated '+(year-union.startedAge)+' years of marriage.';
 if(kind==='divorce')return 'I learned that '+names+' had divorced.'+(union.children.length?' They would be raising their children separately.':'');
 if(kind==='child')return 'I received family news: '+text.replaceAll(' & ',' and ');
 return text.replaceAll(' & ',' and ');
}
export function propertyVacancyNarrative(property,owner,tenant){
 const whose=property.playerOwned?'My rental property':owner?owner.name+'’s property':'The property';
 return whose+', '+property.name+', became vacant.'+(tenant?' '+tenant.name+' was no longer its tenant.':'')+(property.playerOwned?' I would need to find another tenant before collecting rent again.':'');
}
export function rippleOutcomeNarrative(title,outcome,choices,why){
 const status=outcome==='fulfilled'?'I fulfilled my earlier commitment.':outcome==='complicated'?'The outcome was complicated.':'My earlier commitment went unfulfilled.';
 return title+': '+status+(why==='deadline'?' I had allowed the final opportunity to pass.':choices.length?' My final decision was: '+clean(choices.at(-1).label)+'.':'');
}

export function npcAmbitionNarrative(a,phase,detail=''){
 const goal=a.goal.toLowerCase(),years=Math.max(0,(a.endedAge??a.lastAge??a.startedAge)-a.startedAge);
 if(phase==='start')return a.name+' began pursuing a new goal: '+goal+'. They planned to work toward it over the coming years.';
 if(phase==='progress')return a.name+' was still working toward '+goal+' after '+years+' years. Their priorities may have changed since they started.';
 if(phase==='finish')return a.finalLine+(years>0?' The effort had unfolded over '+years+' years.':'');
 if(phase==='discussion'){const decision=a.decisions.at(-1);return 'I discussed '+goal+' with '+a.name+'. My approach was to '+decision.label.charAt(0).toLowerCase()+decision.label.slice(1)+'. '+(decision.trustChange>0?'Their trust in me increased.':decision.trustChange<0?'Our conversation strained their trust in me.':'Their trust in me remained unchanged.');}
 return detail;
}
export function groupEventNarrative(event,a,b,success){
 return 'I heard that '+a.name+' and '+b.name+' had held their '+event.label.toLowerCase()+'. '+(success?'The gathering went well and cooperation between the groups improved.':'The gathering was contested and tensions between the groups increased.');
}
export function crossroadsDecisionNarrative(inv,choice,actual){
 return 'I responded to the situation involving '+inv.aName+' and '+inv.bName+'. My choice: '+choice.title+'. '+(actual.trust>0?'Trust between them improved.':actual.trust<0?'Trust between them declined.':'Their trust in each other stayed the same.');
}

export function familyTransitionNarrative(kind,message,detail={}){
 const first=message.match(/^(Separated from|Updated the parenting plan with|Discussed child care with|Opened a family property discussion over|Left the|Kept the|Settled|Spent meaningful time with|Talked with) /);
 if(first)return 'I '+message.charAt(0).toLowerCase()+message.slice(1);
 if(kind==='youth'&&detail.mode==='self-chosen')return 'I learned about an independent decision: '+message;
 return message;
}

export function campaignOutcomeNarrative(title,record,result){
 const decisions=(record.choices||[]).map(c=>'My choice: '+clean(c.label)+'.').join(' ');
 const verdict=result.succeeded?'The project ended successfully: '+result.grade+'.':'The project ended with '+result.grade+'.';
 const financial='I spent '+dollars(record.spend)+' on the project and received '+dollars(result.net)+' after commission.';
 const score=result.score?' The final score was '+result.score.player+'–'+result.score.rival+'.':'';
 return 'I completed '+title.toLowerCase()+'.'+(record.contact?.name?' I worked with '+record.contact.name+' during the project.':'')+' '+decisions+' '+verdict+score+' '+financial;
}
export function professionalStandingNarrative(job,before,after){
 const improvements=[];
 if(after.integrity>before.integrity)improvements.push('professional integrity');
 if(after.influence>before.influence)improvements.push('influence');
 if(after.community>before.community)improvements.push('community standing');
 const label=job?' in my work as '+job:' through my work';
 return 'My efforts'+label+' strengthened my '+improvements.join(' and ')+'.';
}

export function matchNarrative(record,home,away){
 const outcome=record.forfeit?'I forfeited the match.':record.homeScore>record.awayScore?'We won.':record.homeScore===record.awayScore?'The match ended in a draw.':'We lost.';
 return 'I played for '+home+' against '+away+' in a '+record.sport.toLowerCase()+' league match. The final score was '+record.homeScore+'–'+record.awayScore+'. '+outcome+(record.forfeit?'':' I recorded '+record.shots+' shots, '+record.passes+' passes and '+record.saves+' saves.')+(record.prize>0?' I received '+dollars(record.prize)+' in prize money.':'');
}
export function conversationNarrative(record,transcript){
 const outcome={trusted:'The conversation built trust.',strained:'The conversation left our relationship strained.',understood:'We came away with a better understanding of each other.'}[record.outcome]||'';
 return 'I '+(record.reunionFrom?'reconnected':'spoke')+' with '+record.speaker+' about '+record.theme.toLowerCase()+'. '+transcript.map(t=>'I chose to respond: '+clean(t.text)+'.').join(' ')+' '+outcome;
}

 // Conservative conversion of known second-person simulation phrasing in generic decisions.
 // Do not rewrite authored autobiography entries, quoted dialogue, or unrecognized history.
export function firstPersonDecisionContext(text){
 return String(text||'').replace(/^Your plan to (.+?) has run into /,'My plan to $1 had run into ')
 .replace(/(^|[.!?]\s+|\n\n)You need to adapt\./g,'$1I needed to adapt.')
 .replace(/(^|\n\n|[.!?]\s+)You remember choosing (".*?") during ([^\n]+?)\./g,'$1I remembered choosing $2 during $3.')
 .replace(/(^|\n\n)You currently work as /g,'$1At the time, I worked as ')
 .replace(/(^|\n\n)Your current spendable cash is /g,'$1At the time, my available cash was ')
 .replace(/(^|\n\n)Your stress is currently /g,'$1At the time, my stress was ');
}
export function journalPresentationText(entry){
 const text=journalText(entry);
 // Legacy decision narratives use these generated markers; authored translations depend on exact recorded wording.
 return entry?.kind==='decision'&&/\b(?:My decision:|I chose:|My response was:) /.test(text)?firstPersonDecisionContext(text):text;
}
