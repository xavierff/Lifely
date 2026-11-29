// Shared palette and presentation-only derivations. No new simulation rules.
export const palette={background:'#101B1E',surface:'#19282D',raised:'#22363C',border:'#3D575B',text:'#F6F5EE',muted:'#B9CBCA',accent:'#D0F3A1',accentInk:'#17291D',gold:'#FFD9A0',danger:'#FFB5AE',blue:'#AFCFEA',plum:'#E0BEDC'};
export const chapterBands=[
 {from:0,to:5,label:'Early childhood',detail:'A world to discover',tone:'#AFCFEA',symbol:'✦'},
 {from:6,to:12,label:'Childhood',detail:'Learning and belonging',tone:'#D0F3A1',symbol:'✧'},
 {from:13,to:17,label:'Teenage years',detail:'Finding your own voice',tone:'#E0BEDC',symbol:'◇'},
 {from:18,to:34,label:'Early adulthood',detail:'Build your own path',tone:'#FFD9A0',symbol:'↗'},
 {from:35,to:59,label:'Midlife',detail:'Choices become legacies',tone:'#AFCFEA',symbol:'◈'},
 {from:60,to:110,label:'Later life',detail:'Reflect, reconnect and pass it on',tone:'#FFD9A0',symbol:'✺'}
];
export function chapterPresentation(age,alive=true){
 const n=Math.min(110,Math.max(0,Number.isFinite(age)?Math.floor(age):0)),index=chapterBands.findIndex(b=>n<=b.to),band=chapterBands[index];
 return {...band,index,age:n,progress:Math.round((n-band.from)/(band.to-band.from)*100),complete:!alive,next:index<chapterBands.length-1?chapterBands[index+1].label:null};
}
export function lifeFeedback(before,after,milestone){
 if(!before||!after||before.lifeId!==after.lifeId||milestone||!after.alive)return null;
 if(after.age>before.age)return 'year';
 if(before.pending!==null&&before.pending!==undefined&&after.pending===null)return 'decision';
 return null;
}

// Presentation only: semantic labels and accessible color pairs for annual story cards.
const eventThemes={
 childhood:['School & childhood','✦',palette.blue],school:['School & childhood','✦',palette.blue],
 relationship:['Relationships','♡',palette.plum],family:['Family','♡',palette.plum],
 career:['Career','↗',palette.gold],business:['Business','↗',palette.gold],money:['Money','◇',palette.gold],
 fame:['Entertainment','✧',palette.gold],health:['Wellbeing','+',palette.accent],pets:['Companions','♡',palette.accent],
 justice:['Justice','§',palette.blue],crime:['Justice','§',palette.blue],legacy:['Later life','◈',palette.blue],
 story:['Continuing story','◇',palette.plum],journey:['Turning point','◇',palette.plum],saga:['Continuing story','◇',palette.plum]
};
export function eventPresentation(event,category){
 const [label,symbol,tone]=eventThemes[category]||['Everyday life','✧',palette.accent];
 const type=event?.origin==='everyday-surprise'?'Unexpected moment':event?.socialStage==='start'?'Personal story':event?.socialStage?'A remembered conversation':event?.arcEnd?'A story returns':event?.arcStart||event?.saga?'A continuing story':'A choice to make';
 return {label,symbol,tone,type,ageStage:!!event?.arcEnd};
}
export function decisionPresentation(last){
 if(!last)return null;
 const number=n=>Number.isFinite(n)&&n!==0,statLabel=k=>({financialSkill:'Financial skill',netWorth:'Net worth'}[k]||k.charAt(0).toUpperCase()+k.slice(1));
 const metrics=Object.entries(last.changes||{}).filter(([,n])=>number(n)).map(([k,n])=>({key:k,label:statLabel(k),delta:n,direction:(k==='stress'?n<0:n>0)?'positive':'negative'}));
 for(const [i,b] of (last.bonds||[]).entries())if(number(b.change))metrics.push({key:'bond-'+i,label:b.name+' bond',delta:b.change,direction:b.change>0?'positive':'negative'});
 if(number(last.netWorth))metrics.push({key:'worth',label:'Net worth',delta:last.netWorth,direction:last.netWorth>0?'positive':'negative',money:true});
 const relation=last.social?{name:last.social.name,metrics:['bond','trust','rivalry'].filter(k=>number(last.social[k])).map(k=>({key:'social-'+k,label:statLabel(k),delta:last.social[k],direction:(k==='rivalry'?last.social[k]<0:last.social[k]>0)?'positive':'negative'}))}:null;
 return {title:last.title,choice:last.choice,metrics,relation,ripple:last.ripple||null,theme:eventPresentation(null,last.category)};
}
export function chapterTransition(before,after){
 if(!before||!after||!after.alive||before.lifeId!==after.lifeId||after.age<=before.age)return null;
 const from=chapterPresentation(before.age),to=chapterPresentation(after.age);
 return from.index!==to.index?{lifeId:after.lifeId,age:after.age,from:from.label,to:to.label,detail:to.detail,tone:to.tone,symbol:to.symbol}:null;
}
