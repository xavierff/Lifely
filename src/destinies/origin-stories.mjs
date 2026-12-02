// Origin-exclusive, authored two-decision detours before the central crisis.
const choice=(id,label,next,delta,extra={})=>({id,label,next,delta,...extra});
const scene=(id,title,body,choices)=>({id,title,body,days:7,choices});
const branch=(origin,hub,title,body,arms)=>{
 const id='origin-'+origin;
 return {origin,hub,entry:id,events:[
 scene(id,title,body,arms.map((a,i)=>choice('route-'+i,a.label,id+'-'+i,a.delta,a.extra))),
 ...arms.map((a,i)=>scene(id+'-'+i,a.title,a.body,a.choices.map((c,j)=>choice('response-'+j,c[0],hub,c[1],c[2]))))
 ]};
};
export const originStories={
 tide:[
 branch('dock-apprentice','gate','A promise to the repair crew','At the dock, Ila shows you a list of families who cannot afford new flood sensors. The repair crew can lend you tools or demand that you protect their livelihoods first.',[
 {label:'Organize a volunteer repair shift',delta:{energy:-8,bond:8},extra:{npc:'ila',trust:8},title:'Tools on the table',body:'The volunteers arrive, but there are not enough calibrated gauges for every boat. Ren offers to loan instruments if the team keeps proper records.',choices:[['Accept the instruments and share the logs',{mastery:8,world:6},{npc:'ren',trust:8,flag:'origin-shared-tools'}],['Use the available tools and train the crew',{energy:-8,bond:8},{due:{days:90,delta:{world:8},text:'The trained crew repairs damaged gauges after another storm.'}}],['Pay for additional gauges',{wealth:-9,world:10}]]},
 {label:'Negotiate paid repair work',delta:{wealth:8,world:-3},title:'A queue at the workshop',body:'A wealthy boat owner offers to pay double if you put their repairs ahead of the dock residents. Ila asks what the workshop should stand for.',choices:[['Keep the original queue',{bond:8,reputation:6},{npc:'ila',trust:8}],['Accept the priority fee',{wealth:12,world:-7},{due:{days:90,delta:{reputation:-6},text:'Residents remember being moved to the back of the repair queue.'}}],['Reserve some of the fee for public repairs',{wealth:4,world:6}]]}
 ]),
 branch('scholarship-student','gate','The scholarship review','Your tutors need a demonstration of resonance before they renew your funding. Ren has measurements that could strengthen the report, but your name alone would attract more attention.',[
 {label:'Invite Ren to present jointly',delta:{mastery:5,bond:5},extra:{npc:'ren',trust:10},title:'A disputed measurement',body:'During rehearsal, Ren identifies a calibration error in your best chart. The deadline is tomorrow.',choices:[['Repeat the measurements together',{energy:-9,mastery:10},{due:{days:90,delta:{reputation:8},text:'The corrected measurements earn recognition at the scholarship review.'}}],['Publish the uncertainty openly',{reputation:6,mastery:4}],['Remove the chart entirely',{energy:5,wealth:-5}]]},
 {label:'Present an independent demonstration',delta:{mastery:8,energy:-6},extra:{npc:'ren',trust:-5},title:'The unfinished prototype',body:'The panel wants a prototype demonstration. The casing is fragile, and Ila asks you to return to the dock before the next storm.',choices:[['Postpone the demonstration and help Ila',{bond:12,reputation:-4},{npc:'ila',trust:10}],['Demonstrate only the safe components',{mastery:7,reputation:5}],['Hire an assistant to finish safely',{wealth:-10,energy:5},{due:{days:90,delta:{mastery:6},text:'The prototype assistant completes the documented calibration.'}}]]}
 ])
 ],
 crown:[
 branch('harbor-mediator','budget','The ferry dispute','Jo brings representatives from two small islands to your office. Both need affordable ferry access, but the larger ports expect priority.',[
 {label:'Give both islands a seat at the table',delta:{world:7,energy:-5},extra:{npc:'jo',trust:7},title:'The shared schedule',body:'The island representatives agree to a shared route if the larger port accepts fewer departures. Tal asks you to make the compromise public.',choices:[['Publish the negotiated timetable',{world:8,reputation:6},{npc:'tal',trust:7}],['Subsidize the shortfall',{wealth:-12,world:10},{due:{days:90,delta:{world:6},text:'The shared ferry route becomes a reliable service.'}}],['Test the route for one season',{mastery:6,wealth:-4}]]},
 {label:'Seek a private operating agreement',delta:{wealth:9,world:-4},title:'The concession clause',body:'A ferry company will cover the cost but wants exclusive control of the smaller terminals.',choices:[['Require affordable fares',{wealth:-5,world:9}],['Sign the exclusive contract',{wealth:12,world:-7},{due:{days:90,delta:{reputation:-7},text:'Small island residents protest the exclusive terminal agreement.'}}],['Reject exclusivity and reopen talks',{energy:-6,reputation:6}]]}
 ]),
 branch('treasury-adviser','budget','An inherited account book','Your former colleagues discover a reserve that was never allocated. Tal demands a public explanation before the winter budget.',[
 {label:'Disclose the reserve to the assembly',delta:{reputation:8,energy:-5},extra:{npc:'tal',trust:8},title:'The audit committee',body:'The committee finds that some accounts are poorly documented. A clean audit will take time and money.',choices:[['Fund an independent audit',{wealth:-10,world:8},{due:{days:90,delta:{reputation:8},text:'The independent audit publishes a reconciled account book.'}}],['Publish the unresolved entries',{mastery:6,reputation:5}],['Ask Jo to explain the harbor accounts',{bond:7,world:4},{npc:'jo',trust:7}]]},
 {label:'Keep the reserve for emergencies',delta:{wealth:10,reputation:-5},title:'The sealed appropriation',body:'A storm damages the smaller island warehouses. The reserve could repair them, or remain available for a worse emergency.',choices:[['Release emergency repair funding',{wealth:-13,world:12}],['Hold the reserve',{wealth:5,world:-8},{due:{days:90,delta:{reputation:-6},text:'Warehouse residents complain that promised support never arrived.'}}],['Negotiate shared contributions',{mastery:8,world:5}]]}
 ])
 ],
 echo:[
 branch('neighborhood-archivist','record','The neighborhood petitions','Families bring you conflicting copies of a municipal notice. Ada knows several of them personally, but the archive can only authenticate some of the records.',[
 {label:'Collect the records with consent',delta:{bond:8,energy:-6},extra:{npc:'ada',trust:7},title:'The missing date',body:'One record has no date. A family hopes it will settle their dispute, while another fears a mistaken identification.',choices:[['Mark the record as unverified',{world:8,mastery:5}],['Pay to restore the damaged date',{wealth:-8,mastery:10},{due:{days:90,delta:{world:7},text:'The conservation report confirms the date without identifying an innocent resident.'}}],['Return the uncertain copy privately',{bond:10,reputation:-3}]]},
 {label:'Arrange a public listening session',delta:{reputation:8,energy:-5},title:'Conflicting recollections',body:'Two families remember the same notice differently. They ask you to decide which account belongs in the archive.',choices:[['Preserve both accounts with context',{world:10,mastery:4}],['Refer the question to Ves',{energy:5,reputation:-4},{npc:'ves',trust:8}],['Seek additional dated documents',{wealth:-6,mastery:10}]]}
 ]),
 branch('technical-conservator','record','The instrument log','A recording instrument has drifted out of calibration. Ves offers access to a private replacement, but the lab records would remain confidential.',[
 {label:'Recalibrate the public instrument',delta:{mastery:8,energy:-8},title:'An uncertain recording',body:'The repaired instrument still produces a faint ambiguous fragment. An examiner offers to repeat the process independently.',choices:[['Request an independent repeat',{wealth:-8,world:9},{due:{days:90,delta:{mastery:7,reputation:5},text:'The independent repeat confirms the instrument limitations.'}}],['Document the uncertainty',{mastery:7,world:5}],['Set the fragment aside',{energy:7,reputation:-3}]]},
 {label:'Use the private replacement',delta:{wealth:-5,mastery:10},extra:{npc:'ves',trust:7},title:'A restricted laboratory report',body:'The replacement performs well, but its sponsor wants the report kept out of the public archive.',choices:[['Insist on publishing the method',{reputation:8,world:7},{npc:'ves',trust:-6}],['Accept confidential technical work',{wealth:11,world:-7},{due:{days:90,delta:{reputation:-5},text:'The restricted report cannot support a later public examination.'}}],['Use only publicly reproducible results',{mastery:8,energy:-5}]]}
 ])
 ]
};
export const originStory=(pack,origin)=>originStories[pack]?.find(b=>b.origin===origin)||null;
export const originEvent=(pack,origin,id)=>originStory(pack,origin)?.events.find(e=>e.id===id);
export const originEntry=(pack,origin,from,next)=>{const b=originStory(pack,origin);return b&&next===b.hub&&!b.events.some(e=>e.id===from)?b.entry:next;};
export function originStoryCounts(){const b=Object.values(originStories).flat();return {branches:b.length,scenes:b.reduce((n,x)=>n+x.events.length,0),choices:b.reduce((n,x)=>n+x.events.reduce((m,e)=>m+e.choices.length,0),0)};}
