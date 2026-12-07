// Small, authored events occurring on the annual simulation clock.
// The independent deterministic selection never consumes the main simulation RNG.
const age=n=>Number.isInteger(n)&&n>=0&&n<=110;
const hash=value=>{let h=2166136261;for(const c of String(value))h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0;};
const event=(id,category,min,max,text,options={})=>({id,category,min,max,text,...options});
const family=['parent','sibling','grandparent'],friends=['friend','sibling'],close=['partner','friend','sibling','parent','child'];
export const ordinaryIncidents=[
 event('shoelaces','childhood',3,7,'I tried tying my shoelaces without help and somehow tied the two shoes together. {name} helped me untangle the mess.',{roles:family,personMin:8}),
 event('fort','childhood',4,10,'{name} and I built a blanket fort. We decided it was our secret headquarters.',{roles:family,personMin:5,callback:'{name} and I remembered the blanket fort we built when I was little.'}),
 event('crayon','childhood',3,8,'I tried drawing an animal from memory. Even I could not tell what animal it was.'),
 event('schoolbag','childhood',6,12,'I packed my schoolbag carefully, then realized I had put a toy where my school supplies should have been.'),
 event('reading','childhood',5,10,'{name} read a story with me. I kept asking what happened to the characters after the ending.',{roles:family,personMin:12}),
 event('lost-tooth','childhood',5,9,'I lost a baby tooth and spent the rest of the day investigating the new gap in my smile.'),
 event('paper-plane','childhood',7,12,'I folded a paper airplane that flew straight back toward me. My second attempt was much better.'),
 event('made-up-game','childhood',6,12,'{name} and I invented a game with rules so complicated that we forgot them halfway through.',{roles:friends,personMin:5,callback:'{name} and I laughed about the ridiculous game we once invented.'}),
 event('school-presentation','teen',11,17,'I practiced a school presentation at home. I forgot my opening sentence during rehearsal, but managed to start again.'),
 event('school-gossip','teen',12,18,'I heard a rumor at school and decided not to pass it on because I did not know if it was true.'),
 event('teen-style','teen',13,19,'I tried a different hairstyle and spent far too long deciding whether I liked it.'),
 event('awkward-joke','teen',12,19,'I told a joke to {name} that made absolutely no sense. We laughed anyway.',{roles:friends,personMin:10,callback:'{name} brought up the terrible joke I once told. Apparently it was memorable after all.'}),
 event('private-diary','teen',11,19,'I started writing down things I wished I could say out loud. It helped me organize my thoughts.'),
 event('teen-argument','teen',13,19,'{name} and I disagreed over how I should spend my free time. We stopped the conversation before it became a bigger argument.',{roles:family,personMin:16,callback:'{name} and I talked again about our old disagreement over my free time. We understood each other a little better.',delay:3}),
 event('first-crush','teen',13,19,'I caught myself daydreaming about someone I liked. I was not ready to tell them how I felt.'),
 event('recipe','everyday',16,85,'I tried following a recipe and misread one of the instructions. The result looked nothing like the picture.'),
 event('shopping-list','everyday',18,85,'I went through my shopping list and realized I had written the same thing three times. At least I knew what I was looking for.'),
 event('wrong-door','everyday',18,90,'I walked toward the wrong entrance, noticed my mistake and pretended I had been checking the sign.'),
 event('neighbor','everyday',18,100,'I exchanged a friendly greeting with someone in my neighborhood. It was a small but pleasant moment.'),
 event('old-song','everyday',18,105,'I heard a familiar song that reminded me of being younger. I stopped for a moment to enjoy it.'),
 event('umbrella','everyday',18,95,'I checked the weather, left my umbrella behind and immediately regretted the decision when it started raining.'),
 event('keys','everyday',18,95,'I searched for my keys before realizing I was holding them. I had to laugh at myself.'),
 event('date-plan','relationship',18,95,'{name} and I tried to plan a quiet evening together. We took so long deciding what to do that the planning became the evening.',{roles:['partner'],personMin:18,callback:'{name} reminded me of the evening we spent making plans instead of actually going anywhere.'}),
 event('inside-joke','relationship',16,100,'{name} and I came up with an inside joke that would make no sense to anyone else.',{roles:close,personMin:13,callback:'{name} repeated our old inside joke. I was surprised we both still remembered it.'}),
 event('friend-advice','relationship',18,100,'{name} and I talked about a difficult decision. I appreciated having someone willing to listen.',{roles:['friend','partner','sibling'],personMin:18,callback:'{name} and I checked in on each other again after our earlier conversation.'}),
 event('work-email','career',18,75,'I spotted an embarrassing typo in a work message just before sending it. I read the whole thing twice after that.',{job:true}),
 event('work-meeting','career',18,75,'I arrived prepared for a work discussion and realized I had prepared notes for the wrong topic. I had to think on my feet.',{job:true}),
 event('work-idea','career',18,75,'An idea came to me during a break at work. I wrote it down so I would not forget it.',{job:true}),
 event('work-lunch','career',18,75,'A conversation during a work break reminded me that everyone has a life outside their job.',{job:true}),
 event('work-praise','career',18,75,'I finished a difficult piece of work and felt proud of the effort I had put into it.',{job:true}),
 event('child-question','parenthood',18,90,'{name} asked me a surprisingly difficult question. I had to admit that I did not know the answer.',{roles:['child'],personMin:4,personMax:12,callback:'{name} and I remembered the question I could not answer when they were younger.'}),
 event('child-drawing','parenthood',18,85,'{name} showed me a drawing they had made. I asked them to explain every part of it.',{roles:['child'],personMin:3,personMax:10,callback:'{name} and I recalled the drawing they proudly showed me years ago.'}),
 event('child-cooking','parenthood',18,95,'{name} and I tried preparing something simple together. The conversation was more memorable than the result.',{roles:['child'],personMin:8,callback:'{name} and I joked about our earlier attempt at cooking together.'}),
 event('child-independent','parenthood',30,100,'I listened as {name} talked about their own plans. It struck me how much more independent they had become.',{roles:['child'],personMin:18}),
 event('family-story','family',16,105,'{name} told me a story from their younger days that I had never heard before.',{roles:['parent','grandparent','sibling'],personMin:20,callback:'{name} and I returned to a story they had told me years earlier.'}),
 event('family-recipe','family',12,100,'{name} and I discussed a family recipe. We could not agree on exactly how it was supposed to be made.',{roles:family,personMin:16,callback:'{name} brought up the family recipe we once disagreed about. We still remembered both versions.'}),
 event('retirement-morning','retirement',60,105,'I enjoyed a slow morning without thinking about a work schedule.',{retired:true}),
 event('retirement-past','retirement',60,105,'I thought about some of the decisions I made during my working years. A few still made me smile.',{retired:true}),
 event('old-friend','later-life',60,108,'{name} and I talked about how different our lives were years ago.',{roles:['friend','sibling','partner'],personMin:40,callback:'{name} and I caught up again and added another story to our collection of shared memories.'}),
 event('grandchild','later-life',45,108,'{name} asked me what life was like when I was young. I told them about some of the things I remembered.',{roles:['grandchild'],personMin:5,callback:'{name} asked me to tell another story about my younger days.'}),
 event('older-hobby','later-life',60,108,'I revisited an old interest and enjoyed doing something without needing to be especially good at it.'),
 event('old-photographs','later-life',60,108,'I looked through a few old memories and thought about how much my life had changed.'),
 event("first-puddle","childhood",3,5,"On a rainy afternoon, I jumped into a puddle that looked much shallower than it was. {name} helped me dry my socks, and we laughed at the splash.",{"roles":["parent","grandparent","sibling"],"personMin":8,"callback":"{name} reminded me of the enormous splash I made in a puddle when I was little.","delay":3}),
 event("teddy-hospital","childhood",3,6,"I made a pretend hospital for my toys. I gave a stuffed animal a paper bandage and announced that it needed three days of rest."),
 event("little-chef","childhood",4,7,"In the kitchen, {name} let me help stir a bowl of batter. I tried to look professional, even after flour landed on my nose.",{"roles":["parent","grandparent"],"personMin":18,"callback":"While we were talking about food, {name} remembered the day I covered my nose in flour.","delay":4}),
 event("cardboard-rocket","childhood",4,8,"I turned a cardboard box into a rocket. The controls were drawn in crayons, and I declared the living room to be another planet."),
 event("bedtime-questions","childhood",3,7,"At bedtime I asked {name} why the moon seemed to follow us. One question turned into several more, long after I was supposed to be asleep.",{"roles":["parent","grandparent"],"personMin":18,"callback":"{name} remembered my endless bedtime questions about the moon. We smiled at how curious I had been.","delay":4}),
 event("playground-map","childhood",5,9,"I drew a treasure map of the playground. The treasure turned out to be a particularly shiny pebble, but I was delighted."),
 event("paper-crown","childhood",5,9,"I made a paper crown at home and insisted that everyone had to address me as royalty until it fell apart."),
 event("rainy-window","childhood",3,7,"I watched raindrops race down a window and invented names for the fastest ones."),
 event("school-library","childhood",6,12,"In the school library I picked a book because of its ridiculous cover. By the end of the afternoon I wanted to know how the story ended."),
 event("playground-peace","childhood",7,12,"A playground game stopped when two children disagreed about the rules. I listened to both sides and watched the game begin again."),
 event("school-art-wall","childhood",6,11,"At school I noticed a drawing displayed on the wall. It made me want to try a different style the next time I drew something."),
 event("classroom-clock","childhood",8,12,"I was so absorbed in a classroom puzzle that I barely noticed the bell. The solution stayed in my head all the way home."),
 event("teen-music","teen",12,17,"I played a favorite song for {name}. We disagreed about the best part, then ended up listening to it again.",{"roles":["friend","sibling"],"personMin":11,"callback":"{name} mentioned the song we used to argue about. Hearing its name brought that afternoon back.","delay":3}),
 event("teen-debate","teen",13,18,"During a school discussion I had an opinion but could not find the right words quickly enough. Later I thought of exactly what I wanted to say."),
 event("teen-stage","teen",12,17,"At a school event I watched a nervous student step onto the stage. Their performance reminded me that confidence can take practice."),
 event("teen-future","teen",15,18,"{name} asked what I wanted to do after school. I realized that I had several ideas but no clear favorite yet.",{"roles":["parent","grandparent"],"personMin":25,"callback":"{name} remembered asking me about my future before I finished school. We talked about how my plans had changed.","delay":4}),
 event("teen-friend-ritual","teen",12,19,"{name} and I started rating our snacks as if we were food critics. Our ridiculous descriptions made an ordinary break much more entertaining.",{"roles":["friend","sibling"],"personMin":11,"callback":"{name} brought back our old joke about being snack critics. It was still as silly as ever.","delay":4}),
 event("teen-invitation","teen",13,18,"A school gathering was coming up, and I spent time thinking about whether I preferred a busy crowd or a small group of friends."),
 event("campus-seat","education",18,35,"In a study session I found a quiet seat and watched the room gradually fill with other students. An unfamiliar subject began to feel a little less intimidating.",{"studying":true}),
 event("campus-notes","education",18,35,"I reviewed my class notes and found a question I had written in the margin. Working out the answer was more satisfying than simply memorizing it.",{"studying":true}),
 event("first-shift-reflection","career",16,24,"After a shift, I thought about how different it felt to earn money myself. The work was not always exciting, but it was my own responsibility.",{"partTime":true}),
 event("career-lunch-idea","career",18,75,"During a work break I sketched out a possible improvement to the way I organized my tasks. It was a small idea, but worth remembering.",{"job":true}),
 event("career-commute","career",18,75,"On my way home from work I realized I was still thinking about a problem from the day. I decided to give myself time to switch off.",{"job":true}),
 event("business-window","career",18,90,"I looked over the business with fresh eyes and noticed a few things I wanted to improve. I wrote them down instead of trying to fix everything at once.",{"business":true}),
 event("partner-quiet-evening","relationship",18,100,"{name} and I spent part of the evening talking without looking at the time. It felt good to hear what had been on their mind.",{"roles":["partner"],"personMin":18,"callback":"{name} remembered the evening when we had talked without watching the clock.","delay":3}),
 event("friend-old-photo","relationship",18,105,"{name} and I looked back on an old photograph and noticed how much our tastes had changed.",{"roles":["friend"],"personMin":18,"callback":"{name} mentioned that old photograph again. We laughed about how different we used to look.","delay":4}),
 event("first-home-corner","everyday",18,100,"I looked around my own home and thought about which corner felt most like me. A small familiar detail made the place feel personal.",{"property":true}),
 event("journey-memory","everyday",18,105,"A memory of a previous trip came to mind while I was going about an ordinary day. I wondered what I might notice if I ever went back.",{"travel":true}),
 event("child-bedtime-story","parenthood",18,95,"{name} asked me to tell a story, then interrupted with so many suggestions that we ended up inventing the plot together.",{"roles":["child"],"personMin":3,"personMax":10,"callback":"{name} remembered inventing stories with me as a child. I was delighted that they still remembered.","delay":5}),
 event("family-keepsake","family",25,105,"{name} and I talked about a family keepsake and why it mattered. Its story seemed more important than its value.",{"roles":["parent","grandparent","child","sibling"],"personMin":18,"callback":"{name} brought up the family keepsake we had discussed. We remembered its story together.","delay":4}),
 event("grandchild-question","later-life",45,108,"{name} asked what I enjoyed doing when I was their age. I tried to explain a childhood habit that seemed perfectly ordinary to me at the time.",{"roles":["grandchild"],"personMin":6,"personMax":18,"callback":"{name} remembered our conversation about my childhood and asked another question.","delay":3}),
 event("retirement-project","retirement",60,108,"I set aside an afternoon to work on a small personal project. It felt good to decide how slowly or quickly I wanted to proceed.",{"retired":true})
];
const byId=new Map(ordinaryIncidents.map(x=>[x.id,x]));
const format=(text,person)=>text.replaceAll('{name}',person?.name||'someone close to me');
const state=s=>(s.ordinaryLife??={version:1,lastAge:null,records:[]});
const candidates=(s,d)=>s.people.filter(p=>p.alive&&d.roles.includes(p.role)&&p.bond>=40&&p.age>=(d.personMin??0)&&p.age<=(d.personMax??110)).sort((a,b)=>b.bond-a.bond||a.id-b.id);
export function eligibleOrdinaryIncidents(s){
 if(!s.alive||s.age<3||s.justice?.years>0)return [];
 return ordinaryIncidents.filter(d=>s.age>=d.min&&s.age<=d.max&&(!d.job||s.job)&&(!d.retired||s.retired)&&(!d.studying||s.study)&&(!d.partTime||s.partTime?.active)&&(!d.business||s.business)&&(!d.property||s.properties?.some(x=>x.id==='house'||x.id==='apartment'))&&(!d.travel||s.world?.travel?.stamps?.length)&&(!d.roles||candidates(s,d).length));
}
export function ordinaryLifeYear(s,ctx){
 if(!s.alive||s.age<3||s.age>110||s.justice?.years>0)return null;
 const q=state(s);if(q.lastAge===s.age)return null;q.lastAge=s.age;
 // Resolve at most one callback this year, using the original participant identity.
 for(const row of q.records){
  if(row.status!=='scheduled'||row.dueAge>s.age)continue;
  const p=s.people.find(x=>x.id===row.personId&&x.alive);
  if(!p||s.age>row.dueAge+2){row.status='missed';continue;}
  const d=byId.get(row.id);if(!d?.callback){row.status='missed';continue;}
  row.status='remembered';row.returnAge=s.age;row.returnText=format(d.callback,p);
  ctx.bond(s,p,2,'Remembered: '+row.text);
  ctx.add(s,'A shared everyday memory returned.','story',row.returnText);
  break;
 }
 const key=(s.lifeId||s.name)+':'+s.generation+':'+s.age;
 // One ordinary incident at most; quieter years remain possible.
 if(hash(key+':ordinary')%5===0)return null;
 const pool=eligibleOrdinaryIncidents(s),recent=new Set(q.records.filter(r=>s.age-r.age<8).map(r=>r.id)),seen=new Set(q.records.map(r=>r.id));
 const unused=pool.filter(d=>!seen.has(d.id)),available=unused.length?unused:pool.filter(d=>!recent.has(d.id));
 if(!available.length)return null;
 const d=available[hash(key+':choice')%available.length],people=d.roles?candidates(s,d):[],p=people.length?people[hash(key+':person')%Math.min(people.length,3)]:null;
 const text=format(d.text,p),due=d.callback&&p&&s.age+(d.delay||2)<=110?s.age+(d.delay||2):null;
 const row={id:d.id,age:s.age,personId:p?.id??null,personName:p?.name??null,text,dueAge:due,status:due===null?'closed':'scheduled'};
 q.records.push(row);q.records=q.records.slice(-48);
 // Record the interaction now; only later remembered events change the bond.
 if(p)ctx.bond(s,p,0,'Everyday memory: '+text);
 ctx.add(s,'Everyday moment: '+d.id.replaceAll('-',' ')+'.','story',text);
 return row;
}
export function validateOrdinaryLife(q){
 if(q===undefined)return true;
 return !!q&&q.version===1&&(q.lastAge===null||age(q.lastAge))&&Array.isArray(q.records)&&q.records.length<=48&&q.records.every(r=>{
  const d=byId.get(r?.id);if(!d||!age(r.age)||r.age<d.min||r.age>d.max||typeof r.text!=='string'||r.text.length>1000||!['scheduled','closed','remembered','missed'].includes(r.status))return false;
  if(d.roles?(!Number.isInteger(r.personId)||r.personId<1||typeof r.personName!=='string'):(r.personId!==null||r.personName!==null))return false;
  if(r.status==='closed')return r.dueAge===null;
  if(!d.callback||!age(r.dueAge)||r.dueAge<=r.age||!r.personId)return false;
  if(r.status==='remembered')return age(r.returnAge)&&r.returnAge>=r.dueAge&&r.returnAge<=r.dueAge+2&&typeof r.returnText==='string'&&r.returnText.length<=1000;
  return true;
 });
}
