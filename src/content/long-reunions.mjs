// Reunion provenance comes only from the current life, not an ancestor's remembered experience.
const clip=(v,n=120)=>String(v??'').replace(/\s+/g,' ').trim().slice(0,n);
const age=n=>Number.isInteger(n)&&n>=0&&n<=110;
export function reunionMemory(s,p){
 const dialogue=(s.world?.network?.dialogues||[]).filter(d=>d.id==='person-'+p.id&&d.complete&&age(d.age)&&d.age<=s.age&&d.theme);
 const rows=dialogue.map(d=>({age:d.age,text:clip('Conversation about '+d.theme+' ('+d.outcome+').'),kind:'conversation'}));
 // Legacy person memories have no generation stamp, so only use these in the founding life.
 if(s.generation===1)for(const m of p.memories||[])if(age(m.age)&&m.age<=s.age&&clip(m.text))rows.push({age:m.age,text:clip(m.text),kind:'memory'});
 const last=rows.sort((a,b)=>b.age-a.age)[0];if(!last||s.age-last.age<10)return null;
 return {...last,years:s.age-last.age};
}
export function validReunionMemory(row){
 const m=row.reunionMemory;if(m===undefined)return true;
 return !!m&&['oldfriend','rivalrepair'].includes(row.kind)&&age(m.age)&&age(row.age)&&m.years===row.age-m.age&&m.years>=10&&['memory','conversation'].includes(m.kind)&&typeof m.text==='string'&&m.text.length>0&&m.text.length<=120;
}
export function validReunionImpact(row){
 const x=row.reunionImpact;if(x===undefined)return true;
 return !!row.reunionMemory&&row.status==='attended'&&!!x&&['bond','trust','rivalry'].every(k=>Number.isInteger(x[k])&&Math.abs(x[k])<=100);
}
