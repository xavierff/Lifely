// Independent inter-household assistance. Transfers only use real NPC cash.
// Family loans are informal, interest-free, and tracked separately from ordinary NPC debt.
const fresh=()=>({version:1,lastYear:null,serial:0,active:[],history:[],grants:0,loans:0,repaid:0,defaults:0});
const int=n=>Number.isSafeInteger(n)&&n>=0,positive=n=>int(n)&&n>0,cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const member=(s,id)=>s.people.find(p=>p.id===id&&p.alive&&p.age>=18&&p.world&&p.role!=='partner');
const pair=(a,b)=>[a,b].sort((x,y)=>x-y).join(':');
const link=(q,a,b)=>q.links.find(l=>pair(...l.ids)===pair(a,b));
const cash=p=>Math.max(0,Math.floor(p.world.cash));
function log(q,m,year,kind,row,amount,ctx,s){m.history.push({id:++m.serial,year,kind,from:row.from,to:row.to,households:row.households.slice(),amount});m.history=m.history.slice(-32);const a=member(s,row.from),b=member(s,row.to);if((a?.bond||0)>=55||(b?.bond||0)>=55)ctx.add(s,(a?.name||'A former acquaintance')+' / '+(b?.name||'a former acquaintance')+': family assistance '+kind+'.','people');}
export function familySupportYear(s,q,year,roll,ctx){
 if(!q.support&&!q.links.length)return;
 const m=q.support??=fresh();if(m.lastYear===year)return;m.lastYear=year;
 const scale=ctx.country(s).cost,reserve=Math.max(1000,Math.round(3500*scale)),limit=Math.max(1000,Math.round(3000*scale));
 for(const loan of m.active.slice()){
  const a=member(s,loan.from),b=member(s,loan.to),l=link(q,...loan.households);
  // The player's successor never inherits a hidden NPC loan. Close instead of touching player funds.
  if(!a||!b){m.active=m.active.filter(x=>x.id!==loan.id);log(q,m,year,'closed',loan,loan.remaining,ctx,s);continue;}
  if(year<loan.due)continue;
  const n=Math.min(loan.remaining,Math.max(0,cash(b)-reserve));
  if(n){b.world.cash-=n;a.world.cash+=n;loan.remaining-=n;log(q,m,year,'repayment',loan,n,ctx,s);}
  if(!loan.remaining){m.repaid++;m.active=m.active.filter(x=>x.id!==loan.id);if(l)l.affinity=cap(l.affinity+8);log(q,m,year,'repaid',loan,loan.amount,ctx,s);}
  else if(year>=loan.due+2){m.defaults++;m.active=m.active.filter(x=>x.id!==loan.id);if(l)l.affinity=cap(l.affinity-18);log(q,m,year,'default',loan,loan.remaining,ctx,s);}
 }
 // One new offer a year, only between existing independently married households.
 for(const l of q.links.slice().sort((a,b)=>b.affinity-a.affinity||pair(...a.ids).localeCompare(pair(...b.ids)))){
  if(l.affinity<60||m.active.length>=12||m.active.some(x=>pair(...x.households)===pair(...l.ids))||m.history.some(x=>['grant','loan','default','repaid','closed'].includes(x.kind)&&pair(...x.households)===pair(...l.ids)&&year-x.year<4))continue;
  const us=l.ids.map(id=>q.unions.find(u=>u.id===id&&u.status==='married'));if(us.some(u=>!u))continue;
  const people=us.map(u=>u.adults.map(id=>member(s,id)).filter(Boolean));if(people.some(p=>!p.length))continue;
  const directions=[0,1].map(i=>({a:people[i].slice().sort((a,b)=>cash(b)-cash(a)||a.id-b.id)[0],b:people[1-i].slice().sort((a,b)=>cash(a)-cash(b)||a.id-b.id)[0],i})).filter(x=>cash(x.a)>=reserve+limit*2&&cash(x.b)<reserve/2&&(x.b.world.debt>=limit||us[1-x.i].children.some(id=>s.people.some(p=>p.id===id&&p.alive&&p.age<18)))).sort((x,y)=>cash(y.a)-cash(x.a)||x.a.id-y.a.id);
  if(!directions.length||roll(pair(...l.ids),'family-support')>=.16)continue;
  const {a,b,i}=directions[0],n=Math.min(limit,Math.max(0,cash(a)-reserve));if(!n)continue;
  const row={from:a.id,to:b.id,households:[us[i].id,us[1-i].id]};
  a.world.cash-=n;b.world.cash+=n;
  if(l.affinity>=85&&roll(pair(...l.ids),'family-gift')<.5){m.grants++;l.affinity=cap(l.affinity+5);log(q,m,year,'grant',row,n,ctx,s);}
  else{m.loans++;const loan={...row,id:m.serial+1,amount:n,remaining:n,opened:year,due:year+2};m.active.push(loan);log(q,m,year,'loan',row,n,ctx,s);}
  break;
 }
}
export function closePlayerFamilyLoans(q,playerId,year){
 const m=q.support;if(!m)return;for(const loan of m.active.filter(x=>x.from===playerId||x.to===playerId)){m.active=m.active.filter(x=>x.id!==loan.id);m.history.push({id:++m.serial,year,kind:'closed',from:loan.from,to:loan.to,households:loan.households.slice(),amount:loan.remaining});}m.history=m.history.slice(-32);
}
export function familySupportView(q,name){const m=q.support||fresh();return {grants:m.grants,loans:m.loans,repaid:m.repaid,defaults:m.defaults,active:m.active.map(x=>({...x,lender:name(x.from),borrower:name(x.to)})),history:m.history.slice(-6).reverse().map(x=>({...x,lender:name(x.from),borrower:name(x.to)}))};}
export function validateFamilySupport(s,q,find){
 const m=q.support;if(m===undefined)return true;if(!m||m.version!==1||!(m.lastYear===null||int(m.lastYear))||!['serial','grants','loans','repaid','defaults'].every(k=>int(m[k]))||m.repaid+m.defaults>m.loans||!Array.isArray(m.active)||m.active.length>12||!Array.isArray(m.history)||m.history.length>32)return false;
 const row=x=>!!x&&positive(x.id)&&x.id<=m.serial&&positive(x.from)&&positive(x.to)&&x.from!==x.to&&!!find(s,x.from)&&!!find(s,x.to)&&Array.isArray(x.households)&&x.households.length===2&&x.households[0]!==x.households[1]&&x.households.every(id=>q.unions.some(u=>u.id===id))&&positive(x.amount)&&q.unions.find(u=>u.id===x.households[0]).adults.includes(x.from)&&q.unions.find(u=>u.id===x.households[1]).adults.includes(x.to);
 return new Set(m.active.map(x=>x.id)).size===m.active.length&&new Set(m.active.map(x=>pair(...x.households))).size===m.active.length&&m.active.every(x=>row(x)&&positive(x.remaining)&&x.remaining<=x.amount&&int(x.opened)&&x.due===x.opened+2&&x.from!==q.society?.playerId&&x.to!==q.society?.playerId)&&new Set(m.history.map(x=>x.id)).size===m.history.length&&m.history.every(x=>row(x)&&int(x.year)&&['grant','loan','repayment','repaid','default','closed'].includes(x.kind));
}
