export const pageLabels={
 'life-start':['Personal goals','⭐','Choose what matters to you'],
 'life-activities':['Everyday activities','☀️','Rest, exercise, learn and create'],
 'life-arcade':['Arcade & mini-games','🎮','Choose a game, beat your score and earn rewards'],
 'life-school':['School','🎓','Grades, teachers, classmates and activities'],
 'life-outings':['Outings & stories','🎈','Go somewhere and see what happens'],
 'life-ambitions':['Ambitions','★','Personal milestones and goals'],
 'life-hobbies':['Hobbies & competitions','🎮','Practice skills and compete'],
 'life-journal':['Life history','▤','Search all your memories'],
 'people-circle':['Your people','♡','Family, friends and personal interactions'],
 'people-family':['Love & family','💞','Romance, family life and estate planning'],
 'people-transitions':['Household & care','🏡','Co-parenting and household decisions'],
 'people-stories':['Relationship stories','✦','Personal stories and character episodes'],
 'people-tree':['Family tree','🌳','Generations and family history'],
 'people-network':['Social world','🌐','Independent people, circles and relationships'],
 'people-pets':['Pets','🐾','Adopt and care for companions'],
 'people-grow':['Meet people','💞','Dating, friendships and growing your family'],
 'work-team':['Your workplace','👥','Team lead, coworker and everyday work decisions'],
 'work-university':['University','🎓','Choose a major, finance your studies and graduate'],
 'work-parttime':['Part-time jobs','☕','Work a regular schedule and earn money'],
 'work-education':['Education & occupation','🎓','Your current path and qualifications'],
 'work-chapters':['Career goals','★','Plan your next professional chapter'],
 'work-specialist':['Specialist careers','🏅','Professional roles and opportunities'],
 'work-projects':['Career projects','🎬','Interactive projects and consequences'],
 'work-development':['Career development','📚','Study, skills, professions and retirement'],
 'work-professions':['Special professions','🎭','Contracts, careers and professional roles'],
 'work-challenges':['Career challenges','🎯','Play skill-based challenges'],
 'work-training':['Training & retirement','📚','Study, improve skills and manage employment'],
 'work-jobs':['Find a job','💼','Browse available careers'],
 'world-driving':['Driving license','🚗','Driving lessons, tests and car ownership'],
 'world-search':['Find an activity','🔎','Search all available actions'],
 'world-paths':['Special life paths','🧭','Entertainment, sports, politics, royalty and travel'],
 'world-games':['Sports & creative games','🏆','Play matches and creative productions'],
 'world-neighborhood':['Neighborhood & relocation','🏘','Community and international life'],
 'world-cities':['Cities & organizations','🏙','Local venues and social organizations'],
 'world-events':['Public events','🎉','Festivals, competitions and civic life'],
 'world-selected':['Explore selected path','✦','Your path and available actions'],
 'world-chronicle':['World history','▤','Recent developments'],
 'money-overview':['Finances','💰','Cash, debts and net worth'],
 'money-regions':['Regional markets','🌐','Economic conditions and opportunities'],
 'money-investments':['Investments','📈','Global markets and portfolio'],
 'money-property':['Properties','🏠','Property market and real estate'],
 'money-companies':['Businesses','🏢','Companies and business empire'],
 'money-luxury':['Lifestyle & luxury','💎','Shopping, outfits and luxury assets'],
 'money-household':['Family finances','🏡','Household plans and annual statement'],
 'money-empire':['Business empire','🏢','Acquisitions and company strategy'],
 'money-product':['Company management','⚙','Employees, products and owned assets'],
 'money-driving':['Driving & cars','🚗','Driving license, first car and trips'],
 'money-owned':['My possessions','🔑','Vehicles, properties, luxury assets and wardrobe'],
 'money-shopping':['Go shopping','🛍️','Browse vehicles, homes, luxury items and clothing'],
 'money-budget':['Household budget','🧾','Choose your spending plan'],
 'money-bank':['Savings & banking','🏦','Budget, deposits and withdrawals'],
 'money-portfolio':['Portfolio & debt','📊','Investments, repayments and holdings'],
 'money-rental':['Rental & property transactions','🔑','Manage rentals, buy, sell and relocate'],
 'more-profile':['Profile & game modes','✦','Appearance, Alternate Destinies and life records'],
 'more-justice':['Justice & legal history','⚖','Cases, legal consequences and recovery'],
 'more-story':['Life story & legacy','📖','Turning points and long-term memories'],
 'more-collection':['Collection & stats','🏆','Ribbons and lifetime statistics'],
 'more-challenges':['Challenges','🎯','Goals across this life'],
 'more-achievements':['Achievements & legacy','🏅','Unlocks and family legacy'],
 'more-settings':['Settings & saves','⚙','Save slots, sound and new life']
};
export const rootTitles={Life:'Life',People:'Relationships',Work:'Occupation',World:'Activities',Money:'Assets',More:'Game menu'};
export const lifeActivityPages=['life-arcade','life-outings','life-activities','life-school','life-hobbies','life-start','life-ambitions'];
export function relationshipGroup(role){const r=String(role||'').toLowerCase();if(['partner','spouse','wife','husband'].includes(r))return 'Love';if(['father','mother','parent','stepfather','stepmother'].includes(r))return 'Parents';if(['brother','sister','sibling'].includes(r))return 'Siblings';if(['child','son','daughter'].includes(r))return 'Children';if(/grand|uncle|aunt|cousin|niece|nephew|relative/.test(r))return 'Extended family';if(/classmate/.test(r))return 'Classmates';if(/coworker|colleague/.test(r))return 'Coworkers';if(/friend/.test(r))return 'Friends';return 'Other contacts';}
export function groupRelationships(people=[]){const order=['Love','Parents','Siblings','Children','Extended family','Friends','Classmates','Coworkers','Other contacts','In memory'];const groups=new Map(order.map(x=>[x,[]]));for(const p of people)groups.get(p.alive?relationshipGroup(p.role):'In memory').push(p);return order.filter(x=>groups.get(x).length).map(label=>({label,people:groups.get(label)}));}
export function pageParent(tab,section){return tab==='Life'&&section&&section!=='life-journal'?'World':section?tab:'Life';}

export function pageKey(tab,section,person){return tab+':'+(section||'root')+':'+(person||'');}

const iconColors={life:['#E4F1CF','#42692B'],people:['#F9DCE5','#963B64'],work:['#DCE8FC','#315F99'],world:['#E7DEFA','#7250A4'],money:['#F9EAC9','#94651D'],more:['#DCECEB','#216A65']};
export function pageIconColors(id){return iconColors[String(id).split('-')[0]]||iconColors.life;}

// Screen organization only: keep existing routes and availability checks intact.
export const activityGroups=[
 {label:'PLAY & EXPLORE',ids:['life-arcade','world-games','life-outings','life-hobbies','world-events']},
 {label:'EVERYDAY LIFE',ids:['life-activities','life-school','world-driving','world-neighborhood','world-cities']},
 {label:'YOUR NEXT ADVENTURE',ids:['world-paths','life-start','life-ambitions','world-chronicle','world-search']}
];
export function activityMenuGroups(entries){
 const pending=new Map(entries.map(e=>[e.id,e])),groups=[];
 for(const g of activityGroups){const items=g.ids.filter(id=>pending.has(id)).map(id=>{const e=pending.get(id);pending.delete(id);return e;});if(items.length)groups.push({label:g.label,items});}
 if(pending.size)groups.push({label:'MORE ACTIVITIES',items:[...pending.values()]});
 return groups;
}
const activityColors={'life-arcade':['#FBE2A8','#72480C'],'world-games':['#C9DDF9','#244D83'],'life-outings':['#F9D8DF','#91354D'],'life-hobbies':['#E6D9F9','#603A90'],'world-events':['#FBE0C2','#873D13'],'life-activities':['#D4EBD2','#27633E'],'life-school':['#D7E7FF','#2C548A'],'world-neighborhood':['#D8EEE8','#216456'],'world-cities':['#D7E5F0','#34566C'],'world-search':['#E9E2D4','#62533A']};
export const activityIconColors=id=>activityColors[id]||pageIconColors(id);
export function relationshipMood(person){
 if(!person?.alive)return {label:'Remembered',icon:'🕊️',tint:'#E2E6E9',ink:'#47515C'};
 const bond=Math.max(0,Math.min(100,person.bond||0)),rivalry=person.world?.rivalry||0;
 if(rivalry>=60||bond<25)return {label:'Strained',icon:'💔',tint:'#FBE0DD',ink:'#8F3530'};
 if(bond>=80)return {label:'Very close',icon:'💖',tint:'#F8DFEB',ink:'#8B3158'};
 if(bond>=55)return {label:'Getting along',icon:'😊',tint:'#DCF0D9',ink:'#29643D'};
 return {label:'Growing apart',icon:'🌧️',tint:'#E0EAF7',ink:'#345678'};
}

const purposeGroups={
 Work:[
  {label:'YOUR CURRENT LIFE',ids:['work-education','work-team','work-parttime','work-university','work-jobs']},
  {label:'DEVELOP YOUR CAREER',ids:['work-training','work-development','work-chapters','work-projects','work-challenges']},
  {label:'SPECIAL CAREERS',ids:['work-professions','work-specialist']}
 ],
 Money:[
  {label:'EVERYDAY MONEY',ids:['money-overview','money-owned','money-shopping','money-driving','money-bank','money-budget','money-portfolio']},
  {label:'PROPERTY & INVESTMENTS',ids:['money-property','money-rental','money-investments','money-regions']},
  {label:'BUSINESS & LIFESTYLE',ids:['money-companies','money-product','money-empire','money-luxury','money-household']}
 ]
};
export function purposeMenuGroups(tab,entries){
 if(tab==='World')return activityMenuGroups(entries);
 const groups=purposeGroups[tab];if(!groups)return [{label:null,items:entries}];
 const pending=new Map(entries.map(x=>[x.id,x])),out=[];
 for(const g of groups){const items=g.ids.filter(id=>pending.has(id)).map(id=>{const x=pending.get(id);pending.delete(id);return x;});if(items.length)out.push({label:g.label,items});}
 if(pending.size)out.push({label:'MORE OPTIONS',items:[...pending.values()]});return out;
}
// Only hide known unavailable routes, not actions within a valid detail page.
export function routeVisible(id,context={}){
 const {age,job,university,partTime,business}=context;
 if(age===undefined)return true;
 if(id==='work-team')return !!job;
 if(id==='work-university')return !!university;
 if(id==='work-parttime')return !!partTime;
 if(id==='money-product')return !!business;
 if(['money-shopping','money-property','money-regions','money-investments','money-companies','money-empire','work-jobs','work-specialist','work-professions'].includes(id))return age>=18;
 if(['world-driving','money-driving'].includes(id))return age>=16;
 return true;
}
export function nextPageTrail(trail,from,to){
 if(from.tab===to.tab&&from.section===to.section&&from.person===to.person)return trail;
 const last=trail.at(-1),same=(a,b)=>a&&b&&a.tab===b.tab&&a.section===b.section&&a.person===b.person;
 const prior=last&&same(last.to,from)?trail:[];
 return [...prior,{from,to}].slice(-12);
}
export function previousPage(trail,here){
 const last=trail.at(-1);
 if(last&&last.to.tab===here.tab&&last.to.section===here.section&&last.to.person===here.person)return {route:last.from,trail:trail.slice(0,-1)};
 return {route:{tab:here.person?'People':pageParent(here.tab,here.section),section:null,person:null},trail:[]};
}
