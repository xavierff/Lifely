import {outingStats,outings} from './playful-life.mjs';
import {replayChallengeRows,replayMetricLabels,replayChallengeMetrics} from './replay-challenges-196.mjs';
const comicIds=new Set(outings.filter(o=>o.comic).map(o=>o.id));
// Milestone IDs and names are stable save data. New goals are original and metric-backed.
export const metricLabels={
  "knowledge": "Knowledge",
  "creativity": "Creativity",
  "confidence": "Confidence",
  "kindness": "Kindness",
  "reputation": "Reputation",
  "social": "Social",
  "health": "Health",
  "happiness": "Happiness",
  "education": "Education level",
  "technical": "Technical skill",
  "communication": "Communication skill",
  "art": "Art skill",
  "yearsWorked": "Years worked",
  "jobLevel": "Regular career rank",
  "jobsHeld": "Distinct jobs held",
  "workActions": "Work development actions",
  "jobExperience": "Current job experience",
  "careerAttempts": "Special career attempts",
  "careerWins": "Special career wins",
  "professionsHeld": "Special careers held",
  "signatureActions": "Signature activities",
  "professionYears": "Special career years",
  "professionMetric": "Professional standing",
  "productsLaunched": "Products launched",
  "employees": "Employees",
  "businessCapital": "Business capital ($)",
  "businessDemand": "Customer demand",
  "businessQuality": "Business quality",
  "bankSavings": "Bank savings ($)",
  "investments": "Investments ($)",
  "financialSkill": "Financial literacy",
  "debtRepaid": "Debt repaid ($)",
  "rental": "Rental property",
  "assets": "Owned assets",
  "friends": "Living friends",
  "partnerBond": "Partner bond",
  "married": "Married",
  "children": "Living children",
  "adultChildren": "Adult children",
  "supportGiven": "Financial help given ($)",
  "reconciliations": "Reconciliations",
  "trusted": "Trusted relationships",
  "petsAdopted": "Pets adopted",
  "sagasStarted": "Sagas started",
  "sagasEnded": "Sagas completed",
  "sagasGood": "Positive saga endings",
  "trialsWon": "Skill trials won",
  "distinct": "Distinct scenarios",
  "decisions": "Decisions made",
  "experience": "Scenario experience",
  "projects": "Published projects",
  "audience": "Audience",
  "relocations": "Relocations",
  "retired": "Retired",
  "generation": "Generation",
  "age": "Age",
  "cash": "Cash ($)",
  "petBond": "Best living pet bond",
  "calm": "Calmness",
  "volunteers": "Volunteer actions"
};
export const achievementRows=[
  [
    "Early reader",
    "knowledge",
    65
  ],
  [
    "Deep thinker",
    "knowledge",
    95
  ],
  [
    "Creative spark",
    "creativity",
    70
  ],
  [
    "Original thinker",
    "creativity",
    95
  ],
  [
    "Confident voice",
    "confidence",
    80
  ],
  [
    "Steady spirit",
    "confidence",
    95
  ],
  [
    "Kind neighbor",
    "kindness",
    80
  ],
  [
    "Trusted reputation",
    "reputation",
    80
  ],
  [
    "Public respect",
    "reputation",
    95
  ],
  [
    "Social butterfly",
    "social",
    80
  ],
  [
    "Excellent health",
    "health",
    95
  ],
  [
    "Joyful chapter",
    "happiness",
    95
  ],
  [
    "Vocational graduate",
    "education",
    1
  ],
  [
    "Postgraduate scholar",
    "education",
    3
  ],
  [
    "Technical apprentice",
    "technical",
    40
  ],
  [
    "Technical master",
    "technical",
    100
  ],
  [
    "Communication apprentice",
    "communication",
    40
  ],
  [
    "Communication master",
    "communication",
    100
  ],
  [
    "Art apprentice",
    "art",
    40
  ],
  [
    "Art master",
    "art",
    100
  ],
  [
    "Career starter",
    "yearsWorked",
    5
  ],
  [
    "Career veteran",
    "yearsWorked",
    25
  ],
  [
    "Long service",
    "yearsWorked",
    40
  ],
  [
    "Senior professional",
    "jobLevel",
    3
  ],
  [
    "Top of the ladder",
    "jobLevel",
    5
  ],
  [
    "Career explorer",
    "jobsHeld",
    5
  ],
  [
    "Workplace mentor",
    "workActions",
    10
  ],
  [
    "Certified specialist",
    "jobExperience",
    80
  ],
  [
    "First competition",
    "careerAttempts",
    1
  ],
  [
    "Ten professional wins",
    "careerWins",
    10
  ],
  [
    "Career collector",
    "professionsHeld",
    3
  ],
  [
    "Signature expert",
    "signatureActions",
    10
  ],
  [
    "Professional veteran",
    "professionYears",
    15
  ],
  [
    "Top performer",
    "professionMetric",
    95
  ],
  [
    "Product pioneer",
    "productsLaunched",
    1
  ],
  [
    "Product portfolio",
    "productsLaunched",
    5
  ],
  [
    "First hire",
    "employees",
    1
  ],
  [
    "Team builder",
    "employees",
    5
  ],
  [
    "Business leader",
    "employees",
    10
  ],
  [
    "Business reserve",
    "businessCapital",
    100000
  ],
  [
    "Customer favorite",
    "businessDemand",
    85
  ],
  [
    "Strong operations",
    "businessQuality",
    95
  ],
  [
    "Savings habit",
    "bankSavings",
    1000
  ],
  [
    "Safety cushion",
    "bankSavings",
    10000
  ],
  [
    "Financial independence fund",
    "bankSavings",
    100000
  ],
  [
    "First portfolio",
    "investments",
    1000
  ],
  [
    "Portfolio builder",
    "investments",
    50000
  ],
  [
    "Portfolio giant",
    "investments",
    250000
  ],
  [
    "Financial literacy",
    "financialSkill",
    80
  ],
  [
    "Debt reducer",
    "debtRepaid",
    25000
  ],
  [
    "Landlord",
    "rental",
    1
  ],
  [
    "Multiple assets",
    "assets",
    3
  ],
  [
    "First friendship",
    "friends",
    1
  ],
  [
    "Wide circle",
    "friends",
    5
  ],
  [
    "Strong partnership",
    "partnerBond",
    90
  ],
  [
    "Wedding day",
    "married",
    1
  ],
  [
    "Growing family",
    "children",
    3
  ],
  [
    "Family mentor",
    "adultChildren",
    1
  ],
  [
    "Generous heart",
    "supportGiven",
    2000
  ],
  [
    "Community support",
    "supportGiven",
    10000
  ],
  [
    "Peace maker",
    "reconciliations",
    3
  ],
  [
    "Trusted confidant",
    "trusted",
    2
  ],
  [
    "Pet companion",
    "petsAdopted",
    3
  ],
  [
    "Story starter",
    "sagasStarted",
    1
  ],
  [
    "Epic storyteller",
    "sagasEnded",
    3
  ],
  [
    "Reconciled past",
    "sagasGood",
    2
  ],
  [
    "Trial winner",
    "trialsWon",
    5
  ],
  [
    "Scenario collector",
    "distinct",
    60
  ],
  [
    "Seasoned decision maker",
    "decisions",
    90
  ],
  [
    "Journey maker",
    "experience",
    100
  ],
  [
    "Creator debut",
    "projects",
    1
  ],
  [
    "Creator portfolio",
    "projects",
    20
  ],
  [
    "Large audience",
    "audience",
    50000
  ],
  [
    "Travel enthusiast",
    "relocations",
    3
  ],
  [
    "Well-earned retirement",
    "retired",
    1
  ],
  [
    "Family dynasty",
    "generation",
    3
  ],
  [
    "Diamond years",
    "age",
    85
  ]
];
export const challengeRows=[
  [
    "first-career",
    "Find your footing",
    [
      [
        "yearsWorked",
        5
      ],
      [
        "jobLevel",
        2
      ]
    ]
  ],
  [
    "career-switch",
    "Career reinvention",
    [
      [
        "jobsHeld",
        4
      ],
      [
        "knowledge",
        80
      ]
    ]
  ],
  [
    "service-veteran",
    "A lifetime of service",
    [
      [
        "yearsWorked",
        35
      ],
      [
        "reputation",
        80
      ]
    ]
  ],
  [
    "master-trade",
    "Master your craft",
    [
      [
        "technical",
        100
      ],
      [
        "jobExperience",
        80
      ]
    ]
  ],
  [
    "effective-leader",
    "Lead with care",
    [
      [
        "communication",
        90
      ],
      [
        "workActions",
        12
      ],
      [
        "kindness",
        80
      ]
    ]
  ],
  [
    "creative-pro",
    "Creative professional",
    [
      [
        "art",
        85
      ],
      [
        "creativity",
        90
      ],
      [
        "projects",
        5
      ]
    ]
  ],
  [
    "pro-competitor",
    "Professional contender",
    [
      [
        "careerAttempts",
        15
      ],
      [
        "careerWins",
        8
      ]
    ]
  ],
  [
    "career-icons",
    "Career reinvention tour",
    [
      [
        "professionsHeld",
        3
      ],
      [
        "careerWins",
        12
      ]
    ]
  ],
  [
    "signature-career",
    "Signature performer",
    [
      [
        "signatureActions",
        8
      ],
      [
        "professionMetric",
        80
      ]
    ]
  ],
  [
    "career-longevity",
    "A long professional chapter",
    [
      [
        "professionYears",
        20
      ],
      [
        "careerWins",
        10
      ]
    ]
  ],
  [
    "first-enterprise",
    "Build from scratch",
    [
      [
        "productsLaunched",
        2
      ],
      [
        "businessQuality",
        70
      ]
    ]
  ],
  [
    "company-team",
    "A growing team",
    [
      [
        "employees",
        5
      ],
      [
        "businessDemand",
        70
      ]
    ]
  ],
  [
    "product-builder",
    "Product powerhouse",
    [
      [
        "productsLaunched",
        5
      ],
      [
        "businessQuality",
        85
      ]
    ]
  ],
  [
    "company-scale",
    "National enterprise",
    [
      [
        "employees",
        10
      ],
      [
        "businessCapital",
        100000
      ],
      [
        "businessDemand",
        80
      ]
    ]
  ],
  [
    "enterprise-resilience",
    "Resilient founder",
    [
      [
        "businessCapital",
        50000
      ],
      [
        "financialSkill",
        70
      ],
      [
        "businessQuality",
        85
      ]
    ]
  ],
  [
    "save-first",
    "Emergency cushion",
    [
      [
        "bankSavings",
        10000
      ],
      [
        "financialSkill",
        50
      ]
    ]
  ],
  [
    "cash-reserve",
    "Financial safety net",
    [
      [
        "bankSavings",
        50000
      ],
      [
        "cash",
        20000
      ]
    ]
  ],
  [
    "portfolio-first",
    "Build a portfolio",
    [
      [
        "investments",
        25000
      ],
      [
        "financialSkill",
        65
      ]
    ]
  ],
  [
    "portfolio-large",
    "Long-term investor",
    [
      [
        "investments",
        200000
      ],
      [
        "bankSavings",
        25000
      ]
    ]
  ],
  [
    "repay-plan",
    "Debt turnaround",
    [
      [
        "debtRepaid",
        25000
      ],
      [
        "bankSavings",
        10000
      ]
    ]
  ],
  [
    "property-owner",
    "Property portfolio",
    [
      [
        "assets",
        3
      ],
      [
        "rental",
        1
      ],
      [
        "financialSkill",
        60
      ]
    ]
  ],
  [
    "prosperous-retire",
    "Comfortable retirement",
    [
      [
        "retired",
        1
      ],
      [
        "bankSavings",
        100000
      ],
      [
        "age",
        65
      ]
    ]
  ],
  [
    "friend-circle",
    "A circle of friends",
    [
      [
        "friends",
        5
      ],
      [
        "trusted",
        3
      ]
    ]
  ],
  [
    "partner-life",
    "A committed partnership",
    [
      [
        "married",
        1
      ],
      [
        "partnerBond",
        90
      ]
    ]
  ],
  [
    "raise-family",
    "A flourishing family",
    [
      [
        "children",
        3
      ],
      [
        "trusted",
        3
      ]
    ]
  ],
  [
    "family-mentor",
    "Support the next generation",
    [
      [
        "adultChildren",
        2
      ],
      [
        "kindness",
        85
      ]
    ]
  ],
  [
    "helpful-friend",
    "Show up for others",
    [
      [
        "supportGiven",
        5000
      ],
      [
        "reconciliations",
        2
      ]
    ]
  ],
  [
    "generosity",
    "A generous life",
    [
      [
        "supportGiven",
        10000
      ],
      [
        "kindness",
        95
      ]
    ]
  ],
  [
    "pet-life",
    "Animal companion life",
    [
      [
        "petsAdopted",
        3
      ],
      [
        "petBond",
        90
      ]
    ]
  ],
  [
    "family-history",
    "Family history",
    [
      [
        "generation",
        3
      ],
      [
        "sagasEnded",
        2
      ]
    ]
  ],
  [
    "scholar-plus",
    "A lifetime of learning",
    [
      [
        "education",
        3
      ],
      [
        "knowledge",
        95
      ]
    ]
  ],
  [
    "skill-trio",
    "Triple skill master",
    [
      [
        "technical",
        90
      ],
      [
        "communication",
        90
      ],
      [
        "art",
        90
      ]
    ]
  ],
  [
    "healthy-50",
    "Midlife vitality",
    [
      [
        "age",
        50
      ],
      [
        "health",
        85
      ],
      [
        "happiness",
        80
      ]
    ]
  ],
  [
    "calm-life",
    "Balanced temperament",
    [
      [
        "health",
        85
      ],
      [
        "calm",
        85
      ],
      [
        "happiness",
        85
      ]
    ]
  ],
  [
    "community-voice",
    "Community voice",
    [
      [
        "reputation",
        90
      ],
      [
        "kindness",
        90
      ],
      [
        "volunteers",
        10
      ]
    ]
  ],
  [
    "creator-growth",
    "Build an audience",
    [
      [
        "projects",
        15
      ],
      [
        "audience",
        25000
      ]
    ]
  ],
  [
    "creator-icon",
    "Creative legacy",
    [
      [
        "projects",
        30
      ],
      [
        "audience",
        100000
      ]
    ]
  ],
  [
    "worldwide",
    "A well-traveled life",
    [
      [
        "relocations",
        4
      ],
      [
        "knowledge",
        85
      ]
    ]
  ],
  [
    "saga-arc",
    "A complete story",
    [
      [
        "sagasStarted",
        2
      ],
      [
        "sagasEnded",
        2
      ]
    ]
  ],
  [
    "saga-repair",
    "Repair old connections",
    [
      [
        "sagasGood",
        2
      ],
      [
        "trusted",
        2
      ]
    ]
  ],
  [
    "trial-master",
    "Rise to the challenge",
    [
      [
        "trialsWon",
        10
      ],
      [
        "confidence",
        85
      ]
    ]
  ],
  [
    "event-veteran",
    "Live a thousand stories",
    [
      [
        "distinct",
        85
      ],
      [
        "experience",
        120
      ]
    ]
  ]
];
// Six world paths also contribute to permanent achievements and measurable challenges.
Object.assign(metricLabels,{"entReleases":"Entertainment releases","entFame":"Entertainment fame","entAwards":"Entertainment awards","entContracts":"Entertainment contracts","sportWins":"Sports wins","sportTrophies":"Sports trophies","sportForm":"Sports form","sportSeasons":"Competitive seasons","civicApproval":"Civic approval","civicElections":"Elections contested","civicWins":"Elections won","civicPolicies":"Policies enacted","royalTitle":"Royal title","royalDuties":"Royal duties","royalSupport":"Royal support","royalSuccessions":"Royal successions","travelStamps":"Unique destinations visited","travelCountries":"Countries visited","travelCulture":"Cultural knowledge","travelPassports":"Travel journals","familyTrust":"Family trust ($)","familyStanding":"Family standing","familyArchives":"Family archives","familyAncestors":"Ancestors","familyMentored":"Mentored children"});
achievementRows.push(...[["First premiere","entReleases",1],["Creative catalogue","entReleases",5],["Household name","entFame",80],["Award-winning artist","entAwards",2],["First tournament victory","sportWins",1],["Veteran competitor","sportWins",8],["Champion's shelf","sportTrophies",2],["Long-running athlete","sportSeasons",15],["Civic organizer","civicApproval",65],["Election veteran","civicElections",3],["Office winner","civicWins",1],["Policy architect","civicPolicies",4],["Royal titleholder","royalTitle",1],["Public duty","royalDuties",5],["Court favorite","royalSupport",85],["Bearer of the crown","royalSuccessions",1],["First travel stamp","travelStamps",1],["Destination collector","travelStamps",8],["International traveler","travelCountries",4],["Travel memoirist","travelPassports",2],["Family steward","familyTrust",5000],["Generous family fund","familyTrust",20000],["Family archivist","familyArchives",10],["Generational historian","familyAncestors",2]]);
challengeRows.push(...[["creative-breakthrough","Creative breakthrough",[["entFame",70],["entReleases",3],["creativity",80]]],["industry-icon","Industry icon",[["entAwards",2],["entContracts",3]]],["championship-season","Championship season",[["sportWins",8],["sportTrophies",2],["health",70]]],["lifetime-athlete","A lifetime in sport",[["sportSeasons",15],["sportForm",75]]],["civic-mandate","Elected public servant",[["civicWins",1],["civicApproval",75]]],["public-service-veteran","Public service legacy",[["civicPolicies",4],["civicElections",3],["reputation",80]]],["royal-service","Royal service record",[["royalDuties",8],["royalSupport",80]]],["crowned-legacy","Crowned family legacy",[["royalSuccessions",1],["familyStanding",75]]],["world-atlas","An atlas of memories",[["travelStamps",12],["travelCountries",4]]],["cultural-bridge","A bridge between cultures",[["travelCulture",90],["travelPassports",2],["kindness",80]]],["family-trust-builder","Family trust builder",[["familyTrust",20000],["familyMentored",2]]],["generational-keeper","Guardian of generations",[["familyAncestors",2],["familyArchives",10],["familyStanding",80]]]]);
Object.assign(metricLabels,{outingTotal:'Completed experiences',outingDistinct:'Different experiences',outingRare:'Rare memories',outingConnected:'Connection-rich experiences',outingStandout:'Standout experiences',outingEras:'Life stages explored',outingChildhood:'Childhood experiences',outingTeen:'Teenage experiences',outingAdult:'Adult experiences',outingLater:'Later-life experiences',hobbyDisciplines:'Hobbies practiced or competed in',hobbyMastered:'Hobbies at 85+ mastery',hobbyTrophies:'Hobby trophies',hobbyWins:'Hobby contest wins'});
achievementRows.push(...[
 ['First memorable outing','outingTotal',1],['Adventure collector','outingDistinct',5],['Rare moment','outingRare',1],['A scrapbook of wonders','outingRare',5],['Meaningful connections','outingConnected',4],['Standout experiences','outingStandout',5],['Across the ages','outingEras',4],['A versatile hobbyist','hobbyDisciplines',4],['Dedicated craftsperson','hobbyMastered',2],['Local legend','hobbyTrophies',4]
]);
challengeRows.push(...[
 ['childhood-adventures','A childhood worth remembering',[['outingChildhood',3],['outingRare',1]]],
 ['teenage-moments','The formative years',[['outingTeen',3],['social',65]]],
 ['life-scrapbook','A life of rare moments',[['outingDistinct',8],['outingRare',5]]],
 ['connected-life','A life built on connection',[['outingConnected',6],['kindness',80]]],
 ['hobby-tournament','The neighborhood champion',[['hobbyWins',6],['hobbyTrophies',3]]],
 ['every-era','Never stop exploring',[['outingEras',4],['outingLater',2],['hobbyDisciplines',3]]]
]);
export function metricSnapshot(s){
 const h=s.progression||{},b=s.business||{},f=s.profession||{},people=s.people||[],completed=s.sagas?.completed||[],w=s.world||{};
 const m={education:s.education,yearsWorked:s.yearsWorked,jobLevel:s.job?.level||0,jobsHeld:(h.jobs||[]).length,workActions:h.actions?.work||0,jobExperience:s.job?.experience||0,careerAttempts:h.careerAttempts||0,careerWins:h.careerWins||0,professionsHeld:(h.professions||[]).length,signatureActions:h.signatureActions||0,professionYears:h.professionYears||0,professionMetric:f.metric||0,productsLaunched:h.productsLaunched||0,employees:b.employees||0,businessCapital:b.capital||0,businessDemand:b.demand||0,businessQuality:b.quality||0,bankSavings:s.bankSavings||0,investments:s.investments+Object.values(s.portfolio||{}).reduce((a,b)=>a+b,0),financialSkill:s.financialSkill||0,debtRepaid:h.debtRepaid||0,rental:(s.properties||[]).some(x=>x.id==='rental')?1:0,assets:(s.properties||[]).length,friends:people.filter(p=>p.alive&&p.role==='friend').length,partnerBond:people.find(p=>p.alive&&p.role==='partner')?.bond||0,married:people.some(p=>p.alive&&p.role==='partner'&&p.married)?1:0,children:people.filter(p=>p.alive&&p.role==='child').length,adultChildren:people.filter(p=>p.alive&&p.role==='child'&&p.age>=18).length,supportGiven:h.supportGiven||0,reconciliations:h.actions?.reconcile||0,trusted:people.filter(p=>p.alive&&(p.world?.trust||0)>=85).length,petsAdopted:h.actions?.pet||0,sagasStarted:(s.sagas?.active||[]).length+completed.length,sagasEnded:completed.filter(x=>x.outcome!=='interrupted').length,sagasGood:completed.filter(x=>x.outcome==='good').length,trialsWon:s.scenario?.wins||0,distinct:Object.keys(s.scenario?.seen||{}).length,decisions:s.scenario?.choices||0,experience:s.experience||0,projects:s.projects||0,audience:s.audience||0,relocations:s.relocations||0,retired:s.retired?1:0,generation:s.generation,age:s.age,cash:s.cash,petBond:Math.max(0,...(s.pets||[]).filter(x=>x.alive).map(x=>x.bond)),calm:100-(s.stats?.stress||0),volunteers:h.actions?.volunteer||0};
 Object.assign(m,{
  entReleases:w.entertainment?.releases||0,entFame:w.entertainment?.fame||0,entAwards:w.entertainment?.awards||0,entContracts:w.entertainment?.contracts||0,
  sportWins:w.sports?.wins||0,sportTrophies:w.sports?.trophies||0,sportForm:w.sports?.sport?w.sports.form:0,sportSeasons:w.sports?.seasons||0,
  civicApproval:w.politics?.party?w.politics.approval:0,civicElections:w.politics?.elections||0,civicWins:w.politics?.wins||0,civicPolicies:w.politics?.policies?.length||0,
  royalTitle:w.royalty?.title?1:0,royalDuties:w.royalty?.duties||0,royalSupport:w.royalty?.title?w.royalty.support:0,royalSuccessions:w.royalty?.successions||0,
  travelStamps:w.travel?.stamps?.length||0,travelCountries:w.travel?.visitedCountries?.length||0,travelCulture:w.travel?.culture||0,travelPassports:w.travel?.passport||0,
  familyTrust:w.dynasty?.trustFund||0,familyStanding:w.dynasty?.reputation||0,familyArchives:w.dynasty?.archives||0,familyAncestors:w.dynasty?.ancestors?.length||0,familyMentored:w.dynasty?.mentored?.length||0
 });
 const memories=outingStats(s),hobbies=Object.values(s.hobbyCircuit?.disciplines||{});
 Object.assign(m,{outingTotal:memories.total,outingDistinct:memories.distinct.length,outingRare:memories.rare,outingConnected:memories.connected,outingStandout:memories.standout,outingEras:memories.eraCount,
 outingChildhood:memories.eras.childhood,outingTeen:memories.eras.teen,outingAdult:memories.eras.adult,outingLater:memories.eras.later,
 hobbyDisciplines:hobbies.filter(p=>p.practice+p.contests>0).length,hobbyMastered:hobbies.filter(p=>p.mastery>=85).length,hobbyTrophies:hobbies.reduce((n,p)=>n+(p.trophies||0),0),hobbyWins:hobbies.reduce((n,p)=>n+(p.wins||0),0)});
 return {...s.stats,...s.skills,...m,...replayChallengeMetrics(s,memories,comicIds)};
}
export function metric(s,k,snapshot=metricSnapshot(s)){return Number.isFinite(snapshot[k])?Math.max(0,snapshot[k]):0;}
export function extraAchievements(s){const snapshot=metricSnapshot(s);return achievementRows.map(([name,key,target])=>[name,metric(s,key,snapshot)>=target]);}
export function challengeDefinitions(){return [...challengeRows,...replayChallengeRows].map(([id,name,requirements])=>({id,name,description:requirements.map(([k,n])=>(metricLabels[k]||replayMetricLabels[k])+' ≥ '+n.toLocaleString('en-US')).join(' · '),progress:(s,snapshot)=>Math.floor(requirements.reduce((sum,[k,n])=>sum+Math.min(1,metric(s,k,snapshot)/n),0)/requirements.length*100+1e-9)}));}
