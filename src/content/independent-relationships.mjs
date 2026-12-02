// Independent encounters use the canonical graph and existing adult NPCs.
const cap=x=>Math.max(0,Math.min(100,Math.round(x)));
const hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const key=(a,b)=>[a,b].sort().join('|'),id=p=>'person-'+p.id;
const tag=(s,e,k)=>hash((s.lifeId||s.name)+':'+s.generation+':'+s.age+':'+e.key+':'+k)/4294967296;
const status=e=>e.betrayals>0&&e.trust<42?'betrayed':e.trust>=75&&e.loyalty>=65?'allies':e.trust>=57?'friends':e.trust<=24?'estranged':e.trust<=40?'rivals':'acquaintances';
const kinds=['meeting','collaboration','disagreement','reconciliation','repair-attempt','reconnection'];
const int=n=>Number.isSafeInteger(n)&&n>=0;
const pair=(s,a,b)=>!(s.npcFamilies?.unions||[]).some(u=>['married','player'].includes(u.status)&&u.adults.includes(a.id)&&u.adults.includes(b.id));
function addEvent(s,e,a,b,kind,dt,dl,ctx,n){
 const before=e.trust;e.trust=cap(e.trust+dt);e.loyalty=cap(e.loyalty+dl);e.status=status(e);
 const h=e.independent??={events:[],collaborations:0,reconciliations:0,disagreements:0};
 if(kind==='collaboration')h.collaborations++;if(['reconciliation','reconnection'].includes(kind))h.reconciliations++;if(kind==='disagreement')h.disagreements++;
 const text=a.name+' and '+b.name+' '+({meeting:'got to know each other.',collaboration:'completed a small shared project.',disagreement:'disagreed over a shared decision.',reconciliation:'made progress repairing their relationship.','repair-attempt':'tried to resolve their differences without reaching agreement.',reconnection:'reconnected after a period of distance.'}[kind]);
 h.events.push({generation:s.generation,age:s.age,kind,text:text.slice(0,220),trustChange:e.trust-before});h.events=h.events.slice(-10);
 for(const p of [a,b])if(Number.isFinite(p.world?.joy))p.world.joy=cap(p.world.joy+(dt>0?2:dt<0?-2:0));
 if(kind!=='meeting'&&n.news.filter(x=>x.age===s.age).length<2&&!n.news.some(x=>x.text===text&&x.age<=s.age&&s.age-x.age<6)){const record={age:s.age,text,kind:e.status,between:[e.a,e.b]};n.news.push(record);n.news=n.news.slice(-55);n.lastEvent=record;s.world.news??=[];s.world.news.push({age:s.age,text,domain:'relationships'});s.world.news=s.world.news.slice(-32);ctx.add(s,text,'world','I learned that '+text);}
}
export function independentRelationshipYear(s,n,ctx,touched=new Set()){
 if(s.age<18||!s.alive||n.edges.some(e=>{const x=e.independent?.events.at(-1);return x?.generation===s.generation&&x.age===s.age;}))return;
 const people=s.people.filter(p=>p.alive&&p.age>=18&&p.world).sort((a,b)=>b.bond-a.bond||a.id-b.id).slice(0,24),byId=new Map(people.map(p=>[id(p),p]));
 if(s.age%3===0&&n.edges.length<64){
  const existing=new Set(n.edges.map(e=>e.key));let c=null,best=Infinity;for(let i=0;i<people.length;i++)for(let j=i+1;j<people.length;j++){
   const a=people[i],b=people[j],k=key(id(a),id(b));if(existing.has(k)||!pair(s,a,b))continue;const candidate={a,b,key:k},rank=tag(s,candidate,'new');if(rank<best||rank===best&&k.localeCompare(c.key)<0){c=candidate;best=rank;}}
  if(c){const e={key:c.key,a:id(c.a),b:id(c.b),firstMetAge:s.age,trust:45,loyalty:45,status:'acquaintances',betrayals:0,years:0,memories:[]};n.edges.push(e);addEvent(s,e,c.a,c.b,'meeting',5,2,ctx,n);}
 }
 const eligible=n.edges.filter(e=>{const a=byId.get(e.a),b=byId.get(e.b),last=e.independent?.events.at(-1);return !touched.has(e.key)&&a&&b&&a!==b&&pair(s,a,b)&&(!last||last.generation!==s.generation||s.age-last.age>=2);});
 eligible.sort((a,b)=>tag(s,a,'schedule')-tag(s,b,'schedule')||a.key.localeCompare(b.key));
 for(const e of eligible.slice(0,2)){const a=byId.get(e.a),b=byId.get(e.b),r=tag(s,e,'event'),supportive=[a,b].filter(p=>p.world.personality==='Supportive').length,competitive=[a,b].filter(p=>p.world.personality==='Competitive').length;
  if(e.trust<=40){if(r<.45+supportive*.1)addEvent(s,e,a,b,e.status==='estranged'?'reconnection':'reconciliation',12,7,ctx,n);else addEvent(s,e,a,b,'repair-attempt',0,-2,ctx,n);}
  else if(r<.18+competitive*.08)addEvent(s,e,a,b,'disagreement',-10,-7,ctx,n);
  else if(e.trust>=57&&r<.78)addEvent(s,e,a,b,'collaboration',8,6,ctx,n);
  else addEvent(s,e,a,b,'meeting',4,3,ctx,n);
 }
}
export function validIndependentEdges(edges){return edges.every(e=>{if(!e)return false;const h=e.independent;if(h===undefined)return true;if(!h||!/^person-\d+$/.test(e.a)||!/^person-\d+$/.test(e.b)||e.a===e.b||!['collaborations','reconciliations','disagreements'].every(k=>int(h[k]))||!Array.isArray(h.events)||h.events.length<1||h.events.length>10)return false;return h.events.every((x,i)=>x&&int(x.generation)&&x.generation>=1&&int(x.age)&&x.age<=110&&kinds.includes(x.kind)&&typeof x.text==='string'&&x.text.length<=220&&Number.isInteger(x.trustChange)&&Math.abs(x.trustChange)<=12&&(i===0||x.generation>h.events[i-1].generation||x.generation===h.events[i-1].generation&&x.age-h.events[i-1].age>=2));});}
