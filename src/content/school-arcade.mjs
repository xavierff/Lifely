// Five school-inspired skill games. All clues are shown; solutions are only used by the scorer.
export const schoolArcadeGames=[
 {id:'school-math',name:'Math relay',age:6,stat:'knowledge',kind:'numbers',group:'school',goal:'Solve mental arithmetic. Longer calculations unlock with mastery.'},
 {id:'school-route',name:'Treasure trail',age:6,stat:'confidence',kind:'maze',group:'school',goal:'Follow a safe route through the map without crossing a blocked square.'},
 {id:'school-code',name:'Secret code club',age:8,stat:'knowledge',kind:'code',group:'school',goal:'Decode letters using the displayed cipher key.'},
 {id:'school-science',name:'Science fair',age:10,stat:'knowledge',kind:'science',group:'school',goal:'Read measurements and select the result supported by the experiment.'},
 {id:'school-planner',name:'School festival planner',age:12,stat:'social',kind:'planner',group:'school',goal:'Fit all activities into the available time without conflicts.'}
];
const cap=(v,min,max)=>Math.max(min,Math.min(max,v));
const labels=['A','B','C'];
function options(rnd,correct,distractors,format=String){
 const pos=rnd('school-position',3),values=distractors.slice();values.splice(pos,0,correct);
 return values.map((v,i)=>({label:format(v),detail:'Choose '+labels[i],value:labels[i],points:i===pos?3:0}));
}
const routeNames={U:'↑',D:'↓',L:'←',R:'→'};
function routeResult(map,path,start){
 let [r,c]=start;
 for(const move of path){r+=move==='D'?1:move==='U'?-1:0;c+=move==='R'?1:move==='L'?-1:0;if(!map[r]||!map[r][c]||map[r][c]==='■')return false;}
 return map[r][c]==='★';
}
export function schoolArcadeBoard(id,level,rnd){
 if(id==='school-math'){
  const a=2+rnd('math-a',level?12:7),b=2+rnd('math-b',level?9:7),c=1+rnd('math-c',6),op=rnd('math-op',level?3:2);
  const expression=level===2?'('+a+' + '+b+') × '+c:op===0?a+' + '+b:op===1?(a+b)+' − '+b:a+' × '+b;
  const answer=level===2?(a+b)*c:op===0?a+b:op===1?a:a*b;
  return {title:'Beat the math relay',prompt:'Calculate the answer. Accuracy earns three points.',sequence:[expression,'='],cells:options(rnd,answer,[answer+1+rnd('math-d1',3),answer-1]),visual:'numbers'};
 }
 if(id==='school-route'){
  const layouts=[
   {map:[['S','·','■'],['■','·','·'],['·','■','★']],paths:['RDRD','DRRD','RRDD'],start:[0,0]},
   {map:[['·','■','★'],['·','·','·'],['S','■','·']],paths:['URRU','RRUU','UURR'],start:[2,0]},
   {map:[['★','·','■'],['■','·','·'],['·','■','S']],paths:['ULUL','LLU U'.replaceAll(' ',''),'UULL'],start:[2,2]},
   {map:[['■','·','★'],['·','·','■'],['S','·','·']],paths:['RUUR','UURR','RRUU'],start:[2,0]}
  ];
  const layout=layouts[rnd('route-map',layouts.length)],map=layout.map,start=layout.start;
  const correct=layout.paths.find(p=>routeResult(map,p,start));
  if(!correct)throw Error('Invalid treasure map');
  return {title:'Find the treasure',prompt:'S is your start. Reach ★ using arrows; ■ squares are blocked. Never leave the map.',map,cells:options(rnd,correct,layout.paths.filter(p=>p!==correct),p=>[...p].map(c=>routeNames[c]).join(' ')),visual:'maze'};
 }
 if(id==='school-code'){
  const alphabet='ABCDEFGH',shift=1+rnd('code-shift',level+2),key=[...alphabet].map((x,i)=>x+' → '+alphabet[(i+shift)%8]),len=level+2;
  const plain=Array.from({length:len},(_,i)=>alphabet[rnd('code-letter-'+i,8)]).join(''),cipher=[...plain].map(x=>alphabet[(alphabet.indexOf(x)+shift)%8]).join('');
  const alt1=alphabet[(alphabet.indexOf(plain[0])+1)%8]+plain.slice(1),alt2=plain.slice(0,-1)+alphabet[(alphabet.indexOf(plain.at(-1))+2)%8];
  return {title:'Decode the secret message',prompt:'The key shows original → coded letters. Decode '+cipher+'.',clues:key,cells:options(rnd,plain,[alt1,alt2]),visual:'code'};
 }
 if(id==='school-science'){
  const a=2+rnd('science-a',8),b=a+2+rnd('science-b',7),c=b+1+rnd('science-c',5);
  const mode=rnd('science-mode',level+1);
  const measurements=[a,b,c],rotation=rnd('science-order',3),ordered=measurements.slice(rotation).concat(measurements.slice(0,rotation));
  const answer=mode===0?c:mode===1?c-a:a+b+c;
  return {title:'Analyze the experiment',prompt:mode===0?'Which plant grew the most (cm)?':mode===1?'What is the difference between the largest and smallest growth (cm)?':'What is the total growth of all three plants (cm)?',clues:ordered.map((v,i)=>'Plant '+labels[i]+': '+v+' cm'),cells:options(rnd,answer,[answer+1,Math.max(0,answer-1)],v=>v+' cm'),visual:'science'};
 }
 if(id==='school-planner'){
  const a=1+rnd('plan-a',3),b=2+rnd('plan-b',3),c=1+rnd('plan-c',3),start=8+rnd('plan-start',3),end=start+a+b+c;
  const correct=[start,start+a,start+a+b],early=[start,start+a-1,start+a+b-1],late=[start,start+a,start+a+b+1];
  return {title:'Organize the festival',prompt:'All three events must fit without overlapping or exceeding closing time. Times are on a fictional schedule.',clues:['Open '+start+':00 · close '+end+':00','Show: '+a+'h','Games: '+b+'h','Cleanup: '+c+'h'],cells:options(rnd,correct,[early,late],v=>v.map(n=>n+':00').join(' / ')),visual:'planner'};
 }
 return null;
}
