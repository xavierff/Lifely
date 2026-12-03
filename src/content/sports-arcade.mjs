// Individual sports: abstract skill challenges, not physical or real-world coaching instructions.
export const sportsArcadeGames=[
 {id:'sport-tennis',name:'Tennis rally',age:8,stat:'health',kind:'tennis',group:'sport',goal:'Read the opponent and choose the highest-value return.'},
 {id:'sport-badminton',name:'Badminton rally',age:7,stat:'health',kind:'badminton',group:'sport',goal:'Find the open part of the court.'},
 {id:'sport-tabletennis',name:'Table tennis',age:7,stat:'health',kind:'tabletennis',group:'sport',goal:'Compare return accuracy and scoring opportunities.'},
 {id:'sport-athletics',name:'Track challenge',age:8,stat:'health',kind:'athletics',group:'sport',goal:'Choose a pacing plan that completes the fictional race within the energy budget.'},
 {id:'sport-bowling',name:'Bowling precision',age:8,stat:'confidence',kind:'bowling',group:'sport',goal:'Select the lane and line that reach the target pins.'},
 {id:'sport-archery',name:'Target archery',age:10,stat:'confidence',kind:'archery',group:'sport',goal:'Solve a symbolic target-alignment puzzle.'}
];
const directions=['Left','Center','Right'];
const labels=['A','B','C'];
function options(rnd,answer,wrong,fmt=String){const pos=rnd('sport-answer',3),v=wrong.slice();v.splice(pos,0,answer);return v.map((x,i)=>({label:labels[i],detail:fmt(x),value:labels[i],points:i===pos?3:0}));}
export function sportsArcadeBoard(id,level,rnd){
 if(id==='sport-tennis'||id==='sport-tabletennis'){
  const base=35+rnd('accuracy',21),a=base+20,b=base,c=base-10,rotate=rnd('order',3);
  const values=[{p:a,pts:2},{p:b,pts:2},{p:c,pts:level===0?2:3}];
  // Ensure a single optimum even when expected values coincide.
  if(values[2].p*values[2].pts===a*2)values[2].p--;
  const ordered=values.slice(rotate).concat(values.slice(0,rotate)),best=Math.max(...ordered.map(v=>v.p*v.pts));
  return {title:id==='sport-tennis'?'Read the rally':'Choose the return',prompt:'Select the largest expected game score (chance × points). These are fictional game values.',cells:ordered.map((v,i)=>({label:directions[i],detail:v.p+'% × '+v.pts+' points',value:String(v.pts),points:v.p*v.pts===best?3:0})),visual:id==='sport-tennis'?'tennis':'tabletennis'};
 }
 if(id==='sport-badminton'){
  const open=rnd('open',3),covered=(open+1+rnd('covered',2))%3;
  return {title:'Find the opening',prompt:'The opponent covers two areas. Choose the clear area of the fictional court.',map:[directions.map((_,i)=>i===open?'★':i===covered?'■':'■'),['·','S','·']],cells:directions.map((label,i)=>({label,detail:'Return to '+label.toLowerCase(),value:['←','↑','→'][i],points:i===open?3:0})),visual:'badminton'};
 }
 if(id==='sport-athletics'){
  const e=5+rnd('energy',5),a=2+rnd('first',3),b=e-a;
  return {title:'Plan the fictional race',prompt:'Finish both sections using exactly the available energy. No real exercise advice.',clues:['Energy budget '+e,'First section requires '+a],cells:options(rnd,[a,b],[[a+1,b],[a,b+1]],x=>'Section 1: '+x[0]+' · Section 2: '+x[1]),visual:'athletics'};
 }
 if(id==='sport-bowling'){
  const target=rnd('pin',3),shift=rnd('pinshift',3),positions=[(target+shift)%3,(target+shift+1)%3,(target+shift+2)%3];
  const correct=(target-shift+3)%3;
  return {title:'Read the lane',prompt:'Choose an entry column that leads to the marked pin. Each line shows its destination.',clues:['Target pin: '+directions[target]],cells:directions.map((label,i)=>({label,detail:'Line ends at '+directions[(i+shift)%3],value:['↖','↑','↗'][i],points:i===correct?3:0})),visual:'bowling'};
 }
 if(id==='sport-archery'){
  const x=1+rnd('target-x',3),y=1+rnd('target-y',3);
  return {title:'Match the target',prompt:'Choose the coordinates of the star on this fictional grid.',map:Array.from({length:3},(_,r)=>Array.from({length:3},(_,c)=>r===y-1&&c===x-1?'★':'·')),clues:['Columns 1–3 left to right','Rows 1–3 top to bottom'],cells:options(rnd,[x,y],[[x%3+1,y],[x,y%3+1]],v=>'Column '+v[0]+' · Row '+v[1]),visual:'archery'};
 }
 return null;
}
const hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const rivals=['Mira','Kai','Robin','Avery','Jordan','Sam'];
export function sportOpponent(a){
 const rating=[45,65,85][a.level],name=rivals[hash(a.seed+':opponent')%rivals.length];
 const scores=Array.from({length:5},(_,i)=>{const n=hash(a.seed+':rival:'+i)%100;return n<rating?3:n<rating+10?1:0;});
 return {name,rating,scores};
}
export function sportResult(a){const o=sportOpponent(a),score=o.scores.reduce((n,v)=>n+v,0);return {opponent:o.name,rating:o.rating,scores:o.scores,score,outcome:a.score>score?'win':a.score===score?'draw':'loss'};}
export function validSportResult(r){if(r.competition===undefined)return true;const c=r.competition;return !!c&&sportsArcadeGames.some(g=>g.id===r.game)&&rivals.includes(c.opponent)&&[45,65,85].includes(c.rating)&&Array.isArray(c.scores)&&c.scores.length===5&&c.scores.every(x=>[0,1,3].includes(x))&&c.score===c.scores.reduce((n,x)=>n+x,0)&&c.outcome===(r.score>c.score?'win':r.score===c.score?'draw':'loss');}
