// Derived lifetime progression: no extra save fields or claimable rewards.
export const arcadeCategories=[{id:'classic',name:'Classic'},{id:'school',name:'School'},{id:'career',name:'Career'},{id:'sport',name:'Sports'},{id:'business',name:'Business'},{id:'entertainment',name:'Studio'}];
export function arcadeGroup(g){return g.group||'classic';}
export function arcadeProgress(games,profiles={}){
 const values=games.map(g=>profiles[g.id]||{sessions:0,best:0,wins:0,mastery:0});
 const sessions=values.reduce((n,p)=>n+p.sessions,0),wins=values.reduce((n,p)=>n+p.wins,0),played=values.filter(p=>p.sessions>0).length,perfect=values.filter(p=>p.best===15).length,mastered=values.filter(p=>p.mastery===100).length,elite=values.filter(p=>p.mastery>=70).length,matchWins=values.reduce((n,p)=>n+(p.competitions?.wins||0),0);
 const milestones=[['first','First session',sessions,1],['explore','Curious player',played,5],['winner','Benchmark hunter',wins,10],['perfect','Perfect five',perfect,5],['elite','Elite specialist',elite,1],['master','Master of a craft',mastered,1],['sport','Competitive spirit',matchWins,5],['veteran','Arcade veteran',sessions,30],['variety','All-rounder',played,15],['completion','Full collection',played,games.length]].map(([id,title,value,target])=>({id,title,value,target,earned:value>=target}));
 return {sessions,wins,played,perfect,mastered,elite,matchWins,total:games.length,milestones,earned:milestones.filter(x=>x.earned).length};
}
export function repeatArcadeSession(q,a){return q.records.some(r=>r.age===a.age&&r.game===a.game);}
export function arcadeReward(won,repeat){return repeat?(won?2:1):(won?4:2);}
