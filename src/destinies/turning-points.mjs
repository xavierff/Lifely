// Optional reversals arise from actual founding-life decisions, never mandatory annual events.
const choice=(id,label,delta,epilogue,extra={})=>({id,label,delta,epilogue,...extra});
export const turningPoints={
 tide:[
 {id:'harbor-accountability',day:730,flags:['warning','delay','delegate'],title:'The warning system under review',body:'A later season exposes weaknesses in the harbor’s approach to flood warnings. An independent review asks you to account for the earlier choices and decide what should happen next.',choices:[
 choice('review','Open the system to independent review',{mastery:7,world:8,reputation:3,energy:-8},'You invited independent scrutiny of the harbor warning system.'),
 choice('repair','Invest in the weakest districts',{wealth:-10,world:12,bond:4},'You committed resources to the least protected districts.',{requires:{wealth:10}}),
 choice('step-away','Let another engineer lead the response',{energy:12,bond:6,reputation:-5},'You handed responsibility for the next response to other engineers.')]},
 {id:'resonance-license',day:1825,flags:['commons','enterprise','private'],title:'A patent claim from an unexpected quarter',body:'An industrial consortium claims exclusive rights over a technique resembling your earlier research. Districts ask whether they may continue using it.',choices:[
 choice('open','Publish the documented method openly',{mastery:8,world:9,wealth:-6},'You chose to make the documented method available.',{requires:{wealth:6}}),
 choice('negotiate','Negotiate a limited license',{wealth:12,world:2,reputation:-3},'You pursued a limited commercial agreement.'),
 choice('local','Support local repair workshops instead',{bond:10,world:5,energy:-6},'You focused on independent local repair workshops.')]}
 ],
 crown:[
 {id:'reserve-reckoning',day:730,flags:['reserve','levy','aid'],title:'The winter policy is challenged',body:'Island delegates demand an accounting of the earlier winter policy. The next harvest is uncertain, and people disagree over who should carry the financial burden.',choices:[
 choice('audit','Commission a public review',{wealth:-8,mastery:7,reputation:6},'You funded a public review of the winter policy.',{requires:{wealth:8}}),
 choice('relief','Fund targeted relief',{wealth:-12,world:13,bond:4},'You committed additional resources to vulnerable island households.',{requires:{wealth:12}}),
 choice('assembly','Return the decision to the assembly',{world:6,energy:8,reputation:-3},'You returned the difficult spending decision to the assembly.')]},
 {id:'mandate-reckoning',day:1825,flags:['elected','constitutional','abdicated'],title:'A disputed transition',body:'A later leadership dispute revives arguments over your succession decision. Several island representatives want you to intervene, but others insist the institutions must stand on their own.',choices:[
 choice('mediation','Offer independent mediation',{mastery:7,world:8,energy:-8},'You helped negotiate a response without seeking a new mandate.'),
 choice('rules','Support an impartial review of the rules',{world:10,reputation:4,wealth:-5},'You supported an impartial review of the succession rules.',{requires:{wealth:5}}),
 choice('private','Decline to intervene personally',{bond:10,health:4,reputation:-4},'You respected the next generation’s authority and declined to intervene.')]}
 ],
 echo:[
 {id:'record-correction',day:730,flags:['verified','leak','examiner'],title:'A correction arrives years later',body:'A newly recovered document changes the interpretation of the old relocation record. The archive must decide how to acknowledge the uncertainty and earlier public claims.',choices:[
 choice('correct','Publish a transparent correction',{world:10,mastery:7,energy:-8},'You publicly documented the correction and its limits.'),
 choice('review','Pay for an independent examination',{wealth:-8,mastery:10,reputation:5},'You commissioned independent scrutiny of the recovered document.',{requires:{wealth:8}}),
 choice('withdraw','Withdraw the disputed interpretation',{world:6,reputation:-6,bond:5},'You withdrew the disputed interpretation rather than defend it.')]},
 {id:'archive-ownership',day:1825,flags:['public-archive','publisher','teacher'],title:'The contested collection',body:'A new institution asks to acquire records connected to your earlier work. Families worry that the documents could become inaccessible or lose their provenance.',choices:[
 choice('access','Require documented public access',{world:10,wealth:-6,bond:4},'You made access and provenance central to the proposed transfer.',{requires:{wealth:6}}),
 choice('license','Negotiate a restricted commercial license',{wealth:13,reputation:-4},'You chose a restricted commercial arrangement for the collection.'),
 choice('return','Help families recover their own records',{bond:12,world:6,energy:-7},'You prioritized returning personal records to their families.')]}
 ]
};
const find=(pack,id)=>turningPoints[pack]?.find(t=>t.id===id);
export const turningChoiceAvailable=(s,c)=>!!c&&Object.entries(c.requires||{}).every(([k,v])=>s.stats[k]>=v)&&['wealth','energy'].every(k=>s.stats[k]>=Math.max(0,-(c.delta?.[k]||0)));
export function turningOffers(s,pack){
 if(!s.alive||s.person||s.event||s.workbench||s.society?.project)return [];
 return (turningPoints[pack]||[]).filter(t=>s.day>=t.day&&t.flags.some(f=>s.flags.includes(f))&&!(s.turningRecords||[]).some(r=>r.id===t.id)).map(t=>({...t,choices:t.choices.map(c=>({...c,available:turningChoiceAvailable(s,c)}))}));
}
export function resolveTurning(s,pack,id,choiceId){
 const t=turningOffers(s,pack).find(t=>t.id===id),c=t?.choices.find(c=>c.id===choiceId&&c.available);if(!c)throw Error('Turning point unavailable');
 (s.turningRecords??=[]).push({id,choice:choiceId,day:s.day});
 return {title:t.title,label:c.label,delta:c.delta,days:30};
}
export function validTurningRecords(s,pack){
 const rows=s.turningRecords;if(rows===undefined)return true;if(!Array.isArray(rows)||rows.length>2||s.person&&rows.length||new Set(rows.map(r=>r?.id)).size!==rows.length)return false;
 return rows.every((r,i)=>{const t=find(pack,r?.id);return !!t&&Number.isInteger(r.day)&&r.day>=t.day&&r.day<=s.day&&(i===0||r.day>=rows[i-1].day)&&t.flags.some(f=>s.flags.includes(f))&&t.choices.some(c=>c.id===r.choice);});
}
export function turningEpilogues(s,pack){
 if(s.person)return [];
 return (s.turningRecords||[]).flatMap(r=>{const t=find(pack,r.id),c=t?.choices.find(c=>c.id===r.choice);return c?[{title:t.title,text:c.epilogue,day:r.day}]:[];});
}
