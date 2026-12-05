// Read-only local menu summaries; use the same validators and recovery rules as each game.
export const modeCards=[
 {id:'classic',label:'Classic Life',glyph:'◉',tag:'YOUR LIFE, YOUR RULES',detail:'Grow up, make choices, build relationships and shape your family legacy.',accent:'#176346',ink:'#174B3D',tint:'#E9F4EB',capacity:3},
 {id:'destinies',label:'Alternate Destinies',glyph:'✦',tag:'CHANGE THE STORY',detail:'Explore original fictional worlds, branching timelines and specialist challenges.',accent:'#655092',ink:'#4A3676',tint:'#F0EAF9',capacity:8},
 {id:'mandarin',label:'Mandarin Life',glyph:'汉',tag:'LIVE AND LEARN',detail:'Learn Hanzi, Pinyin and meaning through life choices, from Beginner to Immersion.',accent:'#A4422B',ink:'#85351F',tint:'#FFF0E5',capacity:3}
];
export function summarizeMode(rows,capacity,preferred=0,nameOf=g=>g.name,ageOf=g=>g.age,aliveOf=g=>g.alive){
 const saved=rows.map((r,i)=>({r,i})).filter(x=>x.r?.game),invalid=rows.filter(r=>r?.invalid).length;
 const entry=saved.find(x=>x.i===preferred)||saved[0];
 const preview=entry?{name:String(nameOf(entry.r.game)||'Saved life').slice(0,48),age:ageOf(entry.r.game),alive:aliveOf(entry.r.game),recovered:entry.r.source!=='primary',slot:entry.i+1}:null;
 return {count:saved.length,capacity,invalid,preview,available:capacity-saved.length-invalid};
}
export function menuSummaryText(summary){
 if(!summary)return 'Checking saved lives…';
 if(summary.error)return 'Save status unavailable · existing data unchanged';
 const {count,capacity,invalid}=summary;
 return count+' / '+capacity+' saved '+(capacity===8?'timelines':'lives')+(invalid?' · '+invalid+' protected unreadable '+(invalid===1?'slot':'slots'):'');
}

export const chooserRoot=view=>({view:['load','new'].includes(view)?view:'modes',filter:'all',history:[]});
export function chooserOpen(state,view,filter='all'){return {view,filter,history:[...state.history,{view:state.view,filter:state.filter}].slice(-12)};}
export function chooserBack(state){const prior=state.history.at(-1);return prior?{...prior,history:state.history.slice(0,-1)}:null;}
