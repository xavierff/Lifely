// Read-only presentation helpers: no reward or game-state changes.
export function arcadeChoiceLayout(board,width){
 const cells=board?.cells||[];
 return width<360||cells.some(c=>String(c.label).length>21||String(c.detail).length>30||String(c.value).length>7)?'stack':'lanes';
}
export function roundFeedback(result){
 if(!result)return null;
 return {title:result.points===3?'Excellent move':result.points===1?'Partial success':'No points this round',points:result.points,label:result.label};
}
export function roundProgress(active){
 const rounds=Array.from({length:5},(_,i)=>({index:i,points:active.results.find(r=>r.round===i)?.points??null,current:i===active.round}));
 return {rounds,maximum:active.score+3*(5-active.round),needed:Math.max(0,active.benchmark-active.score)};
}
export function arcadeResultSummary(record,game,command,blocked){
 if(!record||!game)return null;
 return {title:record.score===15?'Perfect session':record.won?'Benchmark beaten':'Session complete',score:record.score,benchmark:record.benchmark,name:game.name,replay:!!command?.enabled&&!blocked,command:command?.id??null,repeat:!!record.repeat};
}
