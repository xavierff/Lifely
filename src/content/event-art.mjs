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
