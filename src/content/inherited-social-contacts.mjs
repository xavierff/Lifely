// Preserve a descendant's own known social ties, never the parent's personal bond.
const clip=(s,n)=>String(s??'').slice(0,n);
const statuses=['allies','friends','acquaintances','rivals','estranged','betrayed'];
const int=n=>Number.isSafeInteger(n)&&n>=0;
const cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const pid=id=>/^person-([1-9]\d*)$/.test(id)?Number(id.slice(7)):null;
export function inheritHeirContacts(next,old,heir){
 const edges=old.world?.network?.edges||[],key='person-'+heir.id;
 const candidates=edges.filter(e=>e.a===key||e.b===key).map(e=>({e,p:old.people.find(p=>p.id===pid(e.a===key?e.b:e.a)&&p.alive&&p.id!==heir.id&&p.world)})).filter(x=>x.p&&statuses.includes(x.e.status)&&Number.isFinite(x.e.trust)&&Number.isFinite(x.e.loyalty)).sort((a,b)=>b.e.years-a.e.years||b.e.trust-a.e.trust||a.p.id-b.p.id);
 const records=[],seen=new Set();
 for(const {e,p} of candidates){
  if(records.length>=8||seen.has(p.id))continue;
  let retained=next.people.find(x=>x.id===p.id);
  if(!retained){if(next.people.length>=64)continue;retained=JSON.parse(JSON.stringify(p));retained.role=['friends','allies'].includes(e.status)?'friend':'community';retained.married=false;next.people.push(retained);}
  // Existing family roles take precedence over a social label, but the actual heir link supplies the relationship values.
  retained.bond=cap(e.trust*.7+e.loyalty*.3);
  retained.world.trust=cap(e.trust);retained.world.rivalry=cap(['rivals','betrayed'].includes(e.status)?100-e.trust:0);
  // Parent-to-contact visit memories are not the descendant's own interactions.
  retained.memories=[];
  records.push({personId:p.id,name:clip(p.name,80),generation:old.generation,status:e.status,trust:cap(e.trust),loyalty:cap(e.loyalty),years:int(e.years)?e.years:0});
  seen.add(p.id);
 }
 next.nextId=Math.max(next.nextId,old.nextId,...next.people.map(p=>p.id+1));
 return records;
}
export function validInheritedContacts(s){
 const rows=s.world?.network?.inheritedContacts;if(rows===undefined)return true;
 return Array.isArray(rows)&&rows.length<=8&&new Set(rows.map(r=>r?.personId)).size===rows.length&&rows.every(r=>r&&int(r.personId)&&r.personId>0&&s.people.some(p=>p.id===r.personId)&&typeof r.name==='string'&&r.name.length<=80&&int(r.generation)&&r.generation>=1&&r.generation<s.generation&&statuses.includes(r.status)&&['trust','loyalty'].every(k=>int(r[k])&&r[k]<=100)&&int(r.years));
}
