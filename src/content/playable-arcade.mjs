// Deterministic, playable short games. One life activity opens a five-round session.
import {schoolArcadeGames,schoolArcadeBoard} from './school-arcade.mjs';
import {careerArcadeGames,careerArcadeBoard,careerArcadeMatch} from './career-arcade.mjs';
const cap=(n,a,b)=>Math.max(a,Math.min(b,n)),int=n=>Number.isSafeInteger(n)&&n>=0;
export const arcadeGames=[
 {id:'football',name:'Football tactics',age:8,stat:'health',kind:'pitch',goal:'Find the open lane, then finish against the goalkeeper.'},
 {id:'basketball',name:'Basketball shooting',age:8,stat:'health',kind:'court',goal:'Choose an open shot; the longest shot is not always best.'},
 {id:'racing',name:'Racing line',age:16,stat:'confidence',kind:'track',goal:'Match your speed to each corner without sacrificing control.'},
 {id:'music',name:'Music pattern',age:6,stat:'creativity',kind:'pattern',goal:'Complete the displayed musical pattern.'},
 {id:'cooking',name:'Kitchen challenge',age:10,stat:'happiness',kind:'kitchen',goal:'Choose the heat and time that hit the target cooking score.'},
 {id:'photo',name:'Photo composition',age:6,stat:'creativity',kind:'camera',goal:'Frame the subject while keeping distractions outside the shot.'},
 {id:'business',name:'Market strategy',age:18,stat:'knowledge',kind:'market',goal:'Match a product batch to customer demand and a fixed budget.'},
 {id:'resources',name:'Resource coordination',age:18,stat:'knowledge',kind:'resources',goal:'Assign fictional team resources to meet the stated priority.'},
 ...schoolArcadeGames,...careerArcadeGames
];
const game=id=>arcadeGames.find(g=>g.id===id),state=s=>s.arcade;
const fresh=()=>({version:1,serial:0,active:null,lastAge:null,played:0,records:[],profiles:{},legacy:[]});
const hash=x=>{let h=2166136261;for(const c of String(x))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const random=(seed,round,salt,n)=>hash(seed+':'+round+':'+salt)%n;
const names=['Left','Center','Right'];
const note=['Do','Re','Mi','Fa','Sol'];
const difficulties=['rookie','club','elite'];
function profile(q,id){return q.profiles[id]||{sessions:0,best:0,wins:0,mastery:0};}
function board(a){
 const rnd=(salt,n)=>random(a.seed,a.round,salt,n),g=game(a.game),level=a.level;
 if(g.group==='school')return schoolArcadeBoard(g.id,level,rnd);
 if(g.group==='career')return careerArcadeBoard(g.id,level,rnd);
 if(g.id==='football'){const open=rnd('lane',3),keeper=(open+1+rnd('keeper',2))%3;return {title:'Attack the goal',prompt:'Pass through the unmarked lane. The keeper guards another lane.',cells:names.map((name,i)=>({label:name,detail:i===open?'Open space':i===keeper?'Keeper + defender':'Defender',value:i===open?'○':'×',points:i===open?3:0})),visual:'pitch'};}
 if(g.id==='basketball'){const open=rnd('shot',3),far=(open+1+rnd('far',2))%3;return {title:'Read the defense',prompt:'Pick the best available shot. A contested three is worth less than an open two.',cells:names.map((name,i)=>({label:name+' wing',detail:i===open?'Open 2-point shot':i===far?'Contested 3-point shot':'Blocked shot',value:i===open?'2':i===far?'3':'×',points:i===open?3:i===far?1:0})),visual:'court'};}
 if(g.id==='racing'){const target=rnd('curve',3);return {title:['Hairpin','Sweeping bend','Straight'][target],prompt:'Select the correct gear for this section. Avoid a spin or unnecessary braking.',cells:['Low gear','Medium gear','High gear'].map((label,i)=>({label,detail:['Slow and controlled','Balanced speed','Maximum speed'][i],value:String(i+1),points:i===target?3:Math.abs(i-target)===1?1:0})),visual:'track'};}
 if(g.id==='music'){const first=rnd('note',5),step=1+rnd('interval',3),sequence=Array.from({length:level+3},(_,i)=>note[(first+i*step)%5]),target=(first+sequence.length*step)%5;const indices=[target,(target+1)%5,(target+3)%5].sort((a,b)=>a-b);return {title:'Finish the motif',prompt:'Continue the repeating ascending pattern (wrap after Sol).',sequence,cells:indices.map(i=>({label:note[i],detail:'Play note',value:note[i],points:i===target?3:0})),visual:'pattern'};}
 if(g.id==='cooking'){const target=6+rnd('dish',5)*2,correct=rnd('position',3);return {title:'Prepare the next dish',prompt:'Heat × time must equal '+target+'.',cells:Array.from({length:3},(_,i)=>{const heat=2,time=target/2+(i-correct);return {label:'Heat '+heat+' · time '+time,detail:'Cooking score '+heat*time,value:String(heat*time),points:i===correct?3:Math.abs(i-correct)===1?1:0};}),visual:'kitchen'};}
 if(g.id==='photo'){const target=rnd('subject',3);return {title:'Frame your subject',prompt:'Center the subject without including the distracting object.',cells:names.map((label,i)=>({label:'Frame '+label.toLowerCase(),detail:i===target?'Subject centered · clean frame':i===(target+1)%3?'Subject clipped':'Distraction included',value:i===target?'●':'×',points:i===target?3:0})),visual:'camera'};}
 if(g.id==='business'){const demand=4+rnd('demand',6),correct=rnd('batch',3);return {title:'Plan production',prompt:'Demand '+demand+' units. Each unit costs 2; budget '+demand*2+'. Meet demand without exceeding budget.',cells:Array.from({length:3},(_,i)=>{const n=demand+i-correct;return {label:n+' units',detail:'Cost '+n*2+' credits',value:String(n),points:i===correct?3:n<demand?1:0};}),visual:'market'};}
 const needed=2+rnd('priority',4),correct=rnd('assign',3);return {title:'Coordinate a fictional team',prompt:'Priority project needs '+needed+' staff; exactly '+(needed+2)+' are available. Leave two for routine work.',cells:Array.from({length:3},(_,i)=>{const n=needed+i-correct;return {label:'Priority '+n+' · routine '+(needed+2-n),detail:'Allocate all staff',value:String(n),points:i===correct?3:0};}),visual:'resources'};
}
export function arcadeCommands(s){const q=state(s)||fresh();if(!s.alive||s.justice?.years>0||s.justice?.case||q.active)return [];return arcadeGames.filter(g=>s.age>=g.age).map(g=>({id:'arcade:start:'+g.id,label:'Play '+g.name,detail:'Five skill rounds · one activity · no cash cost',enabled:s.actions>0&&(q.lastAge!==s.age||q.played<2)}));}
export function arcadeStart(s,id,ctx){const gameId=id.split(':')[2],g=game(gameId),q=s.arcade??=fresh();if(!g||s.age<g.age||q.active||q.lastAge===s.age&&q.played>=2)throw Error('Arcade unavailable.');if(q.lastAge!==s.age){q.lastAge=s.age;q.played=0;}q.played++;const p=profile(q,g.id),level=cap(Math.floor(p.mastery/35),0,2);q.active={id:++q.serial,game:g.id,age:s.age,seed:Math.floor(ctx.rng(s)*4294967295)>>>0,level,round:0,score:0,results:[]};}
export function arcadeChoose(s,choice,ctx){const q=state(s),a=q?.active;if(!s.alive||!a)throw Error('No active arcade session.');const g=game(a.game);if(choice==='leave'){q.active=null;ctx.add(s,'Left '+g.name+'.','activity');return;}if(!Number.isInteger(choice)||choice<0||choice>2)throw Error('Invalid game choice.');
 const b=board(a),c=b.cells[choice];a.score+=c.points;a.results.push({round:a.round,choice,points:c.points,label:c.label});a.round++;
 if(a.round<5)return;
 const benchmark=[9,12,14][a.level],won=a.score>=benchmark,p=q.profiles[g.id]??={sessions:0,best:0,wins:0,mastery:0};p.sessions++;p.best=Math.max(p.best,a.score);p.wins+=Number(won);p.mastery=cap(p.mastery+Math.max(1,Math.floor(a.score/3)),0,100);
 q.records.push({id:a.id,game:a.game,age:a.age,score:a.score,benchmark,won,results:a.results});q.records=q.records.slice(-24);q.active=null;ctx.change(s,g.stat,won?4:2);if(won&&careerArcadeMatch(g,s,ctx.careers||[])){ctx.change(s,'performance',3);if(s.profession&&g.professions.includes(s.profession.id)&&Number.isFinite(s.profession.metric))s.profession.metric=cap(s.profession.metric+2,0,100);}if(g.stat!=='happiness')ctx.change(s,'happiness',2);ctx.change(s,'stress',-2);ctx.add(s,g.name+' finished: '+a.score+'/15'+(won?' · benchmark beaten.':'.'),'activity');
}
export function arcadeView(s,careers=[]){const q=state(s)||fresh(),a=q.active,b=a?board(a):null;return {games:arcadeGames.filter(g=>s.age>=g.age).map(g=>({...g,...profile(q,g.id),careerMatch:careerArcadeMatch(g,s,careers)})),active:a?{...a,name:game(a.game).name,difficulty:difficulties[a.level],benchmark:[9,12,14][a.level],board:{...b,cells:b.cells.map(({points,...cell})=>cell)}}:null,records:q.records.slice(-5).reverse(),legacy:q.legacy,played:q.lastAge===s.age?q.played:0};}
export function inheritArcade(next,old){if(!state(old))return;next.arcade=fresh();next.arcade.legacy=[...state(old).legacy,...state(old).records.filter(r=>r.won).slice(-6).map(r=>({name:old.name,game:r.game,score:r.score}))].slice(-20);}
export function validateArcade(s){const q=state(s);if(q===undefined)return true;const result=r=>r&&int(r.round)&&r.round<5&&int(r.choice)&&r.choice<3&&[0,1,3].includes(r.points)&&typeof r.label==='string';const score=n=>int(n)&&n<=15;
 if(!q||q.version!==1||!int(q.serial)||!(q.lastAge===null||int(q.lastAge))||!int(q.played)||q.played>2||!q.profiles||!Object.entries(q.profiles).every(([id,p])=>game(id)&&p&&int(p.sessions)&&int(p.wins)&&p.wins<=p.sessions&&score(p.best)&&int(p.mastery)&&p.mastery<=100)||!Array.isArray(q.records)||q.records.length>24||!Array.isArray(q.legacy)||q.legacy.length>20)return false;
 const a=q.active;if(a&&(!game(a.game)||!int(a.id)||a.id>q.serial||a.age!==s.age||!int(a.seed)||a.seed>4294967295||!int(a.level)||a.level>2||!int(a.round)||a.round>4||!score(a.score)||!Array.isArray(a.results)||a.results.length!==a.round||!a.results.every(result)||a.results.reduce((n,r)=>n+r.points,0)!==a.score))return false;
 return q.records.every(r=>r&&game(r.game)&&int(r.id)&&r.id<=q.serial&&int(r.age)&&score(r.score)&&[9,12,14].includes(r.benchmark)&&r.won===(r.score>=r.benchmark)&&Array.isArray(r.results)&&r.results.length===5&&r.results.every(result)&&r.results.reduce((n,x)=>n+x.points,0)===r.score)&&q.legacy.every(r=>r&&typeof r.name==='string'&&game(r.game)&&score(r.score));}
