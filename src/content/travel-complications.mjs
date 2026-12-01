// Optional, bounded travel decisions on the existing annual activity clock.
// Charges are additional to the original trip expense and only applied when selected.
const catalog={
 delay:{title:'Unexpected transport delay',prompt:'My planned transport was delayed, leaving me with a choice about the rest of my itinerary.',choices:[
 {id:'wait',label:'Wait for the next departure',cost:0,changes:{stress:3},text:'I waited for the next departure and adjusted my itinerary.'},
 {id:'reroute',label:'Arrange alternative transport',cost:65,changes:{confidence:2,stress:-2},text:'I arranged alternative transport and continued the trip.'},
 {id:'explore',label:'Explore nearby while waiting',cost:0,changes:{knowledge:2,happiness:2},text:'I explored the area nearby while waiting for the departure.'}]},
 luggage:{title:'A luggage mix-up',prompt:'A piece of luggage was not where I expected it to be. I needed to decide how to deal with the delay.',choices:[
 {id:'report',label:'Report the missing bag and wait',cost:0,changes:{knowledge:2,stress:2},text:'I reported the missing bag and waited for further information.'},
 {id:'essentials',label:'Buy temporary essentials',cost:90,changes:{stress:-3},text:'I bought temporary essentials while the luggage issue was being investigated.'},
 {id:'light',label:'Continue with what I have',cost:0,changes:{confidence:3},text:'I adjusted my plans and continued with the belongings I still had.'}]},
 cancellation:{title:'A cancelled excursion',prompt:'An excursion I had planned was cancelled unexpectedly. I had time to reconsider my plans.',choices:[
 {id:'substitute',label:'Book a different excursion',cost:75,changes:{happiness:4},text:'I booked a different excursion instead.'},
 {id:'walk',label:'Explore independently',cost:0,changes:{knowledge:3,confidence:2},text:'I chose to explore independently.'},
 {id:'rest',label:'Take a quiet break',cost:0,changes:{stress:-5},text:'I used the unexpected free time to rest.'}]}
};
const keys=Object.keys(catalog);
const hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
export function makeTravelComplication(s,destination,ordinal){const key=(s.lifeId||s.name)+':'+s.age+':'+destination+':'+ordinal;const n=hash(key+':complication');if(n%3===0)return null;const id=keys[hash(key+':kind')%keys.length];return {id,status:'open'};}
export function travelComplicationOptions(s,trip,country){const q=trip?.complication;if(!q||q.status!=='open'||trip.age!==s.age||!catalog[q.id])return [];return catalog[q.id].choices.map(c=>({...c,cost:Math.round(c.cost*country.cost),title:catalog[q.id].title,enabled:s.cash>=Math.round(c.cost*country.cost)}));}
export function resolveTravelComplication(s,trip,choiceId,ctx){const option=travelComplicationOptions(s,trip,ctx.country(s)).find(c=>c.id===choiceId&&c.enabled);if(!option)throw Error('Travel decision unavailable.');if(option.cost)ctx.spend(s,option.cost);for(const [k,v] of Object.entries(option.changes))ctx.change(s,k,v);const q=trip.complication;q.status='resolved';q.choice=option.id;q.extraCost=option.cost;q.narrative=catalog[q.id].prompt+' '+option.text+(option.cost?' I spent an additional $'+option.cost.toLocaleString('en-US')+'.':'');return q;}
export function expireTravelComplications(s,trips){for(const t of trips)if(t.complication?.status==='open'&&t.age<s.age)t.complication.status='expired';}
export function complicationTitle(q){return catalog[q?.id]?.title||'';}
