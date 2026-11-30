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
 let story='';
 switch(cmd){
 case 'visit':if(p&&q){story='I spent time with '+personLabel(p)+'.';if(q.bond>p.bond)story+=' We grew closer.';break;}return null;
 case 'gift':if(p){story='I gave '+personLabel(p)+' '+dollars(100)+' as a gift.';if(q?.bond>p.bond)story+=' It brought us closer.';break;}return null;
 case 'support':if(p){story='I gave '+personLabel(p)+' '+dollars(500)+' to help with their finances.';if(q?.world?.debt<p.world?.debt)story+=' Some of it went toward their debt.';break;}return null;
 case 'askhelp':if(p){story='I asked '+personLabel(p)+' for financial help and received '+dollars(500)+'.';if(q?.bond<p.bond)story+=' It put a little strain on our relationship.';break;}return null;
 case 'reconcile':if(p){story='I tried to put my rivalry with '+p.name+' behind me.';if(q?.world?.rivalry<p.world?.rivalry)story+=' Some of the tension between us eased.';break;}return null;
 case 'date':if(newPerson)return 'I started a relationship with '+newPerson.name+', aged '+newPerson.age+'. '+wellbeing(before,after);return null;
 case 'marry':{const partner=after.people.find(x=>x.alive&&x.role==='partner'&&x.married);return partner?'I married '+partner.name+'. We are now spouses.':null;}
 case 'breakup':{const partner=before.people.find(x=>x.alive&&x.role==='partner');return partner?'My relationship with '+partner.name+' came to an end.':null;}
 case 'child':return newPerson?'I welcomed a child named '+newPerson.name+' into my family. '+wellbeing(before,after):null;
 case 'friend':return newPerson?'I made a new friend, '+newPerson.name+', aged '+newPerson.age+'.':null;
 case 'pet':return pet?'I adopted a '+pet.type+' and named it '+pet.name+'.'+money+' '+wellbeing(before,after):null;
 case 'petcare':return oldPet?'I looked after '+oldPet.name+', my '+oldPet.type+'. '+wellbeing(before,after):null;
 case 'clinic':if(before.condition){story='I sought medical help for '+before.condition.name.toLowerCase()+'.'+money;if(!after.condition)story+=' The condition cleared up after treatment.';else if(after.condition.severity<before.condition.severity)story+=' My symptoms improved, but I still needed further care.';return story;}return null;
 case 'job':return job?'I accepted a job as '+job+'.'+(oldJob?' I left my previous role as '+oldJob+'.':' This was a new chapter in my working life.'):null;
 case 'work':return job?'I worked hard at my job as '+job+'.'+(delta(before,after,'performance')>0?' My performance improved.':'')+(delta(before,after,'stress')>0?' The extra effort was stressful.':''):null;
 case 'careertrain':return job?'I trained to improve my '+(careers[after.job.id]?.skill||'professional')+' skills for my work as '+job+'.':null;
 case 'quit':return oldJob?'I resigned from my job as '+oldJob+'.':null;
 case 'retire':return 'I retired after '+after.yearsWorked+' years of work. My annual pension is '+dollars(after.pension)+'.';
 case 'study':return after.study?'I enrolled in '+degrees[after.study.level]+'. The course is scheduled to last '+after.study.remaining+' years.'+money:null;
 case 'move':return 'I moved from '+countries[before.country]?.name+' to '+countries[after.country]?.name+'.'+money+(oldJob?' I left my job as '+oldJob+'.':'');
 case 'buy':return asset?'I purchased '+asset.name+'.'+money:null;
 case 'sell':return asset?'I sold '+asset.name+'.'+money:null;
 case 'side':return 'I took on some extra work to earn money.'+money+(delta(before,after,'stress')>0?' It added to my stress.':'');
 case 'save':return 'I deposited '+dollars(n)+' into my savings account.';
 case 'unsave':return 'I withdrew '+dollars(n)+' from my savings account.';
 case 'invest':return 'I put '+dollars(n)+' into my investments.';
 case 'withdraw':return 'I withdrew '+dollars(n)+' from my investments.';
 case 'repay':return 'I paid '+dollars(before.debt-after.debt)+' toward my debt.';
 case 'rest':story='I took some time to rest and recharge.';break;
 case 'exercise':story='I made time for physical exercise.';break;
 case 'learn':story='I spent time studying independently.';break;
 case 'create':story='I spent time on a creative hobby.';break;
 case 'volunteer':story='I volunteered my time to help others.';break;
 case 'skill':story='I practiced my '+arg+' skills.';break;
 case 'publish':return 'I published a creative project.'+money+(after.audience>before.audience?' My audience grew by '+(after.audience-before.audience).toLocaleString('en-US')+' people.':'');
 case 'club':{const club=clubs.find(x=>x.id===(after.club?.id||before.club?.id));return club?(arg==='leave'?'I left ':arg==='practice'?'I practiced with ':'I joined ')+club.name+'.':null;}
 case 'budget':return 'I chose a '+arg+' household budget.';
 default:return null;
 }
 return (story+' '+wellbeing(before,after)).trim();
}
export function npcNarrative(p,message){const who=personLabel(p),m=clean(message);if(!m)return null;return who.charAt(0).toUpperCase()+who.slice(1)+' '+m.charAt(0).toLowerCase()+m.slice(1)+'.';}
export function decisionNarrative(title,prompt,choice){const scene=clean(prompt),answer=clean(choice);return (scene?scene+'. ':'')+'My decision: '+answer+'.';}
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
export function travelNarrative(destination,countryName,cost,first,experience){return 'I travelled to '+destination.name+(countryName?', '+countryName:'')+' for '+destination.theme.toLowerCase()+'. '+experience.text+' The trip cost me '+dollars(cost)+'. '+(first?'It was my first visit to this destination.':'I was glad to explore a familiar destination again.');}
export function journalText(entry){return typeof entry?.narrative==='string'&&entry.narrative.trim()?entry.narrative:entry?.text||'';}
