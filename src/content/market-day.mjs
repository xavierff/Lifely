// A five-stage simulated shop. The ledger is replayed from saved choices, never from player cash.
export const marketDayGame={id:'business-market-day',name:'Market day',age:18,stat:'knowledge',kind:'market-day',group:'business',goal:'Buy inventory, set prices, choose a campaign, negotiate supply and close the shop with the highest possible cash.'};
const hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const initial=()=>({cash:100,stock:0,receipts:0,expenses:0,unitsSold:0});
function move(q,{receive=0,spend=0,stock=0,sold=0}){return {cash:q.cash+receive-spend,stock:q.stock+stock,receipts:q.receipts+receive,expenses:q.expenses+spend,unitsSold:q.unitsSold+sold};}
function stage(a,r,q){
 const rnd=(salt,n)=>hash(a.seed+':market:'+salt)%n;
 const cost=3+rnd('unit-cost',3),demand=5+rnd('demand',4),order=3+rnd('order',4),fee=5+rnd('fee',7);
 const cell=(label,detail,score,tie,next)=>({label,detail,score,tie,next});
 let title,prompt,clues,cells;
 if(r===0){
  title='Stock the shelves';prompt='Choose the batch with the most projected cash after fulfilling confirmed demand at the reference price. Unsold stock has no cash value yet.';
  clues=['Supplier: '+cost+' credits/unit','Confirmed demand: '+demand,'Reference selling price: '+(cost+4)];
  cells=[demand-2,demand,demand+2].map(n=>cell(n+' units','Pay '+n*cost+' credits',Math.min(n,demand)*(cost+4)-n*cost,-n,move(q,{spend:n*cost,stock:n})));
 }else if(r===1){
  title='Open the shop';prompt='Choose the price that produces the largest sales receipts from available stock. If tied, sell more units.';
  clues=['Available stock: '+q.stock,'Estimated orders at each price are shown below.'];
  cells=[{p:cost+2,d:demand+2},{p:cost+4,d:demand},{p:cost+6,d:demand-2}].map(x=>{const n=Math.min(q.stock,x.d);return cell(x.p+' credits','Demand '+x.d+' units',n*x.p,n,move(q,{receive:n*x.p,stock:-n,sold:n}));});
 }else if(r===2){
  const margin=2+a.level;
  title='Run a marketing campaign';prompt='Maximize campaign profit. Each new order is purchased from the supplier and sold immediately; subtract campaign cost. If tied, choose the cheaper campaign.';
  clues=['Profit per extra order before marketing: '+margin+' credits','Unit cost: '+cost+' credits'];
  cells=[{n:1,f:0,name:'Word of mouth'},{n:3,f:4,name:'Local promotion'},{n:5,f:9,name:'Larger campaign'}].map(x=>cell(x.name,x.n+' extra orders · fee '+x.f,x.n*margin-x.f,-x.f,move(q,{receive:x.n*(cost+margin),spend:x.n*cost+x.f,sold:x.n})));
 }else if(r===3){
  title='Negotiate your supplier contract';prompt='Buy the same confirmed batch from the supplier with the lowest total cost. If tied, choose the lower delivery fee.';
  clues=['New confirmed order: '+order+' units','All offers have equal quality and delivery time.'];
  cells=[{p:cost,f:3,name:'Supplier A'},{p:cost+1,f:0,name:'Supplier B'},{p:cost-1,f:fee,name:'Supplier C'}].map(x=>cell(x.name,x.p+'/unit + '+x.f+' delivery',-(x.p*order+x.f),-x.f,move(q,{spend:x.p*order+x.f,stock:order})));
 }else{
  title='Close the market';prompt='Sell ALL remaining units to the channel with the highest net receipts after its fee. If tied, choose the lower fee.';
  clues=['Stock to clear: '+q.stock,'Every channel will buy the entire remaining batch.'];
  cells=[{p:cost+3,f:0,name:'Direct buyers'},{p:cost+2,f:0,name:'Wholesale'},{p:cost+5,f:fee+2,name:'Premium outlet'}].map(x=>cell(x.name,x.p+'/unit · fee '+x.f,x.p*q.stock-x.f,-x.f,move(q,{receive:x.p*q.stock,spend:x.f,stock:-q.stock,sold:q.stock})));
 }
 const best=cells.slice().sort((x,y)=>y.score-x.score||y.tie-x.tie)[0],offset=rnd('order-'+r,3);
 const ordered=cells.slice(offset).concat(cells.slice(0,offset));
 return {title,prompt,clues,visual:'market-day',ledger:{...q},cells:ordered.map((x,i)=>({label:x.label,detail:x.detail,value:['A','B','C'][i],points:x===best?3:0,next:x.next}))};
}
export function marketDayLedger(a){let q=initial();for(let i=0;i<a.results.length;i++){const choice=a.results[i].choice,b=stage(a,i,q);q=b.cells[choice].next;}return q;}
export function marketDayBoard(a){return stage(a,a.round,marketDayLedger(a));}
export function marketDayResult(a){const q=marketDayLedger(a);return {...q,profit:q.cash-100};}
export function validMarketDayResult(r){if(r.marketDay===undefined)return r.game!==marketDayGame.id;const q=r.marketDay;return r.game===marketDayGame.id&&q&&['cash','stock','receipts','expenses','unitsSold'].every(k=>Number.isSafeInteger(q[k])&&q[k]>=0&&q[k]<=1000)&&q.stock===0&&q.cash===100+q.receipts-q.expenses&&q.profit===q.cash-100;}
export function marketDayBenefit(s,won){if(!won||!s.business)return false;const b=s.business;b.quality=Math.min(100,b.quality+2);b.demand=Math.min(100,(b.demand??50)+3);return true;}
