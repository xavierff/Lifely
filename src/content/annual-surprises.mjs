// Appended authored annual stories. No generated title/premise variants.
// Each origin has two different future chapters and a third no-commitment option.
const rows=[["class-pet",6,12,"childhood",null,"The class mascot escapes","A toy mascot disappears from the classroom display. Your classmates form competing search teams.","Lead a dramatic but harmless search","Make a lost-and-found poster","Leave the search to the teacher","The mascot's secret fan club","The search has become a school tradition. Students invite you to invent a new mascot adventure.","Create a silly adventure story","Let younger students take the lead","The unexpected poster prize","Your old lost-and-found poster appears in a school art display. The organizer asks you to contribute another design.","Make a new design","Thank the organizer and decline"],["lunch-stage",6,12,"childhood",null,"A lunchroom talent show","A classmate starts a spontaneous talent show using only spoken jokes and harmless impressions.","Tell a ridiculous original joke","Offer to organize the performers","Watch from your seat","Your first tiny comedy audience","Students remember your joke and invite you to a school performance.","Write a new joke","Cheer the other performers","A surprise invitation to host","Your organized lunchroom show inspires a teacher to invite you to host a class activity.","Accept the hosting role","Offer help behind the scenes"],["birthday-mix",6,14,"family","parent","The birthday with the wrong theme","A family celebration arrives with decorations for a completely different theme. Everyone notices at once.","Invent a new theme from the decorations","Help quietly rearrange the room","Enjoy the party as it is","The birthday tradition nobody planned","The family remembers the improvised theme and suggests repeating it at the next celebration.","Bring a new funny theme","Let someone else invent this year's theme","The secret party planner","Your practical help at the earlier celebration is remembered when a new event needs volunteers.","Help organize a small celebration","Enjoy being a guest"],["rumor-club",13,18,"relationship",null,"The mysterious club rumor","Someone claims you have been nominated to lead a school club you have never joined.","Attend an open meeting and ask about it","Correct the rumor with a friendly joke","Ignore the rumor","An invitation you actually earned","The club remembers your visit and invites you to help with a new student project.","Try the project","Decline and pursue another interest","The joke becomes a club poster","The club wants to reuse your humorous correction on a recruitment poster, with your permission.","Approve the harmless poster","Keep the joke out of publicity"],["school-award",13,18,"childhood",null,"The wrong award announcement","Your name is called for a school award intended for another student.","Correct the mistake in front of everyone","Speak to the organizer privately","Wait for the organizer to notice","The honest announcement","A student committee remembers your public correction and asks you to help plan a fair awards ceremony.","Join the committee","Wish them well","A quiet thank-you","The awards organizer recalls your discreet correction and asks whether you will review the next program.","Review the names carefully","Decline the volunteer work"],["friend-secret",15,65,"relationship","friend","A friend’s accidental confession","A friend tells you about an unexpected hobby, then worries that the group will tease them.","Encourage their interest privately","Ask if they want you to join the hobby","Respect their privacy and change the subject","The hobby becomes a real achievement","Your earlier encouragement helped create room for a friend to pursue an unusual interest. An exhibition invites you to visit.","Attend and celebrate their work","Send a private note of congratulations","The shared hobby invitation","A former hobby group sends an invitation to an open practice session after you once expressed interest.","Try the session","Keep the memory without returning"],["date-menu",18,90,"relationship","partner","The disastrous menu translation","On a date, an oddly translated menu leads to a harmless mix-up that makes both of you laugh.","Turn the mix-up into a shared joke","Ask the staff politely for clarification","Choose something familiar","A menu joke remembered","A restaurant visit reminds you of the old date mix-up. It could become a playful personal tradition.","Try another unfamiliar menu item","Choose a familiar favorite","A recommendation from the old venue","A restaurant you once visited announces a small food event inspired by customer feedback.","Visit the event","Read about it from home"],["office-call",20,70,"career","job","The presentation with the wrong slides","A workplace presentation opens on a harmless set of personal holiday photos instead of the intended report.","Acknowledge the mix-up and recover","Pause and ask a colleague for assistance","Reschedule the presentation if possible","The confident comeback","A professional workshop invites speakers to discuss recovering gracefully from ordinary presentation mistakes.","Share your experience","Attend as a listener","The better presentation checklist","A former workplace initiative asks for input on a checklist to prevent presentation mix-ups.","Contribute a practical checklist","Leave the initiative to its current team"],["neighbor-music",18,100,"personal",null,"The mysterious neighborhood singer","An amateur singer rehearses loudly nearby, then posts an invitation to a community concert.","Attend the concert with curiosity","Offer friendly feedback only if invited","Enjoy your evening elsewhere","An unexpected community concert","The earlier concert has inspired a new neighborhood performance night.","Perform something simple","Support the audience","An invitation to give feedback","The organizers of a local performance workshop ask for constructive audience comments.","Offer a thoughtful suggestion","Keep your free time"],["flea-find",18,100,"personal",null,"A box of forgotten photographs","At a flea market you spot a box of unclaimed photographs and a seller who wants to find the original owners.","Help with a privacy-conscious search","Suggest a local lost-property notice","Continue browsing","A lost memory finds a home","The search you helped start has inspired a local history volunteer project.","Join a voluntary session","Celebrate the project from afar","The notice board reunion","A local lost-property notice board now hosts a small event about returning lost belongings.","Volunteer for the event","Leave the work to the organizers"],["garden-rival",55,105,"legacy",null,"The suspiciously enormous pumpkin","At a community garden show an enormous pumpkin wins the attention of every visitor. The growers trade cheerful jokes about their tiny harvests.","Join a friendly growing challenge","Make a funny garden display","Enjoy the exhibition","A friendly garden rematch","The garden show invites returning growers to try another season of friendly competition.","Grow a new entry","Visit as a spectator","The garden's comedy display","The organizers remember the unusual display and invite residents to contribute harmless garden-themed art.","Create another display","Enjoy the other entries"],["retire-trip",60,105,"legacy",null,"The wrong sightseeing bus","On a local day trip you realize the bus is going to a different museum than expected. The driver explains the next safe stop.","Enjoy the unplanned museum visit","Arrange a safe return to your original destination","End the outing and go home","An unexpected museum membership","The museum you discovered announces a program for local residents interested in new subjects.","Try a workshop","Keep the pleasant memory","A guide for confused travelers","A visitor group is creating clearer information for local day trips and invites feedback from past travelers.","Offer practical suggestions","Leave the project to other volunteers"]];
// Scene-specific trade-offs; each entry matches the original order of choices and branches.
const sceneEffects={
 "class-pet": [
  [
   {
    "confidence": 5,
    "social": 4,
    "stress": 3
   },
   {
    "creativity": 5,
    "kindness": 3
   },
   {
    "stress": -2
   }
  ],
  [
   {
    "creativity": 7,
    "social": 3
   },
   {
    "kindness": 5,
    "social": 2
   }
  ],
  [
   {
    "creativity": 6,
    "confidence": 3
   },
   {
    "stress": -2,
    "kindness": 2
   }
  ]
 ],
 "lunch-stage": [
  [
   {
    "confidence": 6,
    "happiness": 4,
    "stress": 2
   },
   {
    "social": 6,
    "kindness": 4
   },
   {
    "happiness": 2,
    "stress": -1
   }
  ],
  [
   {
    "creativity": 7,
    "confidence": 3
   },
   {
    "kindness": 4,
    "happiness": 3
   }
  ],
  [
   {
    "confidence": 6,
    "social": 3,
    "stress": 2
   },
   {
    "kindness": 4,
    "social": 2
   }
  ]
 ],
 "birthday-mix": [
  [
   {
    "creativity": 6,
    "happiness": 4
   },
   {
    "kindness": 5,
    "stress": 2
   },
   {
    "happiness": 3,
    "stress": -2
   }
  ],
  [
   {
    "creativity": 6,
    "social": 3
   },
   {
    "kindness": 3,
    "happiness": 3
   }
  ],
  [
   {
    "social": 4,
    "kindness": 5,
    "stress": 2
   },
   {
    "happiness": 4,
    "stress": -2
   }
  ]
 ],
 "rumor-club": [
  [
   {
    "confidence": 4,
    "social": 4,
    "stress": 2
   },
   {
    "creativity": 4,
    "confidence": 3
   },
   {
    "stress": -3
   }
  ],
  [
   {
    "knowledge": 5,
    "social": 4,
    "stress": 2
   },
   {
    "confidence": 2,
    "stress": -2
   }
  ],
  [
   {
    "creativity": 4,
    "reputation": 3
   },
   {
    "confidence": 2,
    "stress": -1
   }
  ]
 ],
 "school-award": [
  [
   {
    "kindness": 5,
    "reputation": 5,
    "stress": 4
   },
   {
    "kindness": 5,
    "confidence": 2
   },
   {
    "stress": 2,
    "reputation": -2
   }
  ],
  [
   {
    "social": 5,
    "knowledge": 4,
    "stress": 2
   },
   {
    "kindness": 3,
    "stress": -1
   }
  ],
  [
   {
    "knowledge": 5,
    "kindness": 3,
    "stress": 2
   },
   {
    "stress": -2
   }
  ]
 ],
 "friend-secret": [
  [
   {
    "kindness": 6,
    "social": 3
   },
   {
    "social": 5,
    "creativity": 4,
    "stress": 1
   },
   {
    "kindness": 2,
    "stress": -1
   }
  ],
  [
   {
    "happiness": 5,
    "social": 4
   },
   {
    "kindness": 4,
    "happiness": 2
   }
  ],
  [
   {
    "creativity": 6,
    "social": 3,
    "stress": 1
   },
   {
    "happiness": 2,
    "stress": -2
   }
  ]
 ],
 "date-menu": [
  [
   {
    "happiness": 5,
    "creativity": 4
   },
   {
    "social": 4,
    "confidence": 3
   },
   {
    "stress": -3,
    "happiness": 2
   }
  ],
  [
   {
    "confidence": 4,
    "happiness": 4
   },
   {
    "happiness": 3,
    "stress": -2
   }
  ],
  [
   {
    "social": 4,
    "happiness": 4
   },
   {
    "knowledge": 2,
    "stress": -1
   }
  ]
 ],
 "office-call": [
  [
   {
    "confidence": 5,
    "performance": 4,
    "stress": 4
   },
   {
    "social": 4,
    "performance": 3,
    "stress": 2
   },
   {
    "performance": -2,
    "stress": -1
   }
  ],
  [
   {
    "confidence": 6,
    "reputation": 3,
    "stress": 2
   },
   {
    "knowledge": 4,
    "stress": -1
   }
  ],
  [
   {
    "knowledge": 5,
    "performance": 5,
    "stress": 2
   },
   {
    "stress": -2
   }
  ]
 ],
 "neighbor-music": [
  [
   {
    "happiness": 4,
    "social": 4
   },
   {
    "kindness": 4,
    "confidence": 2
   },
   {
    "stress": -3,
    "happiness": 1
   }
  ],
  [
   {
    "confidence": 5,
    "creativity": 4,
    "stress": 3
   },
   {
    "happiness": 4,
    "social": 2
   }
  ],
  [
   {
    "kindness": 4,
    "social": 3
   },
   {
    "stress": -2
   }
  ]
 ],
 "flea-find": [
  [
   {
    "kindness": 6,
    "knowledge": 3,
    "stress": 2
   },
   {
    "kindness": 4,
    "social": 3
   },
   {
    "happiness": 1,
    "stress": -1
   }
  ],
  [
   {
    "kindness": 5,
    "knowledge": 4,
    "stress": 2
   },
   {
    "kindness": 2,
    "happiness": 2
   }
  ],
  [
   {
    "social": 4,
    "kindness": 4,
    "stress": 2
   },
   {
    "stress": -2
   }
  ]
 ],
 "garden-rival": [
  [
   {
    "creativity": 4,
    "confidence": 4,
    "stress": 2
   },
   {
    "creativity": 6,
    "happiness": 3
   },
   {
    "happiness": 3,
    "stress": -2
   }
  ],
  [
   {
    "confidence": 4,
    "knowledge": 5,
    "stress": 2
   },
   {
    "happiness": 4,
    "stress": -2
   }
  ],
  [
   {
    "creativity": 6,
    "social": 2
   },
   {
    "happiness": 4,
    "stress": -2
   }
  ]
 ],
 "retire-trip": [
  [
   {
    "confidence": 4,
    "happiness": 5
   },
   {
    "knowledge": 3,
    "stress": 2
   },
   {
    "stress": -3,
    "happiness": 1
   }
  ],
  [
   {
    "knowledge": 6,
    "social": 3
   },
   {
    "happiness": 3,
    "stress": -1
   }
  ],
  [
   {
    "kindness": 5,
    "knowledge": 4
   },
   {
    "stress": -2
   }
  ]
 ]
};
const makeChoices=(labels,effects)=>labels.map((text,i)=>({text,effects:{...effects[i]}}));
export const surpriseKeys=rows.map(r=>'surprise-'+r[0]);
export function surpriseCards(start){const cards=[];for(const row of rows){const [key,min,max,category,requires,title,prompt,a,b,c,t1,p1,a1,b1,t2,p2,a2,b2]=row,id=start+cards.length,arc='surprise-'+key;
 cards.push({id,title,prompt,min,max,category,requires:requires||undefined,origin:'everyday-surprise',arcStart:arc,followId:id+1,followIds:[id+1,id+2,null],delay:2,choices:makeChoices([a,b,c],sceneEffects[key][0])});
 cards.push({id:id+1,title:t1,prompt:p1,min:0,max:110,category,origin:'everyday-surprise-followup',arcEnd:arc,choices:makeChoices([a1,b1],sceneEffects[key][1])});
 cards.push({id:id+2,title:t2,prompt:p2,min:0,max:110,category,origin:'everyday-surprise-followup',arcEnd:arc,choices:makeChoices([a2,b2],sceneEffects[key][2])});
 }return cards;}
// One random draw is used for both the reserved surprise chance and normal weighted selection.
// Do not displace due stories or repeat a surprise immediately after another.
export function selectAnnualCard(pool,random,weight,allowSurprise=true,surpriseChance=.18){const select=(list,u)=>{const weights=list.map(weight);let v=u*weights.reduce((a,b)=>a+b,0);for(let i=0;i<list.length;i++){v-=weights[i];if(v<=0)return list[i]}return list.at(-1)};
 const surprises=pool.filter(e=>e.origin==='everyday-surprise'),ordinary=pool.filter(e=>e.origin!=='everyday-surprise');
 if(!surprises.length)return select(pool,random);
 if(!ordinary.length)return allowSurprise?select(surprises,random):null;
 if(!allowSurprise)return select(ordinary,random);
 const chance=Math.max(.05,Math.min(.45,Number.isFinite(surpriseChance)?surpriseChance:.18));return random<chance?select(surprises,random/chance):select(ordinary,(random-chance)/(1-chance));
}

// Surprise frequency is a bounded pacing decision, not an extra random draw.
// Due chapters, opening milestones and school reservations retain their existing priority.
export function surpriseChanceFor(s){const random=s.replay?.origin==='random',base=s.age<6?.18:s.age<=18?.35:.30;return Math.min(.45,base+(random?.05:0)+(s.stats?.stress>=75?-.05:0));}
