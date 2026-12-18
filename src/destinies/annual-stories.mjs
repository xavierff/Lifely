// Original yearly dilemmas, independent of the opening story graph.
// "steady" is a viable low-risk route; the alternatives trade resources, reputation or bonds.
const choice=(id,label,delta,outcome,echo)=>({id,label,delta,outcome,echo});
const scene=(id,title,body,...choices)=>({id:'annual:'+id,title,body,choices,annual:true,days:0});
const steady=(label,outcome,echo)=>choice('steady',label,{},outcome,echo);
const bold=(label,delta,outcome,echo)=>choice('bold',label,delta,outcome,echo);
const kind=(label,delta,outcome,echo)=>choice('kind',label,delta,outcome,echo);

export const annualStories={
 tide:[
  scene('tide-bell','The bell that rang at noon','A harbor alarm rings in clear weather. The crowd laughs, but a young apprentice insists the signal meant something.',
   steady('Check the log before making a statement','I checked the records and avoided a public accusation.','The apprentice saved a copy of my careful notes.'),
   bold('Publicly test the alarm',{mastery:5,energy:-8,reputation:3},'I led a live test of the unusual signal.','The harbor still talks about the test I led.'),
   kind('Hear the apprentice out',{bond:6,world:4,energy:-4},'I listened and helped the apprentice learn the system.','The apprentice remembers being taken seriously.')),
  scene('tide-festival','The impossible regatta','A floating festival is about to begin, but its organizer has miscalculated the tide. Fixing it would mean missing your own celebration.',
   steady('Send the organizer the corrected forecast','I passed on the forecast and left the decision with the crew.','The organizers now check forecasts before celebrations.'),
   bold('Redesign the launch plan',{world:7,mastery:4,energy:-12},'I spent the festival rebuilding the launch plan.','The revised launch plan became a local tradition.'),
   kind('Help the smallest boats reach shelter',{bond:7,world:4,energy:-5},'I helped the crews that had the least room to maneuver.','The small-boat crews remember who helped them.')),
  scene('tide-contract','The merchant’s impossible deadline','A trader offers an unusually lucrative contract for pressure work, but wants the result before the next safety review.',
   steady('Decline the rushed deadline','I refused to promise work I could not responsibly finish.','Word spread that I keep realistic deadlines.'),
   bold('Negotiate a smaller paid trial',{wealth:7,mastery:2,energy:-8},'I negotiated a bounded trial with an honest timetable.','The trader asks about a second carefully limited trial.'),
   kind('Offer a workshop instead',{world:5,bond:5,wealth:-3},'I taught local crews to handle their own routine checks.','Several crews now rely on skills from that workshop.')),
  scene('tide-rival','An invention with two names','A rival presents a new flood gauge that resembles your work. A reporter wants a dramatic accusation.',
   steady('Request the design history privately','I asked for evidence before deciding whether there was a dispute.','The rival sent additional records for review.'),
   bold('Document both designs in public',{mastery:5,reputation:6,energy:-8},'I published a detailed comparison instead of an accusation.','Other engineers cite my public comparison.'),
   kind('Invite the rival to a joint demonstration',{bond:6,world:5,energy:-5},'I proposed an open demonstration of both approaches.','The joint demonstration opened a new professional relationship.')),
  scene('tide-dinner','Dinner above the flood line','A friend has prepared a long-awaited dinner. At the last moment a committee asks you to cover another meeting.',
   steady('Keep the dinner and send a short report','I protected the evening while keeping the committee informed.','My friend remembers that I kept the appointment.'),
   bold('Attend the meeting first',{reputation:5,world:4,bond:-4,energy:-5},'I covered the meeting but missed part of the dinner.','My friend asks whether my work still comes first.'),
   kind('Invite the friend to plan a community meal',{bond:8,world:2,wealth:-3},'I turned a private evening into a shared community meal.','Neighbors ask whether the community meal can happen again.')),
  scene('tide-school','The school under the pier','A teacher asks for a demonstration of your ability. The children have built an alarming machine from discarded parts.',
   steady('Show a small, controlled demonstration','I demonstrated the principle without making a grand spectacle.','The teacher displays drawings from the demonstration.'),
   bold('Build a working exhibition model',{mastery:6,reputation:4,energy:-10},'I built a controlled exhibition model for the school.','The school uses the model in later lessons.'),
   kind('Help the children redesign their own model',{bond:6,world:5,energy:-5},'I helped the class improve its own invention.','Students return with new designs and questions.')),
  scene('tide-tidebook','The notebook in a sealed crate','An old dock notebook records unusual tides. It contains errors, but also clues no current survey has captured.',
   steady('Keep the notebook as a research lead','I preserved the notebook without treating its claims as proven.','The preserved notes remain a useful research lead.'),
   bold('Compare every claim with new measurements',{mastery:8,energy:-10},'I completed a careful comparison of old and new observations.','My comparison becomes part of the harbor records.'),
   kind('Bring the notebook to the dock families',{bond:7,world:3,energy:-3},'I asked dock families to help preserve their shared history.','Families contribute more stories to the harbor record.'))
 ],
 crown:[
  scene('crown-parade','The parade budget','Island residents want a spectacular anniversary parade while the treasury faces mundane maintenance bills.',
   steady('Approve a modest celebration','I chose a modest event and left room for maintenance.','Residents remember the smaller celebration.'),
   bold('Fund an ambitious public exhibition',{wealth:-8,reputation:7,world:2},'I funded an ambitious exhibition with a published budget.','The exhibition raised expectations for the next anniversary.'),
   kind('Ask neighborhoods to design their own events',{bond:6,world:5,energy:-5},'I gave neighborhoods ownership of their celebrations.','Local organizers ask to repeat their neighborhood events.')),
  scene('crown-letter','A very short anonymous letter','A handwritten note claims a senior official is favoring friends. It includes a single verifiable detail.',
   steady('Ask the clerk to verify the detail','I sought evidence rather than making a public accusation.','The clerk preserved a record of the inquiry.'),
   bold('Propose a public procurement review',{reputation:6,world:6,energy:-9},'I proposed a transparent review of procurement.','The assembly now expects published review findings.'),
   kind('Meet the affected neighborhood representatives',{bond:6,world:4,energy:-5},'I listened to the neighborhoods before suggesting reforms.','Representatives feel their concerns have reached the council.')),
  scene('crown-harvest','The island of surplus','One island has an excellent harvest while a neighboring island faces shortages. The shipping cost becomes the center of a bitter argument.',
   steady('Mediate a voluntary exchange','I helped the islands discuss a fair exchange.','The islands keep a record of the negotiated terms.'),
   bold('Set up a temporary shared purchasing pool',{wealth:-5,world:8,mastery:4},'I organized a limited shared purchasing pool.','Other islands want to join the pool on fair terms.'),
   kind('Arrange a community food market',{bond:7,world:4,energy:-5},'I helped residents set up a community market.','The market continues as a neighborhood gathering.')),
  scene('crown-statue','The statue committee','A committee wants an enormous statue of you. A school group instead requests a small public garden.',
   steady('Request an open discussion of both proposals','I let the community consider the proposals independently.','The committee invites residents into its next meeting.'),
   bold('Reject the statue and commission a practical design',{world:7,reputation:4,energy:-6},'I redirected the debate toward a useful public space.','The design brief is still discussed by local planners.'),
   kind('Sponsor the school garden',{bond:8,world:3,wealth:-4},'I contributed to the school garden.','The children send updates about their growing garden.')),
  scene('crown-debate','The debate without a microphone','Your public meeting loses power. A loud rival starts addressing the crowd while you wait for the repair.',
   steady('Resume with written questions','I kept the debate going in a quieter format.','The audience asks for written questions at later meetings.'),
   bold('Hold an open-air debate',{reputation:7,mastery:4,energy:-8},'I accepted an unscripted public debate.','The open-air debate becomes part of local political memory.'),
   kind('Invite quieter residents to speak first',{bond:7,world:4,energy:-4},'I made space for residents who seldom get heard.','Several new speakers return at later meetings.')),
  scene('crown-music','One evening without a title','An old acquaintance invites you to a music gathering where nobody is supposed to discuss politics.',
   steady('Go as a private guest','I attended as a friend rather than an officeholder.','My acquaintance invites me back as an ordinary guest.'),
   bold('Help organize the next performance',{reputation:4,bond:4,energy:-7},'I offered my time to organize a future performance.','The performers remember the help with logistics.'),
   kind('Spend the evening listening',{bond:8,health:3},'I listened to the music and caught up with old friends.','The gathering becomes a reliable place to reconnect.')),
  scene('crown-storm','A broken ferry timetable','A storm has disrupted the ferry timetable. A delegation demands an immediate permanent fix despite uncertain forecasts.',
   steady('Publish a revised temporary timetable','I shared a temporary schedule without promising certainty.','Travelers now look for the accessible schedule.'),
   bold('Commission a resilience plan',{mastery:5,world:7,wealth:-5},'I commissioned a focused transport resilience plan.','The plan is raised in the next ferry budget discussion.'),
   kind('Organize assistance for stranded residents',{bond:7,world:4,energy:-6},'I helped organize temporary assistance for stranded residents.','Residents remember the practical help during the disruption.'))
 ],
 echo:[
  scene('echo-box','The box with no return address','An anonymous box arrives at the archive containing a single diary and two contradictory labels.',
   steady('Catalogue the uncertainty','I recorded the conflicting labels without guessing their origin.','The uncertain provenance stays visible in the catalogue.'),
   bold('Trace the diary through public records',{mastery:7,energy:-8,reputation:2},'I researched the diary using documented public records.','The research notes become a reference for later inquiries.'),
   kind('Invite the community to supply context',{bond:6,world:4,energy:-4},'I asked residents for context while preserving uncertainty.','Residents offer additional family recollections.')),
  scene('echo-lecture','The lecture that went off script','At a public lecture, a teenager notices a contradiction in your favorite historical example.',
   steady('Acknowledge the uncertainty and check later','I admitted the contradiction needed further checking.','The teenager emails a thoughtful additional question.'),
   bold('Rebuild the lecture around the question',{mastery:6,reputation:5,energy:-8},'I turned the contradiction into a live lesson in evidence.','The revised lecture is requested by another group.'),
   kind('Invite the teenager to help research',{bond:7,world:4,energy:-5},'I welcomed the teenager into a supervised research activity.','The young researcher returns with a new question.')),
  scene('echo-sale','The auction catalogue','A merchant offers a private contract to authenticate a collection. Some records lack documentation.',
   steady('Decline until the provenance is clear','I refused to authenticate undocumented records.','The merchant returns with a more complete inventory.'),
   bold('Offer paid research rather than certification',{wealth:7,mastery:4,energy:-7},'I accepted a limited research contract without guaranteeing authenticity.','The merchant recommends my carefully scoped service.'),
   kind('Help locate the families connected to the records',{bond:7,world:5,energy:-5},'I helped families identify their own records.','Several families volunteer better provenance information.')),
  scene('echo-rain','Rain through the archive roof','A leak threatens a crowded room of ordinary documents. A rare manuscript in a separate room also needs attention.',
   steady('Coordinate a triage checklist','I organized the immediate response by condition and risk.','Colleagues retain my triage checklist.'),
   bold('Secure the vulnerable collection first',{world:7,mastery:4,energy:-10},'I worked through the vulnerable collection with the staff.','Staff request updated storage procedures.'),
   kind('Train volunteers to handle safe tasks',{bond:7,world:4,energy:-5},'I helped volunteers carry out supervised recovery tasks.','The volunteers form a continuing archive support group.')),
  scene('echo-fiction','The irresistible invented anecdote','A publisher loves a colorful story about an old figure, but no surviving record verifies it.',
   steady('Label the story as a legend','I kept the anecdote clearly separate from documented facts.','The publisher adopts a clearer legend label.'),
   bold('Write a documented alternative feature',{mastery:7,reputation:4,energy:-7},'I wrote a feature grounded in surviving records.','Readers ask for more documented stories.'),
   kind('Collect residents’ versions as oral history',{bond:7,world:3,energy:-4},'I gathered attributed oral accounts without calling them facts.','The oral history collection attracts more contributions.')),
  scene('echo-friends','The friend who never visits','A friend says your conversations have become footnotes and archive deadlines. They ask for one evening of ordinary company.',
   steady('Make time for a walk','I set aside my work for a simple walk.','My friend remembers that I made time.'),
   bold('Share a personal project with them',{bond:5,mastery:3,energy:-5},'I shared a small project beyond my usual deadlines.','My friend asks about the next step of our project.'),
   kind('Spend a day doing their favorite activity',{bond:9,health:2,energy:-3},'I spent a day on an activity my friend chose.','We now have a shared memory outside work.')),
  scene('echo-museum','The museum’s blank display','A new museum has reserved a display case for an important missing record. The curator asks whether to recreate it.',
   steady('Display the gap honestly','I recommended an empty case with an explanation.','Visitors ask why the record is missing.'),
   bold('Build a clearly labeled research exhibit',{mastery:6,reputation:5,world:3,energy:-8},'I designed an exhibit explaining what the evidence does and does not show.','The exhibit leads to new research questions.'),
   kind('Invite families to contribute replicas and stories',{bond:6,world:5,energy:-5},'I invited families to contribute context with clear labels.','Families continue contributing properly labeled stories.'))
 ],
 descendant:[
  scene('heir-name','The weight of a familiar surname','Someone assumes you share your ancestor’s talents and offers you an opportunity you may not want.',
   steady('Explain my own interests','I explained what I actually want to do.','People begin asking about my own ambitions.'),
   bold('Take a trial in my own field',{mastery:6,reputation:3,energy:-8},'I accepted a trial suited to my own skills.','The trial earns me recognition for my own work.'),
   kind('Help record the family history',{bond:8,world:3,energy:-4},'I helped preserve the family story without pretending it was mine.','Family members contribute further memories.')),
  scene('heir-rent','The expensive new address','A more convenient home is available, but the rent would consume a large share of your resources.',
   steady('Stay where I am for now','I chose to preserve my flexibility.','My current neighborhood remains familiar.'),
   bold('Negotiate a shorter lease',{wealth:-6,energy:6,mastery:2},'I negotiated a limited commitment to the new location.','The shorter lease gives me more flexibility next year.'),
   kind('Explore a shared arrangement',{bond:6,wealth:3,energy:-4},'I discussed a practical shared arrangement with friends.','The shared arrangement becomes a new social connection.')),
  scene('heir-fair','The neighborhood fair','A neighborhood fair needs a new organizer. The previous organizer left a box of tangled ribbons and unfinished plans.',
   steady('Help with a manageable shift','I chose a clearly bounded volunteer shift.','The organizers remember my reliable help.'),
   bold('Take responsibility for the full program',{reputation:6,mastery:4,energy:-10},'I organized the full program and learned to handle surprises.','The program becomes a model for the next organizer.'),
   kind('Recruit a small team',{bond:7,world:4,energy:-5},'I helped recruit a team rather than carrying the event alone.','The team stays in touch after the fair.')),
  scene('heir-training','The second skill','An evening course could open a new professional path, but it competes with your personal commitments.',
   steady('Try a free introductory session','I explored the subject without a long commitment.','I now know more about the field before choosing.'),
   bold('Enroll in the full course',{wealth:-5,mastery:9,energy:-8},'I enrolled in a course to build my own skills.','The course gives me a new professional direction.'),
   kind('Set up a study group',{bond:6,mastery:4,energy:-4},'I set up a study group with others interested in learning.','The group continues meeting.')),
  scene('heir-work','A colleague takes the credit','A colleague presents your contribution as their own. You want credit without damaging a useful working relationship.',
   steady('Clarify my contribution privately','I clarified my contribution directly.','The project record now reflects the conversation.'),
   bold('Document my work to the team',{reputation:5,mastery:4,energy:-5},'I shared a factual record of my contribution.','The team adopts a clearer contribution record.'),
   kind('Suggest shared credit and clearer roles',{bond:6,world:2,energy:-4},'I suggested a fairer attribution system for the team.','The team discusses attribution before new projects.')),
  scene('heir-time','A weekend already promised','A professional opportunity arrives on the weekend you promised to spend with someone close.',
   steady('Ask for another time','I asked whether the opportunity could be rescheduled.','My close relationships know I protect prior commitments.'),
   bold('Accept the opportunity and explain the conflict',{wealth:5,reputation:4,bond:-4},'I accepted the opportunity and explained why I could not attend.','Someone close asks for a reliable alternative plan.'),
   kind('Keep the original promise',{bond:8,health:3},'I kept the promise and spent time with someone close.','The shared weekend becomes a favorite memory.'))
 ],
 elder:[
  scene('elder-letters','The letters in the bottom drawer','A stack of personal letters contains old disagreements, jokes and memories. You must decide how to preserve them.',
   steady('Sort and label the letters privately','I organized the letters and kept sensitive ones private.','The organized letters make it easier to recall earlier years.'),
   bold('Create a carefully edited memoir',{mastery:4,reputation:5,energy:-5},'I worked on a memoir that distinguishes fact from memory.','Readers ask about the stories behind the memoir.'),
   kind('Share selected memories with loved ones',{bond:8,health:2},'I shared selected memories with people I trust.','Loved ones bring their own memories to the next conversation.')),
  scene('elder-club','The club looking for a mentor','A local group is looking for a mentor. They want someone with experience, not someone who will take over.',
   steady('Offer one occasional conversation','I offered limited help on terms I could sustain.','The group respects my agreed availability.'),
   bold('Run a structured workshop',{mastery:4,world:7,energy:-7},'I led a structured workshop and left the group in charge.','The group repeats the workshop independently.'),
   kind('Connect the group with younger mentors',{bond:6,world:5,energy:-3},'I helped establish links with younger mentors.','The group benefits from its new relationships.')),
  scene('elder-trip','The invitation across the water','Someone invites you on a small trip to revisit a place that mattered years ago.',
   steady('Plan a shorter visit','I chose a visit with a manageable pace.','The planned route is comfortable for future visits.'),
   bold('Organize a gathering at the destination',{bond:5,reputation:3,wealth:-4,energy:-5},'I organized a gathering at a meaningful destination.','People keep photographs and stories from the gathering.'),
   kind('Invite someone close to choose the itinerary',{bond:8,health:3},'I let someone close share in planning the visit.','We share memories of a trip chosen together.')),
  scene('elder-space','A room with too many objects','Your home is crowded with possessions from different stages of life. Some could be useful to younger people.',
   steady('Keep what has personal significance','I sorted the objects and kept the meaningful ones.','The remaining objects bring back specific memories.'),
   bold('Document and catalogue the collection',{mastery:5,energy:-4},'I recorded the stories connected to the collection.','The catalogue makes the collection understandable to others.'),
   kind('Offer useful items to people who need them',{bond:6,world:5},'I passed useful possessions to others who could use them.','Recipients remember the thoughtful gifts.')),
  scene('elder-quiet','The unfinished afternoon','An old ambition returns to mind on a quiet afternoon. Finishing it would mean giving up some comfort and time.',
   steady('Work on a small piece of it','I made progress at a manageable pace.','The small achievement leaves room for the next step.'),
   bold('Commit to a final personal project',{mastery:6,reputation:3,energy:-6},'I committed to a meaningful project within my capacity.','The project gives people another part of my life to remember.'),
   kind('Share the ambition with someone close',{bond:8,world:2},'I shared the unfinished ambition and listened to another perspective.','We continue discussing what the ambition means.'))
 ]
};
const familyOf=id=>Object.keys(annualStories).find(key=>annualStories[key].some(x=>x.id===id));
const permitted=(s,pack,key)=>key==='elder'||(s.person?key==='descendant':key===pack);
const lookup=(s,pack,id)=>{const key=familyOf(id);return permitted(s,pack,key)?annualStories[key].find(x=>x.id===id):undefined};
export const isAnnualId=id=>typeof id==='string'&&id.startsWith('annual:');
export function validAnnualState(s,pack,age){
 const rows=s.annualMemory;
 if(rows!==undefined&&(!Array.isArray(rows)||rows.length>32||!rows.every((r,i)=>{
  const e=lookup(s,pack,r?.id);return !!e&&e.choices.some(c=>c.id===r.choice)&&Number.isInteger(r.day)&&r.day>=0&&r.day<=s.day&&(i===0||r.day>rows[i-1].day);
 })))return false;
 if(!isAnnualId(s.event))return true;
 return !!lookup(s,pack,s.event)&&s.event===nextAnnualId(s,pack,age)&&s.alive&&!s.workbench&&!s.society?.project&&(!rows?.length||rows.at(-1).day<s.day);
}
function nextAnnualId(s,pack,age){
 const deck=annualStories[s.retired||age>=65?'elder':s.person?'descendant':pack];
 const rows=s.annualMemory||[];
 // Every scene in the current deck appears before an already-seen one repeats.
 const last=id=>rows.findLastIndex(r=>r.id===id);
 const ordered=[...deck].sort((a,b)=>last(a.id)-last(b.id));
 const unseen=ordered.filter(e=>last(e.id)<0);
 // Different past approaches take different routes through fresh scenes. Once exhausted, reuse the least recent.
 const previous=rows.at(-1)?.choice;
 return (unseen.length?unseen[previous==='bold'?Math.min(1,unseen.length-1):previous==='kind'?unseen.length-1:0]:ordered[0]).id;
}
export function openAnnual(s,pack,age){s.event=nextAnnualId(s,pack,age);}
export function annualEvent(s,pack){
 if(!isAnnualId(s.event))return undefined;
 const e=lookup(s,pack,s.event);if(!e)return undefined;
 const previous=s.annualMemory?.at(-1),prior=previous&&lookup(s,pack,previous.id)?.choices.find(c=>c.id===previous.choice);
 return {...e,body:prior?prior.echo+'\n\n'+e.body:e.body};
}
export function annualChoiceAvailable(s,c){
 return !!c&&['wealth','energy','bond','health'].every(k=>s.stats[k]>=Math.max(0,-(c.delta[k]||0)));
}
export function recordAnnual(s,e,c){
 s.annualMemory=[...(s.annualMemory||[]),{id:e.id,choice:c.id,day:s.day}].slice(-32);
}
