// Fictional authored windfalls, setbacks and second chances. Existing annual cash/bill ledger owns all money.
const rows=[
  [
    "estate-letter",
    25,
    95,
    "money",
    null,
    "any",
    "The letter from a distant estate",
    "A verified fictional estate administrator informs you of a small distribution from a distant relative outside your known household. You may accept the distribution, donate part of it, or decline.",
    [
      "Accept the $12,000 distribution",
      {
        "cash": 12000,
        "stress": -3
      }
    ],
    [
      "Accept $12,000 and donate $4,000",
      {
        "cash": 8000,
        "kindness": 8,
        "reputation": 3
      }
    ],
    [
      "Decline the distribution",
      {
        "confidence": 3
      }
    ],
    "An estate paperwork follow-up",
    "The administrator sends a final summary of the completed distribution. A financial counselor offers an optional review.",
    [
      "Pay for a financial planning session",
      {
        "cash": -250,
        "financialSkill": 6
      }
    ],
    [
      "File the completed documents",
      {
        "knowledge": 2
      }
    ],
    "A thank-you from the community project",
    "The community project that received part of the distribution shares its annual report.",
    [
      "Attend the project gathering",
      {
        "happiness": 5,
        "social": 4
      }
    ],
    [
      "Send a note of support",
      {
        "kindness": 3
      }
    ]
  ],
  [
    "repair-bill",
    20,
    100,
    "money",
    "property",
    "any",
    "The expensive surprise behind the wall",
    "A routine inspection identifies an urgent repair in one of your properties. The fictional contractor presents two repair plans.",
    [
      "Commission the comprehensive $3,600 repair",
      {
        "cash": -3600,
        "stress": -2
      }
    ],
    [
      "Choose the essential $1,400 repair only",
      {
        "cash": -1400,
        "stress": 4
      }
    ],
    [
      "Pay $900 for temporary stabilization",
      {
        "cash": -900,
        "stress": 6
      }
    ],
    "The completed repair review",
    "The contractor sends a maintenance schedule after the comprehensive repair.",
    [
      "Pay $180 for a preventative inspection",
      {
        "cash": -180,
        "knowledge": 3,
        "stress": -2
      }
    ],
    [
      "Keep the schedule for future reference",
      {
        "financialSkill": 2
      }
    ],
    "A second inspection",
    "The essential repair requires a follow-up assessment. You can purchase the recommended additional work or monitor it.",
    [
      "Pay $1,200 for additional work",
      {
        "cash": -1200,
        "stress": -4
      }
    ],
    [
      "Arrange a $150 inspection and review the findings",
      {
        "cash": -150,
        "knowledge": 3
      }
    ]
  ],
  [
    "old-client",
    25,
    80,
    "career",
    "job",
    "any",
    "A former colleague remembers your work",
    "A former colleague offers a one-off independent project, separate from your existing employment. Compensation is guaranteed only for the completed assignment.",
    [
      "Complete a manageable $2,400 assignment",
      {
        "cash": 2400,
        "performance": 4,
        "stress": 3
      }
    ],
    [
      "Complete a demanding $5,000 assignment",
      {
        "cash": 5000,
        "performance": 6,
        "stress": 12
      }
    ],
    [
      "Decline the additional workload",
      {
        "stress": -4
      }
    ],
    "A reference from the client",
    "The former colleague offers to recommend your completed work to others.",
    [
      "Ask for a professional reference",
      {
        "reputation": 5,
        "confidence": 3
      }
    ],
    [
      "Thank them without taking new work",
      {
        "happiness": 3
      }
    ],
    "A demanding client returns",
    "The earlier demanding assignment led to a new request with a tight deadline.",
    [
      "Accept and complete another $2,000 assignment",
      {
        "cash": 2000,
        "stress": 8
      }
    ],
    [
      "Decline and protect your time",
      {
        "stress": -5,
        "confidence": 2
      }
    ]
  ],
  [
    "contract-loss",
    22,
    70,
    "business",
    "business",
    "any",
    "The customer who cancels at the last moment",
    "A significant order from an external customer is cancelled after your business incurs some preparation costs.",
    [
      "Absorb $2,000 of unrecoverable expenses and review the agreement",
      {
        "cash": -2000,
        "financialSkill": 5,
        "stress": 4
      }
    ],
    [
      "Spend $600 reworking the materials for other customers",
      {
        "cash": -600,
        "businessQuality": 5,
        "stress": 7
      }
    ],
    [
      "Pay $1,200 to close the commitment promptly",
      {
        "cash": -1200,
        "stress": 2
      }
    ],
    "A more cautious business practice",
    "A business group invites you to discuss lessons from cancelled orders.",
    [
      "Share the lesson and improve your financial knowledge",
      {
        "financialSkill": 5,
        "reputation": 3
      }
    ],
    [
      "Keep the experience private",
      {
        "stress": -2
      }
    ],
    "A second market for the materials",
    "A small customer group offers to purchase the reworked materials from the earlier order.",
    [
      "Complete the $1,800 sale",
      {
        "cash": 1800,
        "confidence": 3
      }
    ],
    [
      "Donate the remaining materials",
      {
        "kindness": 5,
        "reputation": 2
      }
    ]
  ],
  [
    "debt-recovery",
    22,
    100,
    "money",
    null,
    "debt",
    "A difficult budget month",
    "With outstanding debt, you receive an offer of a one-off paid task and an invitation to a free budgeting workshop.",
    [
      "Complete the $900 task and keep the cash available for repayment",
      {
        "cash": 900,
        "stress": 4,
        "financialSkill": 2
      }
    ],
    [
      "Attend the free budgeting workshop",
      {
        "financialSkill": 7,
        "stress": -3
      }
    ],
    [
      "Decline both and focus on wellbeing",
      {
        "health": 2,
        "stress": -3
      }
    ],
    "An invitation to review your budget",
    "The organizer remembers your interest in improving your finances and offers a review.",
    [
      "Review expenses and learn repayment planning",
      {
        "financialSkill": 5,
        "stress": -3
      }
    ],
    [
      "Continue using your own plan",
      {
        "confidence": 2
      }
    ],
    "The workshop alumni meeting",
    "A workshop participant invites you to a follow-up discussion about financial habits.",
    [
      "Share your experience without disclosing private details",
      {
        "kindness": 4,
        "financialSkill": 4
      }
    ],
    [
      "Listen to other participants",
      {
        "knowledge": 3
      }
    ]
  ],
  [
    "lost-position",
    22,
    65,
    "career",
    "job",
    "any",
    "An unexpected restructuring",
    "Your employer announces that your current position is being eliminated. The decision is final, but you can decide how to handle your departure.",
    [
      "Accept the $3,000 fictional severance and leave professionally",
      {
        "jobLoss": 1,
        "cash": 3000,
        "reputation": 4,
        "stress": 5
      }
    ],
    [
      "Take the $1,500 immediate settlement and pursue training",
      {
        "jobLoss": 1,
        "cash": 1500,
        "knowledge": 5,
        "confidence": 3
      }
    ],
    [
      "Leave without the optional settlement",
      {
        "jobLoss": 1,
        "stress": 9,
        "confidence": -3
      }
    ],
    "The professional reference",
    "Your former workplace offers a reference following your professional departure. It does not guarantee employment.",
    [
      "Request the reference",
      {
        "reputation": 5,
        "confidence": 4
      }
    ],
    [
      "Decline the reference",
      {
        "stress": -2
      }
    ],
    "A training contact remembers you",
    "An organizer contacts you about a public skills workshop. Enrollment does not guarantee a new job.",
    [
      "Attend the workshop",
      {
        "cash": -120,
        "knowledge": 6,
        "confidence": 3
      }
    ],
    [
      "Explore opportunities independently",
      {
        "financialSkill": 3
      }
    ]
  ],
  [
    "eccentric-exhibit",
    18,
    95,
    "personal",
    null,
    "any",
    "The museum of ordinary objects",
    "A small community venue invites you to display an eccentric collection of ordinary objects. The exhibition is about storytelling, not valuable antiques.",
    [
      "Prepare a $150 collection display",
      {
        "cash": -150,
        "creativity": 7,
        "happiness": 4
      }
    ],
    [
      "Create a humorous free display from existing belongings",
      {
        "creativity": 5,
        "social": 5
      }
    ],
    [
      "Enjoy the exhibition as a visitor",
      {
        "happiness": 3
      }
    ],
    "The community exhibit archive",
    "The venue asks permission to include your display in its community archive.",
    [
      "Write a short story about the collection",
      {
        "creativity": 5,
        "reputation": 3
      }
    ],
    [
      "Decline the invitation",
      {
        "stress": -2
      }
    ],
    "The ordinary-object festival",
    "The unusual display inspires a playful community festival.",
    [
      "Help organize a small free activity",
      {
        "kindness": 5,
        "social": 4
      }
    ],
    [
      "Attend without organizing",
      {
        "happiness": 5
      }
    ]
  ],
  [
    "later-opportunity",
    60,
    105,
    "legacy",
    null,
    "retired",
    "A surprising invitation after retirement",
    "A community organization offers a paid short-term mentoring session. It does not change your pension or retirement status.",
    [
      "Complete a $1,200 mentoring engagement",
      {
        "cash": 1200,
        "kindness": 6,
        "stress": 3
      }
    ],
    [
      "Offer a free shorter session",
      {
        "kindness": 7,
        "happiness": 5
      }
    ],
    [
      "Decline and enjoy retirement",
      {
        "happiness": 4,
        "stress": -3
      }
    ],
    "The mentee returns with news",
    "The organization shares a positive update from someone who attended your session.",
    [
      "Attend their community celebration",
      {
        "happiness": 6,
        "social": 3
      }
    ],
    [
      "Send congratulations",
      {
        "kindness": 4
      }
    ],
    "A new volunteer invitation",
    "The organization invites you to another free community session.",
    [
      "Help with the session",
      {
        "kindness": 6,
        "confidence": 3
      }
    ],
    [
      "Take time for your own interests",
      {
        "happiness": 4
      }
    ]
  ]
];
export function fortuneEligible(s,e){return !e.fortuneGate||e.fortuneGate==='any'||e.fortuneGate==='debt'&&s.debt>=1000||e.fortuneGate==='retired'&&s.retired===true;}
const choices=list=>list.map(([text,effects])=>({text,effects}));
export function fortuneCards(start){const cards=[];for(const [key,min,max,category,requires,fortuneGate,title,prompt,a,b,c,t1,p1,a1,b1,t2,p2,a2,b2] of rows){const id=start+cards.length,arc='fortune-'+key;cards.push({id,title,prompt,min,max,category,requires:requires||undefined,fortuneGate,origin:'fortune',arcStart:arc,followId:id+1,followIds:[id+1,id+2,null],delay:2,choices:choices([a,b,c])});cards.push({id:id+1,title:t1,prompt:p1,min:18,max:110,category,origin:'fortune-followup',arcEnd:arc,choices:choices([a1,b1])});cards.push({id:id+2,title:t2,prompt:p2,min:18,max:110,category,origin:'fortune-followup',arcEnd:arc,choices:choices([a2,b2])});}return cards;}
