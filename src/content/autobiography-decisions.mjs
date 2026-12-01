// Original authored decision episodes. Append-only IDs preserve older saves.
// Every opening has three distinct future chapters, each with two responses.
// Prompts are first-person so the journal can record the actual outcome without generic recap text.
const rows=[
  [
    "lunchbox",
    6,
    11,
    "childhood",
    null,
    "The lunchbox mix-up",
    "At school, I opened my lunchbox and found a meal I did not recognize. Another student had picked up a nearly identical box.",
    [
      [
        "Find the other student",
        {
          "kindness": 4,
          "social": 3
        },
        "I helped return the lunchboxes to their owners.",
        "The lunchbox detective",
        "Two years later, a younger student is struggling to locate a missing schoolbag. Someone remembers how I helped with the lunchboxes.",
        [
          "Help search together",
          {
            "kindness": 4,
            "social": 3
          },
          "I helped the student look for the bag."
        ],
        [
          "Suggest asking a teacher",
          {
            "knowledge": 3
          },
          "I suggested involving a teacher."
        ]
      ],
      [
        "Ask the teacher for help",
        {
          "confidence": 3,
          "knowledge": 3
        },
        "I asked a teacher to help sort out the mix-up.",
        "A better labeling system",
        "My school is collecting ideas to prevent belongings from getting mixed up.",
        [
          "Suggest colorful name labels",
          {
            "creativity": 5
          },
          "I shared an idea for colorful name labels."
        ],
        [
          "Let someone else organize it",
          {
            "stress": -2
          },
          "I left the project to others."
        ]
      ],
      [
        "Wait quietly until lunch is over",
        {
          "stress": 3
        },
        "I waited without resolving the mix-up.",
        "Speak up next time",
        "I recognize a similar confusion at school and remember the lunchbox incident.",
        [
          "Explain what I noticed",
          {
            "confidence": 5
          },
          "I spoke up this time."
        ],
        [
          "Ask someone to help explain",
          {
            "social": 3
          },
          "I asked for help explaining the confusion."
        ]
      ]
    ]
  ],
  [
    "stage-cue",
    9,
    17,
    "education",
    null,
    "The wrong stage cue",
    "During a school performance, I heard the wrong cue and nearly walked onto the stage during someone else’s scene.",
    [
      [
        "Pause and improvise",
        {
          "confidence": 5,
          "creativity": 4
        },
        "I improvised and avoided interrupting the scene.",
        "The improv invitation",
        "A youth performance organizer remembers my quick thinking and invites me to try an improvisation workshop.",
        [
          "Join the workshop",
          {
            "creativity": 5,
            "social": 3
          },
          "I tried improvisation."
        ],
        [
          "Enjoy the memory",
          {
            "happiness": 3
          },
          "I chose not to join."
        ]
      ],
      [
        "Ask the stage crew for guidance",
        {
          "knowledge": 4,
          "social": 3
        },
        "I asked the crew to guide me.",
        "Behind the curtain",
        "A local youth show is recruiting helpers to coordinate cues and props.",
        [
          "Volunteer backstage",
          {
            "knowledge": 4,
            "kindness": 3
          },
          "I helped coordinate the show."
        ],
        [
          "Watch the performance",
          {
            "happiness": 3
          },
          "I enjoyed the performance as a spectator."
        ]
      ],
      [
        "Leave the stage briefly",
        {
          "stress": -3,
          "confidence": -2
        },
        "I stepped away until I felt ready.",
        "A smaller audience",
        "A small performance group offers a less intimidating way to try being on stage.",
        [
          "Give it a try",
          {
            "confidence": 5
          },
          "I tried performing in a smaller group."
        ],
        [
          "Choose a different hobby",
          {
            "happiness": 3
          },
          "I decided to focus on other interests."
        ]
      ]
    ]
  ],
  [
    "group-message",
    13,
    19,
    "personal",
    null,
    "The message meant for nobody",
    "I accidentally sent a silly draft message to a group chat. Several people saw it before I could remove it.",
    [
      [
        "Laugh at my mistake",
        {
          "confidence": 4,
          "social": 4
        },
        "I acknowledged the mistake and laughed along.",
        "The running joke",
        "Someone from the old chat brings up the incident at a casual get-together.",
        [
          "Laugh along again",
          {
            "happiness": 4,
            "social": 2
          },
          "I laughed about the old message."
        ],
        [
          "Ask to retire the joke",
          {
            "confidence": 4
          },
          "I explained that I was ready to move on."
        ]
      ],
      [
        "Explain the mix-up",
        {
          "kindness": 4,
          "confidence": 3
        },
        "I clarified that the message was a draft.",
        "The misunderstood message",
        "A different misunderstanding reminds me of how quickly written messages can be misread.",
        [
          "Clarify calmly",
          {
            "social": 4,
            "kindness": 3
          },
          "I clarified the misunderstanding."
        ],
        [
          "Take time before replying",
          {
            "stress": -3
          },
          "I waited before responding."
        ]
      ],
      [
        "Mute the chat for a while",
        {
          "stress": -4,
          "social": -2
        },
        "I took a break from the conversation.",
        "An invitation back",
        "I receive an invitation to a group conversation and remember why I stepped away.",
        [
          "Join with boundaries",
          {
            "confidence": 4,
            "social": 2
          },
          "I joined with clear boundaries."
        ],
        [
          "Decline politely",
          {
            "stress": -2
          },
          "I declined the invitation."
        ]
      ]
    ]
  ],
  [
    "presentation-file",
    21,
    64,
    "career",
    "job",
    "The presentation from last year",
    "At work, I discovered that the slides I had opened for a discussion were an outdated version. Everyone was waiting.",
    [
      [
        "Explain and continue from notes",
        {
          "performance": 4,
          "confidence": 3,
          "stress": 2
        },
        "I explained the mistake and continued using my notes.",
        "An invitation to share lessons",
        "A professional group is looking for practical lessons about presenting under pressure.",
        [
          "Share what happened",
          {
            "confidence": 4,
            "reputation": 3
          },
          "I shared my experience."
        ],
        [
          "Keep the experience private",
          {
            "stress": -2
          },
          "I kept the lesson to myself."
        ]
      ],
      [
        "Ask for a brief pause",
        {
          "performance": 3,
          "knowledge": 3
        },
        "I asked for a pause and checked the right version.",
        "The file naming debate",
        "I see a discussion about preventing document mix-ups and remember my old presentation.",
        [
          "Suggest a version system",
          {
            "knowledge": 5
          },
          "I suggested clearer version labels."
        ],
        [
          "Leave it to others",
          {
            "happiness": 2
          },
          "I left the discussion to others."
        ]
      ],
      [
        "Offer to reschedule",
        {
          "performance": -2,
          "stress": -3
        },
        "I offered to resume once the correct material was ready.",
        "A second chance to prepare",
        "Another professional discussion brings back the memory of the outdated slides.",
        [
          "Prepare a backup",
          {
            "performance": 5
          },
          "I prepared a backup before the discussion."
        ],
        [
          "Keep the agenda simple",
          {
            "stress": -3
          },
          "I kept my preparation simple."
        ]
      ]
    ]
  ],
  [
    "cafe-order",
    18,
    95,
    "personal",
    null,
    "The mysterious café order",
    "At a café, a drink arrived that looked nothing like the one I had ordered. The server looked just as confused as I did.",
    [
      [
        "Check the order politely",
        {
          "kindness": 4,
          "social": 3
        },
        "I clarified the order without blaming anyone.",
        "The familiar mix-up",
        "At another café, I notice someone else trying to explain an incorrect order.",
        [
          "Offer to help clarify",
          {
            "kindness": 4
          },
          "I offered to help explain."
        ],
        [
          "Give them space",
          {
            "stress": -2
          },
          "I gave them space to resolve it."
        ]
      ],
      [
        "Ask what the drink is",
        {
          "knowledge": 3,
          "confidence": 3
        },
        "I asked about the unfamiliar drink.",
        "A new café discovery",
        "I spot a café menu featuring the drink I once received by mistake.",
        [
          "Learn more about it",
          {
            "knowledge": 4
          },
          "I asked about the drink."
        ],
        [
          "Choose a familiar option",
          {
            "happiness": 3
          },
          "I chose something familiar."
        ]
      ],
      [
        "Cancel the mistaken order",
        {
          "stress": -2,
          "confidence": 2
        },
        "I asked to cancel the mistaken order.",
        "A clearer menu",
        "A local business invites feedback on how it describes its menu items.",
        [
          "Suggest clearer descriptions",
          {
            "knowledge": 3,
            "social": 3
          },
          "I shared a suggestion for clearer descriptions."
        ],
        [
          "Skip the survey",
          {
            "stress": -2
          },
          "I skipped the survey."
        ]
      ]
    ]
  ],
  [
    "secondhand-label",
    18,
    90,
    "money",
    null,
    "The surprising secondhand price",
    "At a secondhand shop, I found an item with two different price labels. The clerk was unsure which one was correct.",
    [
      [
        "Ask for a price check",
        {
          "knowledge": 4,
          "confidence": 3
        },
        "I asked the clerk to confirm the price.",
        "The careful shopper",
        "I encounter a similar pricing discrepancy while browsing another shop.",
        [
          "Check the details first",
          {
            "financialSkill": 4
          },
          "I checked the details before committing."
        ],
        [
          "Decide not to buy",
          {
            "stress": -2
          },
          "I decided not to buy anything."
        ]
      ],
      [
        "Point out the old label",
        {
          "kindness": 3,
          "knowledge": 3
        },
        "I pointed out that one label might be outdated.",
        "A useful consumer tip",
        "A community newsletter asks readers for practical shopping tips.",
        [
          "Share the price-label lesson",
          {
            "social": 3,
            "financialSkill": 3
          },
          "I shared the lesson about checking labels."
        ],
        [
          "Keep the advice to myself",
          {
            "happiness": 2
          },
          "I kept the advice to myself."
        ]
      ],
      [
        "Walk away",
        {
          "stress": -2
        },
        "I left without making a purchase.",
        "The tempting bargain",
        "A sale advertisement reminds me of the item with uncertain pricing.",
        [
          "Compare alternatives",
          {
            "financialSkill": 4
          },
          "I compared alternatives before deciding."
        ],
        [
          "Ignore the sale",
          {
            "stress": -2
          },
          "I ignored the sale."
        ]
      ]
    ]
  ],
  [
    "family-album",
    18,
    105,
    "family",
    "parent",
    "The mislabeled photograph",
    "While looking through old photographs, I noticed two nearly identical captions attached to completely different pictures.",
    [
      [
        "Ask the family about them",
        {
          "bond": 5,
          "kindness": 3
        },
        "I asked my family to help identify the pictures.",
        "Stories behind the pictures",
        "The old photo mix-up comes to mind while I am organizing family memories.",
        [
          "Write down the stories I remember",
          {
            "creativity": 4,
            "knowledge": 3
          },
          "I wrote down the stories I remembered."
        ],
        [
          "Preserve the pictures as they are",
          {
            "happiness": 3
          },
          "I kept the pictures in their existing form."
        ]
      ],
      [
        "Organize the album carefully",
        {
          "knowledge": 4,
          "creativity": 3
        },
        "I organized the photographs without guessing the missing details.",
        "A request for a family archive",
        "I come across another collection of old photos and think about making their history easier to preserve.",
        [
          "Create an index",
          {
            "knowledge": 5
          },
          "I made a simple index."
        ],
        [
          "Keep a small collection",
          {
            "happiness": 3
          },
          "I kept a small collection of memories."
        ]
      ],
      [
        "Leave the mystery alone",
        {
          "happiness": 2,
          "stress": -2
        },
        "I chose to leave the mystery unresolved.",
        "The mystery photograph",
        "An unfamiliar photograph reminds me that not every memory has a complete explanation.",
        [
          "Record what I actually know",
          {
            "knowledge": 4
          },
          "I recorded only what I knew."
        ],
        [
          "Enjoy the photograph",
          {
            "happiness": 4
          },
          "I enjoyed the photograph without adding a story."
        ]
      ]
    ]
  ],
  [
    "community-complaint",
    18,
    100,
    "personal",
    null,
    "The neighborhood notice",
    "I saw a neighborhood notice blaming the wrong resident for a recurring problem. The information on the notice was incomplete.",
    [
      [
        "Ask for a factual correction",
        {
          "kindness": 5,
          "reputation": 3
        },
        "I asked for the information to be checked before blaming anyone.",
        "A better neighborhood notice",
        "A local discussion revisits the need for accurate community notices.",
        [
          "Suggest a fact-checking step",
          {
            "reputation": 4,
            "kindness": 3
          },
          "I suggested checking information before posting."
        ],
        [
          "Listen without joining the project",
          {
            "knowledge": 3
          },
          "I listened without joining the project."
        ]
      ],
      [
        "Speak privately to the organizer",
        {
          "social": 4,
          "confidence": 3
        },
        "I raised my concern privately with the organizer.",
        "A request for feedback",
        "A community organizer asks for feedback on how concerns should be handled.",
        [
          "Offer constructive feedback",
          {
            "social": 4,
            "knowledge": 3
          },
          "I offered constructive feedback."
        ],
        [
          "Decline the request",
          {
            "stress": -2
          },
          "I declined the request."
        ]
      ],
      [
        "Avoid spreading the notice",
        {
          "kindness": 2,
          "stress": -2
        },
        "I chose not to repeat information I could not verify.",
        "A new rumor",
        "Another neighborhood rumor reminds me of the earlier notice.",
        [
          "Ask for reliable information",
          {
            "knowledge": 4
          },
          "I asked for reliable information."
        ],
        [
          "Refuse to repeat it",
          {
            "kindness": 3
          },
          "I refused to pass it on."
        ]
      ]
    ]
  ],
  [
    "appointment-date",
    18,
    100,
    "health",
    null,
    "The wrong appointment date",
    "I was preparing to attend a routine appointment when I noticed that the date I had written down was different from the confirmation message.",
    [
      [
        "Contact the office to confirm",
        {
          "knowledge": 4,
          "stress": -2
        },
        "I confirmed the appointment rather than guessing.",
        "A calendar reminder",
        "I am arranging another appointment and remember the confusion over the date.",
        [
          "Set a reliable reminder",
          {
            "knowledge": 4
          },
          "I set a reminder."
        ],
        [
          "Check the confirmation manually",
          {
            "confidence": 3
          },
          "I checked the confirmation myself."
        ]
      ],
      [
        "Ask to verify the booking",
        {
          "confidence": 3,
          "knowledge": 3
        },
        "I asked the office to verify the booking details.",
        "Organizing important messages",
        "I notice that my important confirmations are becoming hard to find.",
        [
          "Organize my confirmations",
          {
            "knowledge": 4,
            "stress": -2
          },
          "I organized my confirmation messages."
        ],
        [
          "Keep a short written list",
          {
            "knowledge": 3
          },
          "I kept a short list."
        ]
      ],
      [
        "Arrange a different time if needed",
        {
          "stress": -3
        },
        "I asked about arranging another appointment time if needed.",
        "A less crowded schedule",
        "I remember the appointment confusion while reviewing my schedule.",
        [
          "Leave more time between plans",
          {
            "stress": -4
          },
          "I left more space in my schedule."
        ],
        [
          "Keep my current routine",
          {
            "confidence": 2
          },
          "I kept my routine."
        ]
      ]
    ]
  ],
  [
    "library-note",
    55,
    105,
    "legacy",
    null,
    "The note in the library book",
    "I found a handwritten reading recommendation tucked into a library book. It was not addressed to anyone in particular.",
    [
      [
        "Try the recommendation",
        {
          "knowledge": 4,
          "creativity": 3
        },
        "I made a note of the recommendation.",
        "A different reading list",
        "A reading group is sharing books that unexpectedly shaped its members’ interests.",
        [
          "Share my own recommendation",
          {
            "social": 4,
            "knowledge": 3
          },
          "I shared a book recommendation."
        ],
        [
          "Read on my own",
          {
            "happiness": 4
          },
          "I chose to read independently."
        ]
      ],
      [
        "Hand the note to the librarian",
        {
          "kindness": 4
        },
        "I handed the note to the librarian.",
        "The community bookshelf",
        "A library asks for ideas for a community recommendation board.",
        [
          "Suggest a shared board",
          {
            "creativity": 4,
            "kindness": 3
          },
          "I suggested a shared recommendation board."
        ],
        [
          "Browse the shelves",
          {
            "happiness": 3
          },
          "I browsed the shelves instead."
        ]
      ],
      [
        "Leave it for the next reader",
        {
          "happiness": 3
        },
        "I left the note tucked in the book.",
        "A small literary surprise",
        "I remember the old note while browsing another book.",
        [
          "Write a recommendation for the library board",
          {
            "creativity": 4
          },
          "I wrote a recommendation for the board."
        ],
        [
          "Enjoy the quiet afternoon",
          {
            "happiness": 4
          },
          "I enjoyed a quiet afternoon of reading."
        ]
      ]
    ]
  ]
];
export const autobiographyKeys=rows.map(r=>'autobiography-'+r[0]);
const choice=(text,effects,narrative)=>({text,effects:{...effects},narrative});
export function autobiographyCards(start){
 const cards=[];
 for(const [key,min,max,category,requires,title,prompt,branches] of rows){
  const id=start+cards.length,arc='autobiography-'+key;
  cards.push({id,title,prompt,min,max,category,requires:requires||undefined,origin:'everyday-surprise',autobiography:true,arcStart:arc,delay:2,followIds:branches.map((_,i)=>id+1+i),choices:branches.map(b=>choice(...b.slice(0,3)))});
  for(const [i,b] of branches.entries())cards.push({id:id+1+i,title:b[3],prompt:b[4],min:0,max:110,category,origin:'autobiography-followup',autobiography:true,arcEnd:arc,choices:[choice(...b[5]),choice(...b[6])]});
 }
 return cards;
}
export function autobiographyNarrative(event,choice){return event.prompt+' '+choice.narrative;}
