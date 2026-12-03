// Pure presentation metadata. No outcome, probability or save changes.
const scenes={
 birthday:{sky:'#F5DDB8',ground:'#D9A879',ink:'#8C533D',accent:'#E98573',symbol:'✦',label:'Birthday'},
 graduation:{sky:'#DDE8D3',ground:'#A9C1A0',ink:'#355A48',accent:'#E6B96C',symbol:'◇',label:'Education'},
 wedding:{sky:'#F1DCE5',ground:'#D5B6C7',ink:'#794C68',accent:'#D194AD',symbol:'♡',label:'Wedding'},
 career:{sky:'#D9E9E2',ground:'#9FC5B3',ink:'#315F53',accent:'#E6BB76',symbol:'↗',label:'Career'},
 family:{sky:'#F2DFCA',ground:'#C7AC8F',ink:'#715741',accent:'#D28C77',symbol:'♡',label:'Family'},
 health:{sky:'#DCE8EA',ground:'#A6C6CA',ink:'#315E69',accent:'#E1A494',symbol:'+',label:'Wellbeing'},
 justice:{sky:'#E3E1ED',ground:'#B3AFC8',ink:'#514B72',accent:'#C8A26E',symbol:'§',label:'Justice'},
 everyday:{sky:'#E7ECD9',ground:'#B9C9A2',ink:'#4C6844',accent:'#D9AB69',symbol:'✧',label:'Everyday life'}
};
export function eventArt(event,category){
 const title=String(event?.title||'').toLowerCase();
 let id=/\bbirthday\b/.test(title)?'birthday':/\b(graduation|graduate|diploma)\b/.test(title)?'graduation':/\b(wedding|marriage ceremony)\b/.test(title)?'wedding':({school:'graduation',childhood:'everyday',career:'career',business:'career',money:'career',fame:'career',family:'family',relationship:'family',pets:'family',health:'health',justice:'justice',crime:'justice'})[category]||'everyday';
 return {id,...scenes[id]};
}
// Compact, expressive visual hooks; no fabricated story outcomes.
const comedySymbols={"comedy-pajama-parade":"😴","comedy-tooth-fairy-invoice":"🦷","comedy-crush-microphone":"🎙️","comedy-group-project-puppet":"🧦","comedy-interview-mascot":"🐰","comedy-roommate-fridge":"🍰","comedy-date-two-reservations":"🍽️","comedy-wrong-lunch-meeting":"🥪","comedy-family-recipe":"🍳","comedy-neighborhood-celebrity":"📸","comedy-reunion-name-tag":"👋","comedy-garden-statue":"🦩"};
const dramaSymbols={'relationship-drama-secret-invitation':'💌','relationship-drama-hidden-plan':'🧳','relationship-drama-unopened-letter':'✉️','relationship-drama-family-favorite':'🍽️','relationship-drama-workplace-rumor':'💬','relationship-drama-old-friend-door':'🚪'};
export function storySpotlight(event,category){
 const key=event?.arcStart||event?.arcEnd||'';
 if(event?.schoolLife)return {symbol:event.icon||'🎒',tint:'#E7E2FF',ink:'#51418A',label:'School stories'};
 if(event?.opening)return {symbol:event.icon||'🧸',tint:'#DCEBFF',ink:'#31598C',label:'Little adventures'};
 if(event?.comedy){return {symbol:comedySymbols[key]||'😄',tint:'#FFF0C8',ink:'#75470B',label:event.arcEnd?'Remember this?':'Plot twist!'};}
 if(event?.relationshipDrama||event?.socialStage)return {symbol:dramaSymbols[key]||'💬',tint:'#F7DFEB',ink:'#852D58',label:event.arcEnd?'The story continues':'Relationship drama'};
 if(event?.origin==='everyday-surprise')return {symbol:'🎉',tint:'#FFF0C8',ink:'#75470B',label:'Plot twist!'};
 if(event?.arcEnd)return {symbol:'📖',tint:'#DFE8FA',ink:'#32538B',label:'The story continues'};
 const kinds={childhood:['🎒','#DCEBFF','#31598C'],school:['🎓','#DCEBFF','#31598C'],education:['🎓','#DCEBFF','#31598C'],relationship:['💗','#F7DFEB','#852D58'],family:['🏡','#F7DFEB','#852D58'],career:['💼','#FCE9C9','#775016'],money:['💰','#D9F0DC','#29623C'],health:['🩺','#D9F0DC','#29623C'],justice:['⚖️','#E6E2F5','#54427D'],crime:['⚖️','#E6E2F5','#54427D']};
 const [symbol,tint,ink]=kinds[category]||['✨','#E4EAD3','#405F30'];return {symbol,tint,ink,label:'A moment in your life'};
}
export const eventArtIds=Object.freeze(Object.keys(scenes));

// Use only milestones that the engine has actually reported; don't assume a promotion or wedding.
export function milestoneArtwork(moment){
 const titles=moment?.titles||[];
 if(titles.some(t=>t==='A marriage begins'))return {event:{title:'Wedding'},category:'family'};
 if(titles.some(t=>t.startsWith('Welcomed ')))return {event:{title:'Family milestone'},category:'family'};
 if(titles.some(t=>t==='Education milestone'))return {event:{title:'Education milestone'},category:'school'};
 if(titles.some(t=>/^Reached age \d+$/.test(t)))return {event:{title:'Birthday'},category:'everyday'};
 return null;
}
