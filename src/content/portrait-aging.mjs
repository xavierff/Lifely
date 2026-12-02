// Cosmetic-only life-stage proportions. These are stylized illustrations, not predictions.
const stages={
 baby:{width:46,height:42,top:19,radius:21,shoulders:36,hairHeight:8,eyeTop:20,eyeGap:11,mouthTop:32,lines:0},
 child:{width:44,height:46,top:15,radius:20,shoulders:43,hairHeight:15,eyeTop:23,eyeGap:10,mouthTop:35,lines:0},
 teen:{width:39,height:49,top:12,radius:18,shoulders:48,hairHeight:17,eyeTop:24,eyeGap:9,mouthTop:37,lines:0},
 adult:{width:40,height:50,top:11,radius:18,shoulders:55,hairHeight:16,eyeTop:24,eyeGap:9,mouthTop:38,lines:0},
 mature:{width:42,height:51,top:10,radius:17,shoulders:56,hairHeight:15,eyeTop:24,eyeGap:9,mouthTop:38,lines:1},
 elder:{width:41,height:49,top:13,radius:17,shoulders:51,hairHeight:13,eyeTop:23,eyeGap:9,mouthTop:37,lines:2}
};
const bounded=n=>Math.max(0,Math.min(1,n));
export function ageGrey(age){return bounded((age-45)/38);}
export function agedHair(color,age){const amount=ageGrey(age),target=[217,215,209],base=color.match(/[0-9a-f]{2}/gi).map(x=>parseInt(x,16));return '#'+base.map((x,i)=>Math.round(x+(target[i]-x)*amount).toString(16).padStart(2,'0')).join('').toUpperCase();}
export function portraitGeometry(stage,style=0){const g=stages[stage]||stages.adult;return {...g,hairHeight:g.hairHeight+(stage==='baby'?0:style===0?-2:style===2?3:1)};}
export const previewAges=[{age:0,label:'Baby'},{age:8,label:'Child'},{age:16,label:'Teen'},{age:30,label:'Adult'},{age:52,label:'Mature'},{age:78,label:'Elder'}];
