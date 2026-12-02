import {currentLifeMemories} from './long-reunions.mjs';
import {attachNpcSource,validNpcOfferSource} from './npc-opportunity-sources.mjs';
// Optional history-driven offers. Separate from mandatory events; no RNG stream changes.
const int=n=>Number.isSafeInteger(n)&&n>=0,hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return(h>>>0)/4294967296;};
const defs={
 referral:{title:'An unexpected job referral',detail:'A contact recommended you for a qualified role. Consider a real career change.'},
 order:{title:'A surprise business order',detail:'A buyer wants a short production run. You cover its operating cost, and payment depends on delivery quality.'},
 commission:{title:'An unexpected creative commission',detail:'A client offers paid short-form creative work outside your usual release schedule.'},
 coaching:{title:'An invitation to coach',detail:'A local team wants an experienced athlete to share what they learned.'},
 reunion:{title:'A familiar name returns',detail:'Someone you have spent time with wants to reconnect. Your shared past matters.'},
 comeback:{title:'A second creative chance',detail:'After a failed release, a small workshop offers a fresh perspective on your craft.'},
 archive:{title:'Tell the next generation',detail:'A relative wants to preserve your experiences for the family archive.'}
};
export const opportunityTypes=Object.keys(defs);
const fresh=()=>({version:1,serial:0,lastOffer:null,lastYear:null,active:null,records:[],legacy:[]}),state=s=>s.dynamicOpportunities||fresh();
const adult=s=>s.alive&&s.age>=18&&s.age<110&&!s.justice?.years&&!s.justice?.case;
const person=(s,id)=>s.people.find(p=>p.id===id&&p.alive);
const jobOK=(s,j)=>!!j&&s.age>=18&&!s.retired&&!s.business&&!s.profession&&s.job?.id!==j.id&&s.education>=j.education&&s.stats.knowledge>=j.knowledge;
const recentVisit=(s,p)=>currentLifeMemories(s,p).some(m=>m.age>=s.age-8&&/spent time|gift|visit/i.test(m.text));
const pay=(n,c)=>Math.round(n*c.salary),cost=(n,c)=>Math.round(n*c.cost);
function candidates(s,ctx,c){
 const out=[],add=(type,extra={})=>out.push({type,context:'',personId:null,personName:null,jobId:null,cost:0,gross:0,...extra});
 const contacts=s.people.filter(p=>p.alive&&p.bond>=70&&p.age>=18).sort((a,b)=>b.bond-a.bond||a.id-b.id),friend=contacts.find(p=>p.role==='friend'&&recentVisit(s,p)),relative=contacts.find(p=>['child','sibling','partner'].includes(p.role)),contact=contacts[0];
 const job=ctx.careers.filter(j=>jobOK(s,j)&&(!s.job||j.salary>ctx.careers[s.job.id].salary)).sort((a,b)=>b.salary-a.salary||a.id-b.id)[0];
 if(contact&&job&&s.stats.reputation>=50)add('referral',{personId:contact.id,personName:contact.name,jobId:job.id,context:job.title});
 if(s.business&&s.business.quality>=65&&s.cash>=cost(1000,c))add('order',{context:s.business.sector,cost:cost(1000,c),gross:pay(2600,c)});
 const e=s.world?.entertainment,t=s.world?.sports;
 if(e?.path&&e.releases>=2&&s.stats.creativity>=65)add('commission',{context:e.path,cost:cost(350,c),gross:pay(1800,c)});
 if(t?.wins>=3&&s.age>=25)add('coaching',{context:t.sport||'Former competitive athlete',gross:pay(850,c)});
 if(friend)add('reunion',{personId:friend.id,personName:friend.name});
 const last=s.creativeProductions?.records?.at(-1);
 if(e?.path&&last?.success===false&&last.age>=s.age-3&&({film:'Film director',record:'Recording musician',role:'Film actor'})[last.type]===e.path)add('comeback',{context:e.path});
 if(s.age>=60&&relative)add('archive',{personId:relative.id,personName:relative.name});
 return attachNpcSource(s,out,ctx.careers,jobOK);
}
function validNow(s,a,careers){if(!adult(s)||s.age>a.due)return false;if(a.personId!==null&&!person(s,a.personId))return false;
 if(a.type==='referral')return jobOK(s,careers[a.jobId]);
 if(a.type==='order')return s.business?.sector===a.context;
 if(a.type==='commission'||a.type==='comeback')return s.world?.entertainment?.path===a.context;
 return true;
}
function close(s,q,status,ctx,extra={}){const a=q.active;if(!a)return;q.records.push({id:a.id,type:a.type,age:s.age,offered:a.offered,context:a.context,personName:a.personName,...(a.source?{source:a.source,personId:a.personId}:{}),status,net:0,...extra});q.records=q.records.slice(-24);q.active=null;ctx.add(s,defs[a.type].title+' · '+status+'.','story',defs[a.type].title+': '+(status==='declined'?'I declined the offer.':status==='alternative'?'I chose an alternative response.':status==='expired'?'I let the offer expire.':status==='withdrawn'?'The offer was withdrawn.':status==='unfinished'?'The offer remained unfinished.':status==='accepted'?'I accepted the offer.':'The recorded outcome was '+status+'.')+(extra.net!==undefined?' The net financial result was '+(extra.net<0?'a loss of $':'$')+Math.abs(extra.net).toLocaleString('en-US')+'.':''));}
export function opportunityRefresh(s,ctx){const q=s.dynamicOpportunities,a=q?.active;if(!a)return;if(!s.alive)close(s,q,'unfinished',ctx);else if(s.age>a.due)close(s,q,'expired',ctx);else if(!validNow(s,a,ctx.careers)&&adult(s))close(s,q,'withdrawn',ctx);}
export function opportunityYear(s,ctx,c){if(!adult(s))return;const q=s.dynamicOpportunities??=fresh();if(q.lastYear===s.age)return;q.lastYear=s.age;opportunityRefresh(s,ctx);if(q.active||q.lastOffer!==null&&s.age-q.lastOffer<3)return;
 const options=candidates(s,ctx,c).filter(x=>!q.records.some(r=>r.type===x.type&&s.age-r.offered<6));if(!options.length)return;
 const roll=ctx.roll||((key)=>hash(s.lifeId+':'+s.rng+':'+s.age+':opportunity:'+key));if(roll('offer')>=.34)return;
 const a=options[Math.min(options.length-1,Math.floor(roll('type')*options.length))];q.lastOffer=s.age;q.active={...a,id:++q.serial,offered:s.age,due:Math.min(109,s.age+1),seed:Math.floor(roll('result')*4294967295)>>>0};ctx.add(s,'New opportunity: '+defs[a.type].title+'.','story',defs[a.type].title+'. '+(a.personName?'The opportunity came through '+a.personName+'. ':'')+(a.source?'Their recent milestone: '+a.source.text+' ':'')+(a.context?'It related to '+a.context+'. ': '')+'I had until age '+q.active.due+' to consider it.');
}
const labels={referral:['Accept the position','Thank the contact and stay on your current path'],order:['Fulfill the order','Discuss a smaller future order'],commission:['Complete the commission','Ask for feedback instead'],coaching:['Run the paid coaching clinic','Mentor informally'],reunion:['Meet and reminisce','Send a thoughtful message'],comeback:['Attend the workshop','Reflect on the setback independently'],archive:['Record your family story','Share one important memory']};
export function opportunityCommands(s,ctx){const a=state(s).active;if(!a||!validNow(s,a,ctx.careers))return [];const l=labels[a.type];return [{id:'opportunity:accept',label:l[0],detail:(a.cost?'Cost $'+a.cost.toLocaleString('en-US')+' · ':'')+(a.gross?'Potential receipt $'+a.gross.toLocaleString('en-US')+' · ':'')+'One activity',enabled:s.actions>0&&s.cash>=a.cost},{id:'opportunity:alternative',label:l[1],detail:'No fee · one activity · different outcome',enabled:s.actions>0},{id:'opportunity:decline',label:'Decline opportunity',detail:'One activity; you may also let the offer expire',enabled:s.actions>0}];}
export function opportunityAct(s,id,ctx){const q=s.dynamicOpportunities,a=q?.active;if(!a||!opportunityCommands({...s,actions:s.actions+1},ctx).some(c=>c.id===id&&c.enabled))throw Error('Opportunity unavailable.');if(id==='opportunity:decline'){close(s,q,'declined',ctx);return null;}
 const p=a.personId===null?null:person(s,a.personId),accept=id==='opportunity:accept';
 if(!accept){if(p)ctx.bond(s,p,3,'Kept in touch after an opportunity');ctx.change(s,'knowledge',2);close(s,q,'alternative',ctx);return null;}
 if(a.type==='referral'){if(p)ctx.bond(s,p,5,'Accepted a career referral');const job=a.jobId;close(s,q,'accepted',ctx);return job;}
 if(a.cost)ctx.spend(s,a.cost);
 let gross=a.gross,status='accepted';
 if(a.type==='order'){const chance=Math.min(.92,.30+s.business.quality*.006);if(hash(a.seed+':delivery')>=chance){gross=0;status='setback';ctx.change(s,'stress',4);s.business.demand=Math.max(0,(s.business.demand??50)-4);}else{s.business.demand=Math.min(100,(s.business.demand??50)+5);ctx.change(s,'reputation',3);}}
 if(a.type==='commission'){ctx.change(s,'creativity',3);ctx.change(s,'stress',2);}
 if(a.type==='coaching'){ctx.change(s,'confidence',4);ctx.change(s,'social',2);}
 if(a.type==='reunion'&&p){ctx.bond(s,p,10,'Reconnected through a surprise invitation');ctx.change(s,'happiness',4);}
 if(a.type==='comeback'){ctx.change(s,'creativity',4);ctx.change(s,'confidence',4);ctx.change(s,'stress',-3);}
 if(a.type==='archive'&&p){ctx.bond(s,p,8,'Recorded a family story together');ctx.change(s,'happiness',5);}
 s.cash+=gross;close(s,q,status,ctx,{net:gross-a.cost});return null;
}
export function opportunityView(s,ctx){const q=state(s),a=q.active;return {active:a?{...a,...defs[a.type],available:validNow(s,a,ctx.careers)}:null,records:q.records.slice(-5).reverse().map(r=>({...r,title:defs[r.type].title})),legacy:q.legacy};}
export function inheritOpportunities(n,s){if(!s.dynamicOpportunities)return;const q=state(s);n.dynamicOpportunities=fresh();n.dynamicOpportunities.legacy=[...q.legacy,...q.records.filter(r=>r.status==='accepted'&&['archive','reunion','comeback'].includes(r.type)).slice(-5).map(r=>({name:s.name,type:r.type,title:defs[r.type].title,age:r.age}))].slice(-20);}
export function validateOpportunities(s,careers){const q=s.dynamicOpportunities;if(q===undefined)return true;const a=q?.active;if(!q||q.version!==1||!int(q.serial)||!['lastOffer','lastYear'].every(k=>q[k]===null||int(q[k])&&q[k]<=s.age)||!Array.isArray(q.records)||q.records.length>24||!Array.isArray(q.legacy)||q.legacy.length>20)return false;
 if(a&&(!validNpcOfferSource(a)||!defs[a.type]||!int(a.id)||a.id>q.serial||!int(a.offered)||a.offered>s.age||!int(a.due)||a.due!==Math.min(109,a.offered+1)||!int(a.seed)||a.seed>4294967295||!int(a.cost)||!int(a.gross)||typeof a.context!=='string'||!(a.personId===null&&a.personName===null||int(a.personId)&&typeof a.personName==='string'&&s.people.some(p=>p.id===a.personId))||(a.type==='referral'?!int(a.jobId)||!careers[a.jobId]:a.jobId!==null)))return false;
 return q.records.every(r=>r&&validNpcOfferSource(r)&&defs[r.type]&&int(r.id)&&r.id<=q.serial&&int(r.age)&&r.age<=s.age&&int(r.offered)&&r.offered<=r.age&&typeof r.context==='string'&&(r.personName===null||typeof r.personName==='string')&&['accepted','alternative','declined','setback','expired','withdrawn','unfinished'].includes(r.status)&&Number.isSafeInteger(r.net))&&q.legacy.every(r=>r&&defs[r.type]&&typeof r.name==='string'&&typeof r.title==='string'&&int(r.age));
}
