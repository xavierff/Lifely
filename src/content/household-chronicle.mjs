// Persistent household histories use actual people and the existing absolute world clock.
// No additional characters, player expenses, or calls to the player RNG.
const cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const int=n=>Number.isSafeInteger(n)&&n>=0;
const live=(s,id)=>s.people.find(p=>p.id===id&&p.alive);
const kinds=['repair','repair-setback','job-change','job-start','job-end','school-age','teenager','adulthood','new-child','relationship-strain','relationship-recovery','divorced','widowed','separated'];
const limit=16;
function add(h,year,kind,text,ids=[]){
 h.events.push({year,kind,text:String(text).slice(0,240),ids:[...new Set(ids)]});h.events=h.events.slice(-limit);
}
function initial(u,year){return {lastYear:null,bond:u.bond,status:u.status,adults:[],children:[],events:[],repairs:0,attempts:0};}
const state=(u,year)=>u.chronicle??=initial(u,year);
const job=p=>Number.isSafeInteger(p?.world?.job)&&p.world.job>=0?p.world.job:null;
const occupation=(ctx,id)=>ctx.careers?.find(j=>j.id===id)?.title||'another occupation';
export function householdRepair(s,u,year,roll,ctx){
 if(u.status!=='married'||u.bond>55||year-u.startedAge<2)return;
 const adults=u.adults.map(id=>live(s,id));if(adults.some(p=>!p))return;
 const h=state(u,year);if(h.lastRepair===year||h.lastRepair!=null&&year-h.lastRepair<2)return;
 const stressed=adults.some(p=>(p.world?.debt||0)>30000*ctx.country(s).cost);
 const cooperative=adults.filter(p=>p.world?.personality==='Supportive').length;
 if(roll(u.id,'household-repair-attempt')>=.28+cooperative*.07)return;
 h.lastRepair=year;h.attempts++;
 const before=u.bond,success=roll(u.id,'household-repair-outcome')<.58+cooperative*.08-(stressed?.18:0);
 u.bond=cap(before+(success?8:-2));if(success)h.repairs++;
 add(h,year,success?'repair':'repair-setback',u.names.join(' & ')+(success?' made time to rebuild their relationship.':' tried to resolve their disagreements, but the effort remained difficult.'),u.adults);
}
export function householdChronicleYear(s,u,year,ctx){
 // A converted player household is no longer simulated independently.
 if(u.status==='player')return;
 const h=state(u,year);if(h.lastYear===year)return;
 const adultRows=u.adults.map(id=>live(s,id)).filter(Boolean).map(p=>({id:p.id,job:job(p)}));
 const childRows=u.children.map(id=>live(s,id)).filter(Boolean).map(p=>({id:p.id,age:p.age}));
 if(h.lastYear!==null){
  if(h.status!==u.status&&['divorced','widowed','separated'].includes(u.status))add(h,year,u.status,u.names.join(' & ')+(u.status==='divorced'?' ended their marriage.':u.status==='widowed'?' experienced a bereavement.':' separated.'),u.adults);
  if(u.status==='married'){
   if(h.bond>=35&&u.bond<35)add(h,year,'relationship-strain',u.names.join(' & ')+' entered a strained period.',u.adults);
   if(h.bond<55&&u.bond>=55)add(h,year,'relationship-recovery',u.names.join(' & ')+' rebuilt some stability in their relationship.',u.adults);
   for(const row of adultRows){const prev=h.adults.find(x=>x.id===row.id),p=live(s,row.id);if(!prev||prev.job===row.job)continue;const kind=row.job===null?'job-end':prev.job===null?'job-start':'job-change';add(h,year,kind,p.name+(row.job===null?' was no longer employed.':' began working as '+occupation(ctx,row.job)+'.'),[p.id]);}
  }
  // Children can still grow up after their parents separate.
  for(const row of childRows){const prev=h.children.find(x=>x.id===row.id),p=live(s,row.id);if(!prev){if(row.age===0)add(h,year,'new-child',p.name+' joined the household as a newborn.',[p.id]);continue;}
   for(const [age,kind,text] of [[6,'school-age',' reached school age.'],[13,'teenager',' entered the teenage years.'],[18,'adulthood',' reached adulthood.']])if(prev.age<age&&row.age>=age)add(h,year,kind,p.name+text,[p.id]);
  }
 }
 h.lastYear=year;h.bond=u.bond;h.status=u.status;h.adults=adultRows;h.children=childRows;
}
export function householdChronicleView(u){const h=u.chronicle;return h?{attempts:h.attempts,repairs:h.repairs,events:h.events.slice().reverse()}:null;}
export function validateHouseholdChronicle(u){
 const h=u.chronicle;if(h===undefined)return true;
 const allowed=[...u.adults,...u.children],unique=a=>new Set(a.map(x=>x.id)).size===a.length;
 return !!h&&(h.lastYear===null||int(h.lastYear)&&h.lastYear>=u.startedAge)&&int(h.bond)&&h.bond<=100&&['married','divorced','widowed','separated','player'].includes(h.status)&&int(h.repairs)&&int(h.attempts)&&h.repairs<=h.attempts&&(h.lastRepair===undefined||int(h.lastRepair)&&h.lastRepair>=u.startedAge&&(h.lastYear===null||h.lastRepair<=h.lastYear))&&Array.isArray(h.adults)&&h.adults.length<=2&&unique(h.adults)&&h.adults.every(x=>x&&u.adults.includes(x.id)&&(x.job===null||int(x.job)))&&Array.isArray(h.children)&&h.children.length<=3&&unique(h.children)&&h.children.every(x=>x&&u.children.includes(x.id)&&int(x.age))&&Array.isArray(h.events)&&h.events.length<=limit&&h.events.every((x,i)=>x&&int(x.year)&&x.year>=u.startedAge&&(h.lastYear===null||x.year<=h.lastYear)&&(i===0||x.year>=h.events[i-1].year)&&kinds.includes(x.kind)&&typeof x.text==='string'&&x.text.length<=240&&Array.isArray(x.ids)&&x.ids.length<=3&&new Set(x.ids).size===x.ids.length&&x.ids.every(id=>allowed.includes(id)));
}
