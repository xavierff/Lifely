// Fictional, bounded specialist challenges. No real-world engineering or policy advice.
const allocation=(id,title,intro,budget,items,weights,bonus)=>({id,title,intro,kind:'allocation',budget,items:items.map(([label,need,note])=>({label,need,note})),weights,bonus});
const evidence=(id,title,intro,items)=>({id,title,intro,kind:'selection',budget:3,items:items.map(([label,quality,source,note])=>({label,quality,source,note}))});
export const specialistChallenges={
 tide:[
 allocation('storm-surge','Storm surge triage','Only seven capacity units remain. Occupied docks and reserve capacity take precedence; keep as much transport access as possible.',7,[['Occupied docks',4,'Protect residents · 4 requested'],['Transport channel',3,'Supply access · 3 requested'],['Emergency reserve',2,'Emergency buffer · 2 requested']],[3,1,3],{world:2}),
 allocation('pump-outage','Pump outage recovery','Six repair crews are available. Prioritize occupied homes and restore backup power; the commercial quay can tolerate delays.',6,[['Residential pumps',3,'Occupied homes · 3 requested'],['Commercial quay',3,'Freight delay · 3 requested'],['Backup power',2,'Prevents cascading outage · 2 requested']],[3,1,2],{mastery:2})
 ],
 crown:[
 allocation('winter-shortfall','Winter supply shortfall','Allocate eight resource units across requests totaling eleven. Essential food and island access matter more than ceremonial upkeep.',8,[['Food reserves',5,'Basic needs · 5 requested'],['Ferry access',3,'Remote islands · 3 requested'],['Ceremonial upkeep',3,'Can be deferred · 3 requested']],[3,2,1],{reputation:2}),
 allocation('island-recovery','Island recovery budget','Nine resource units must cover repairs after a storm. Keep schools functioning and maintain medicine deliveries before discretionary expansion.',9,[['School repairs',4,'Continuity · 4 requested'],['Medicine deliveries',4,'Essential care · 4 requested'],['Port expansion',3,'Discretionary · 3 requested']],[2,3,1],{world:2})
 ],
 echo:[
 evidence('relocation-review','Relocation record review','Select three records. Independent provenance matters: multiple copies of the same source do not count as corroboration.',[
 ['Dated relocation ledger',3,'municipal','Original municipal record'],['Certified ledger copy',3,'municipal','Same source as ledger'],['Independent ferry manifest',3,'transport','Dated independent transport record'],['Anonymous recollection',1,'anonymous','No date or corroboration'],['Signed resident receipt',3,'resident','Independent dated receipt'],['Edited exhibition excerpt',0,'municipal','Extract from the same ledger']]),
 evidence('glass-discrepancy','Recording glass discrepancy','Select three records from independent sources. Distinguish instrument testing from copies of a single disputed recording.',[
 ['Original calibration log',3,'lab','Dated instrument record'],['Duplicate calibration report',3,'lab','Same laboratory data'],['Independent examiner repeat',3,'examiner','Separate documented experiment'],['Unattributed voice fragment',0,'unknown','Unverified identity'],['Dated workshop receipt',3,'workshop','Independent contemporaneous document'],['Publisher summary',1,'lab','Reuses laboratory report']])
 ]
};
export const challengeSpec=(pack,id)=>specialistChallenges[pack]?.find(x=>x.id===id)||null;
export const challengeOptions=pack=>(specialistChallenges[pack]||[]).map(({id,title,intro})=>({id,title,intro}));
function optimalDeficit(spec){let left=spec.budget,loss=0;for(const i of spec.items.map((_,i)=>i).sort((a,b)=>spec.weights[b]-spec.weights[a]||a-b)){const used=Math.min(left,spec.items[i].need);left-=used;loss+=(spec.items[i].need-used)*spec.weights[i];}return loss;}
export function challengeScore(spec,values){
 if(spec.kind==='allocation'){const deficit=values.reduce((sum,v,i)=>sum+Math.max(0,spec.items[i].need-v)*spec.weights[i],0);const extra=deficit-optimalDeficit(spec);return {score:Math.max(0,9-extra*2),feedback:extra===0?'Best available allocation under the shortage.':'Some scarce units could have protected higher-priority needs.'};}
 const selected=spec.items.filter((_,i)=>values[i]===1),sources=new Set(selected.map(i=>i.source)),quality=selected.reduce((n,i)=>n+i.quality,0),duplicates=selected.length-sources.size;return {score:Math.max(0,quality-duplicates*3),feedback:duplicates?'Some selected records repeat the same source; they do not independently corroborate it.':quality===9?'Three strong records from independent sources.':'Sources are distinct, but some records lack reliable provenance.'};
}
