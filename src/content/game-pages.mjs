export const pageLabels={
 'life-start':['Personal goals','✦','Identity, story focus and opportunities'],
 'life-activities':['Everyday activities','☀','Health, hobbies and everyday choices'],
 'life-arcade':['Arcade & mini-games','🎮','Choose a game, beat your score and earn rewards'],
 'life-school':['School life','▤','Classmates and school memories'],
 'life-outings':['Outings & stories','🎈','Experiences, ongoing stories and world updates'],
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
 'work-education':['Education & occupation','🎓','Your current path and qualifications'],
 'work-chapters':['Career goals','★','Plan your next professional chapter'],
 'work-specialist':['Specialist careers','🏅','Professional roles and opportunities'],
 'work-projects':['Career projects','🎬','Interactive projects and consequences'],
 'work-development':['Career development','📚','Study, skills, professions and retirement'],
 'work-professions':['Special professions','🎭','Contracts, careers and professional roles'],
 'work-challenges':['Career challenges','🎯','Play skill-based challenges'],
 'work-training':['Training & retirement','📚','Study, improve skills and manage employment'],
 'work-jobs':['Find a job','💼','Browse available careers'],
 'world-search':['Find an activity','⌕','Search every available activity, job or relationship action'],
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
 'money-owned':['Owned assets','🔑','See your possessions'],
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
