// Fictional skill exercises, not medical, legal, engineering or financial advice.
export const careerArcadeGames=[
 {id:'career-medical',name:'Hospital handoff',age:18,stat:'knowledge',kind:'clinical',group:'career',goal:'Check fictional case records for missing information; no treatment decisions.',professions:['doctor'],industry:['Healthcare & care']},
 {id:'career-legal',name:'Evidence desk',age:18,stat:'knowledge',kind:'evidence',group:'career',goal:'Compare fictional witness records with a documented timeline.',professions:['lawyer'],industry:['Public & legal']},
 {id:'career-engineering',name:'Prototype workshop',age:18,stat:'knowledge',kind:'engineering',group:'career',goal:'Choose a fictional prototype that meets every stated constraint.',professions:[],industry:['Science & engineering','Trades & construction','Technology & data']},
 {id:'career-finance',name:'Analyst challenge',age:18,stat:'knowledge',kind:'finance',group:'career',goal:'Calculate fictional financial results and compare costs.',professions:['investor','entrepreneur'],industry:['Finance & enterprise']},
 {id:'career-detective',name:'Mystery investigation',age:18,stat:'confidence',kind:'detective',group:'career',goal:'Use clues to identify the only compatible fictional record.',professions:[],industry:[],titlePattern:'detective|investigat|police|forensic'},
 {id:'career-chef',name:'Kitchen service',age:18,stat:'creativity',kind:'chef',group:'career',goal:'Coordinate fictional orders and portions within a service limit.',professions:[],industry:[],titlePattern:'chef|cook|baker|catering|restaurant'}
];
export function careerArcadeMatch(g,s,careers=[]){
 if(g?.group!=='career'||s.retired)return false;
 if(s.profession&&g.professions.includes(s.profession.id))return true;
 const j=s.job?careers[s.job.id]:null;
 return !!j&&(g.industry.includes(j.industry)||!!g.titlePattern&&new RegExp(g.titlePattern,'i').test(j.title));
}
const letters=['A','B','C'];
function options(rnd,answer,wrong,fmt=String){
 const pos=rnd('career-answer',3),v=wrong.slice();v.splice(pos,0,answer);
 return v.map((x,i)=>({label:fmt(x),detail:'Select '+letters[i],value:letters[i],points:i===pos?3:0}));
}
function rows(rnd,correct,wrong,fmt){
 const pos=rnd('career-answer',3),v=wrong.slice();v.splice(pos,0,correct);
 return v.map((x,i)=>({label:'Record '+letters[i],detail:fmt(x),value:letters[i],points:i===pos?3:0}));
}
export function careerArcadeBoard(id,level,rnd){
 if(id==='career-medical'){
  const fields=['ID confirmed','Consent recorded','Handoff signed','Follow-up owner'],missing=rnd('missing',3+Number(level>0)),extra=(missing+1+rnd('missing-extra',3))%4;
  const clues=fields.map((f,i)=>f+': '+(i===missing||level===2&&i===extra?'missing':'complete'));
  const answer=level===2?fields.filter((_,i)=>i===missing||i===extra).join(' + '):fields[missing];
  const wrong=level===2?[fields.filter((_,i)=>i===missing||i===(extra+1)%4).join(' + '),fields.filter((_,i)=>i===extra||i===(missing+2)%4).join(' + ')]:[fields[(missing+1)%4],fields[(missing+2)%4]];
  if(level===2){const alternatives=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){const t=fields[i]+' + '+fields[j];if(t!==answer)alternatives.push(t);}return {title:'Review the fictional handoff',prompt:'Identify BOTH missing administrative fields. No clinical treatment is involved.',clues,cells:options(rnd,answer,alternatives.slice(0,2)),visual:'clinical'};}
  return {title:'Review the fictional handoff',prompt:'Which administrative field is missing? No clinical treatment is involved.',clues,cells:options(rnd,answer,wrong),visual:'clinical'};
 }
 if(id==='career-legal'){
  const time=9+rnd('time',5),room=1+rnd('room',4),doc=1+rnd('doc',5);
  const correct=[time,room,doc],wrong=[[time+1,room,doc],[time,room+1,level===2?doc+1:doc]];
  return {title:'Check the documented timeline',prompt:'Which record matches every verified fact? Fictional evidence exercise, not legal advice.',clues:['Logged time: '+time+':00','Room '+room,'File '+doc],cells:rows(rnd,correct,wrong,x=>x[0]+':00 · Room '+x[1]+' · File '+x[2]),visual:'evidence'};
 }
 if(id==='career-engineering'){
  const cost=5+rnd('cost',8),weight=3+rnd('weight',6),capacity=8+rnd('capacity',9);
  return {title:'Select a prototype',prompt:'Meet ALL the fictional constraints: maximum cost and weight, minimum capacity.',clues:['Cost ≤ '+cost,'Weight ≤ '+weight,'Capacity ≥ '+capacity],cells:rows(rnd,[cost,weight,capacity],[[cost+1,weight-1,capacity+2],[cost-1,weight+1,capacity-1]],x=>'Cost '+x[0]+' · Weight '+x[1]+' · Capacity '+x[2]),visual:'engineering'};
 }
 if(id==='career-finance'){
  const units=4+rnd('units',10),price=5+rnd('price',8),cost=2+rnd('unitcost',3),fixed=level===2?3+rnd('fixed',8):0;
  const answer=level===0?units*price:units*(price-cost)-fixed;
  return {title:'Review fictional business figures',prompt:level===0?'Calculate total revenue.':'Calculate profit after all listed costs.',clues:['Units '+units,'Selling price '+price+' credits',...(level?['Unit cost '+cost+' credits','Fixed cost '+fixed+' credits']:[])],cells:options(rnd,answer,[answer+cost,answer-cost],x=>x+' credits'),visual:'finance'};
 }
 if(id==='career-detective'){
  const color=['Red','Blue','Green'][rnd('color',3)],symbol=['Circle','Triangle','Star'][rnd('symbol',3)],code=1+rnd('code',7);
  const otherColor=color==='Red'?'Blue':'Red',otherSymbol=symbol==='Star'?'Circle':'Star';
  return {title:'Identify the missing exhibit',prompt:'Match every confirmed clue from the fictional museum inventory.',clues:['Label color: '+color,'Mark: '+symbol,'Inventory number: '+code],cells:rows(rnd,[color,symbol,code],[[otherColor,symbol,code],[color,otherSymbol,level===2?code+1:code]],x=>x.join(' · ')),visual:'detective'};
 }
 if(id==='career-chef'){
  const orders=2+rnd('orders',8),portions=2+rnd('portions',4),spare=level===2?1+rnd('spare',4):0;
  const answer=orders*portions+spare;
  return {title:'Plan the service',prompt:'Prepare exactly the fictional number of portions requested.',clues:['Orders: '+orders,'Portions per order: '+portions,'Extra portions: '+spare],cells:options(rnd,answer,[answer+portions,answer-portions],x=>x+' portions'),visual:'chef'};
 }
 return null;
}
