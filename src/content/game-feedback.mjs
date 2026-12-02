// Derive cues from new results, not component mounts.
export function arcadeFeedback(before,after){
 if(!before||!after||before.lifeId!==after.lifeId||before.age!==after.age||!after.alive)return null;
 const a=before.arcade?.active;if(!a)return null;
 const b=after.arcade?.active;
 if(b?.id===a.id&&b.round===a.round+1){const r=b.results.at(-1);return r?.points===3?'round-success':'round';}
 if(!b){const r=after.arcade?.records?.at(-1);if(r?.id===a.id&&r.results?.length===5)return r.won?'game-success':'game-complete';}
 return null;
}
export const vibrationDuration=kind=>['milestone','game-success','game-complete'].includes(kind)?35:null;
export const feedbackSound=kind=>['year','round-success','game-success','game-complete'].includes(kind)?'success':kind?'tap':null;
