// Product launch studio: optional layer on the player's original operating company.
const cap=x=>Math.max(0,Math.min(100,Math.round(x))),int=x=>Number.isSafeInteger(x)&&x>=0;
const pct=x=>int(x)&&x<=100;
const sectors={studio:{name:'Creative studio',rival:'Canvas Works',product:'creative service'},shop:{name:'Neighborhood shop',rival:'Maple Market',product:'retail offering'},service:{name:'Technical services',rival:'Bridgeway Services',product:'technical service'},technology:{name:'Technology company',rival:'Pioneer Systems',product:'technology product'}};
const option=(id,label,cost,quality,appeal,risk)=>({id,label,cost,quality,appeal,risk});
export const launchStages=[
 {name:'Customer research',prompt:'Decide whose needs the next offering should address.',options:[option('interviews','Interview prospective customers',300,9,9,0),option('niche','Study an underserved niche',450,12,5,3),option('trend','Follow a popular trend',150,2,15,12)]},
 {name:'Development',prompt:'Balance customer expectations, quality and delivery cost.',options:[option('prototype','Test a small prototype',500,15,5,0),option('design','Invest in premium design',900,20,6,4),option('speed','Release a lean version',200,5,10,14)]},
 {name:'Market launch',prompt:'A competitor is preparing a similar offering. Choose your response.',options:[option('demonstrate','Demonstrate the product to customers',500,5,14,0),option('value','Offer introductory value pricing',300,2,18,8),option('quiet','Launch through existing customers',150,7,7,0)]}
];
const fresh=()=>({version:1,serial:0,lastStart:null,active:null,records:[],loyalty:50,morale:60,lastStaff:null,lastFeedback:null,successful:0,failed:0});
const state=b=>b.launchLab||fresh(),price=(n,c)=>Math.round(n*c.cost),fmt=n=>'$'+n.toLocaleString('en-US');
const eligible=s=>s.alive&&s.age>=18&&!!sectors[s.business?.sector]&&!(s.justice?.years>0);
export function launchCommands(s,c,maxProducts=10){
 if(!eligible(s))return [];const b=s.business,q=state(b),a=q.active,out=[],put=(key,label,detail,ok)=>out.push({id:'company:lab-'+key,label,detail,enabled:s.actions>0&&!!ok});
 if(!a){put('start','Develop a product in the launch studio','Three decisions after opening research · no guaranteed success',q.lastStart!==s.age&&(b.products||[]).length<maxProducts);}
 else{for(const o of launchStages[a.stage].options){const cost=price(o.cost,c);put(o.id,o.label,fmt(cost)+' expense · '+launchStages[a.stage].name,s.cash>=cost);}put('cancel','Abandon product development','Spent money is not refunded',true);}
 const cost=price(750,c);if((b.employees||0)>0)put('staff','Support and train your employees',fmt(cost)+' expense · improve morale and quality',s.cash>=cost&&q.lastStaff!==s.age);
 put('feedback','Respond to customer feedback', 'Improve loyalty and quality · once per year',q.lastFeedback!==s.age);
 return out;
}
function close(s,b,q,ctx,outcome,score=0,product=null){const a=q.active;q.records=[...q.records,{id:a.id,started:a.started,ended:s.age,outcome,score,spent:a.spent,product,choices:a.choices.slice()}].slice(-16);q.active=null;if(outcome==='launched')q.successful++;if(outcome==='setback')q.failed++;ctx.add(s,outcome==='launched'?'Launched '+product+' after customer testing.':outcome==='setback'?'The product failed its market test; development costs remain spent.':'Product development '+outcome+'.','career');}
export function launchAct(s,id,ctx,c,productNames,hist){const b=s.business;if(!launchCommands({...s,actions:s.actions+1},c,productNames.length).some(o=>o.id===id&&o.enabled))throw Error('Product studio action unavailable.');const q=b.launchLab??=fresh(),key=id.slice('company:lab-'.length),spec=sectors[b.sector];
 if(key==='start'){q.lastStart=s.age;q.active={id:++q.serial,started:s.age,stage:0,quality:cap((b.quality+50)/2),appeal:cap((b.demand+q.loyalty)/2),risk:0,spent:0,choices:[]};ctx.add(s,'Opened research for a new '+spec.product+'.','career');return;}
 if(key==='staff'){ctx.spend(s,price(750,c));q.morale=cap(q.morale+15);b.quality=cap(b.quality+5);q.lastStaff=s.age;ctx.add(s,'Invested in employee training and support.','career');return;}
 if(key==='feedback'){q.loyalty=cap(q.loyalty+8);b.quality=cap(b.quality+3);q.lastFeedback=s.age;ctx.add(s,'Responded to customer feedback.','career');return;}
 if(key==='cancel'){close(s,b,q,ctx,'cancelled');return;}
 const a=q.active,o=launchStages[a.stage].options.find(x=>x.id===key);const cost=price(o.cost,c);ctx.spend(s,cost);a.spent+=cost;a.quality=cap(a.quality+o.quality);a.appeal=cap(a.appeal+o.appeal);a.risk=cap(a.risk+o.risk);a.choices.push({id:o.id,cost});a.stage++;if(a.stage<3)return;
 const score=cap(a.quality*.48+a.appeal*.40+q.loyalty*.12-(b.competition-50)*.18-a.risk*.22+(ctx.rng(s)-.5)*16);
 if(score>=60&&(b.products||[]).length<productNames.length){const name=productNames[b.products.length];b.products.push(name);hist.productsLaunched++;b.demand=cap(b.demand+Math.round(score/10));q.loyalty=cap(q.loyalty+7);b.competition=cap(b.competition+4);close(s,b,q,ctx,'launched',score,name);}
 else{q.loyalty=cap(q.loyalty-4);b.demand=cap(b.demand-3);b.competition=cap(b.competition+5);close(s,b,q,ctx,'setback',score);}
}
export function launchYear(s,ctx){const b=s.business,q=b?.launchLab;if(!q)return 1;if(q.active&&s.age>q.active.started+3)close(s,b,q,ctx,'expired');q.loyalty=cap(q.loyalty+(b.quality>=75?2:b.quality<45?-5:-1));q.morale=cap(q.morale-4-(b.lastProfit<0?3:0));return Math.max(.85,Math.min(1.15,1+(q.loyalty-50)*.002+((b.employees||0)>0?(q.morale-60)*.001:0)));}
export function launchView(s){const b=s.business;if(!b||!sectors[b.sector])return null;const q=state(b),a=q.active;return {...q,active:a?{...a,name:launchStages[a.stage].name,prompt:launchStages[a.stage].prompt}:null,rival:sectors[b.sector].rival,records:q.records.slice(-4).reverse()};}
export function validateLaunch(s){const b=s.business,q=b?.launchLab;if(q===undefined)return true;if(!q||!sectors[b.sector]||q.version!==1||!int(q.serial)||!pct(q.loyalty)||!pct(q.morale)||!int(q.successful)||!int(q.failed)||q.successful+q.failed>q.serial||![q.lastStart,q.lastStaff,q.lastFeedback].every(x=>x===null||int(x)&&x>=18&&x<=s.age)||!Array.isArray(q.records)||q.records.length>16)return false;
 const choices=(list,len)=>Array.isArray(list)&&list.length===len&&list.every((x,i)=>x&&launchStages[i]?.options.some(o=>o.id===x.id)&&int(x.cost));
 const r=q.records.every(x=>x&&int(x.id)&&x.id>0&&x.id<=q.serial&&int(x.started)&&int(x.ended)&&x.started>=18&&x.started<=x.ended&&x.ended<=s.age&&['launched','setback','cancelled','expired'].includes(x.outcome)&&pct(x.score)&&int(x.spent)&&Array.isArray(x.choices)&&x.choices.length<=(['launched','setback'].includes(x.outcome)?3:2)&&choices(x.choices,x.choices.length)&&x.spent===x.choices.reduce((n,c)=>n+c.cost,0)&&(x.outcome==='launched'?x.score>=60&&typeof x.product==='string'&&b.products?.includes(x.product):x.product===null)&&(['launched','setback'].includes(x.outcome)?x.choices.length===3:true));
 const a=q.active;return r&&(a===null||!!a&&int(a.id)&&a.id===q.serial&&int(a.started)&&a.started===q.lastStart&&a.started<=s.age&&a.started>=18&&int(a.stage)&&a.stage<3&&[a.quality,a.appeal,a.risk].every(pct)&&choices(a.choices,a.stage)&&int(a.spent)&&a.spent===a.choices.reduce((n,c)=>n+c.cost,0));
}
