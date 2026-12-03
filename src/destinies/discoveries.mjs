// Finite local discovery ledger. No rewards, purchases, or timeline-slot consumption.
import {originProfiles} from './origin-profiles.mjs';
import {turningPoints} from './turning-points.mjs';
import {specialistChallenges,challengeSpec} from './specialist-challenges.mjs';
const names={tide:'Mira Venn',crown:'Sera Anvik',echo:'Ivo Keel'};
export const backgroundCards=Object.entries(originProfiles).flatMap(([pack,rows])=>[{id:pack+':origin',title:'Original opening',character:names[pack]},{id:pack+':later',title:'One year later',character:names[pack]},...rows.map(o=>({id:pack+':'+o.id,title:o.title,character:names[pack]}))]);
export const turningCards=Object.entries(turningPoints).flatMap(([pack,rows])=>rows.flatMap(t=>t.choices.map(c=>({id:pack+':'+t.id+':'+c.id,title:t.title,response:c.label,character:names[pack]}))));
export const challengeCards=Object.entries(specialistChallenges).flatMap(([pack,rows])=>rows.map(c=>({id:pack+':'+c.id,title:c.title,character:names[pack]})));
const score=x=>Number.isInteger(x)&&x>=0&&x<=9;
const unique=(rows,cards)=>Array.isArray(rows)&&rows.length<=cards.length&&new Set(rows).size===rows.length&&rows.every(x=>cards.some(c=>c.id===x));
const scoreMap=(x,ids)=>!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).length<=ids.length&&Object.entries(x).every(([k,v])=>ids.includes(k)&&score(v));
export function validChallengeBests(s,pack){
 const b=s.challengeBests;if(b===undefined)return true;
 return scoreMap(b,(specialistChallenges[pack]||[]).map(c=>c.id))&&(!s.person||!Object.keys(b).length);
}
export function rememberChallenge(s,pack,receipt){
 if(!receipt.challenge||!challengeSpec(pack,receipt.challenge))return;
 const b=s.challengeBests??={};b[receipt.challenge]=Math.max(b[receipt.challenge]??0,receipt.score);
}
export const freshDiscoveries=()=>({backgrounds:[],turns:[],scores:{},forked:false});
export function validDiscoveries(x){return x===undefined||!!x&&unique(x.backgrounds,backgroundCards)&&unique(x.turns,turningCards)&&scoreMap(x.scores,challengeCards.map(c=>c.id))&&typeof x.forked==='boolean';}
export function mergeDiscoveries(old,games){
 const prior=validDiscoveries(old)&&old?old:freshDiscoveries(),backgrounds=new Set(prior.backgrounds),turns=new Set(prior.turns),scores={...prior.scores};let forked=prior.forked;
 for(const g of games){const s=g.state;if(s.person)continue;
  // Older founding-life saves without origin metadata cannot distinguish the original and later opening.
  if(!s.alive&&g.origin!==undefined)backgrounds.add(g.pack+':'+g.origin);
  if(g.parent!==null&&g.parent!==undefined)forked=true;
  for(const r of s.turningRecords||[])turns.add(g.pack+':'+r.id+':'+r.choice);
  for(const [id,value] of Object.entries(s.challengeBests||{})){const key=g.pack+':'+id;scores[key]=Math.max(scores[key]??0,value);}
  const r=s.boardReceipt;if(r?.challenge){const key=g.pack+':'+r.challenge;scores[key]=Math.max(scores[key]??0,r.score);}
 }
 return {backgrounds:[...backgrounds].sort(),turns:[...turns].sort(),scores:Object.fromEntries(Object.entries(scores).sort(([a],[b])=>a.localeCompare(b))),forked};
}
export function discoveryView(x){const d=x||freshDiscoveries();return {backgrounds:backgroundCards.map(c=>({...c,unlocked:d.backgrounds.includes(c.id)})),turns:turningCards.map(c=>({...c,unlocked:d.turns.includes(c.id)})),challenges:challengeCards.map(c=>({...c,best:d.scores[c.id]??null})),backgroundCount:d.backgrounds.length,turnCount:d.turns.length,challengeCount:Object.keys(d.scores).length,perfectCount:Object.values(d.scores).filter(x=>x===9).length,forked:d.forked};}
