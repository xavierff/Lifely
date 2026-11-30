// Original consequential comedy and ordinary-life arcs. Append IDs only.
const rows=[
  [
    "wrong-prize",
    8,
    17,
    "childhood",
    null,
    "The spectacularly wrong trophy",
    "At a school awards ceremony, a trophy for competitive gardening is mistakenly handed to you for a science project.",
    [
      "Explain the mix-up with a joke",
      {
        "confidence": 4,
        "social": 5
      }
    ],
    [
      "Accept the trophy with a ridiculous speech",
      {
        "creativity": 5,
        "reputation": -3,
        "stress": 2
      }
    ],
    [
      "Return it quietly",
      {
        "kindness": 3,
        "stress": -2
      }
    ],
    "The awards host returns",
    "The teacher organizing another ceremony remembers how you handled the mix-up and asks for help.",
    [
      "Help write a funny introduction",
      {
        "creativity": 5,
        "social": 4
      }
    ],
    [
      "Politely decline",
      {
        "stress": -2
      }
    ],
    "The gardening champion finds you",
    "The real gardening winner has heard about your speech and challenges you to grow something unusual.",
    [
      "Join the friendly contest",
      {
        "knowledge": 4,
        "confidence": 3,
        "stress": 2
      }
    ],
    [
      "Apologize and congratulate them",
      {
        "kindness": 5,
        "reputation": 2
      }
    ]
  ],
  [
    "school-band",
    12,
    18,
    "childhood",
    null,
    "The band with no drummer",
    "A student band asks you to play at a school show. The drummer has vanished and nobody agrees on the song.",
    [
      "Learn a simple rhythm and rehearse",
      {
        "creativity": 5,
        "knowledge": 3,
        "stress": 4
      }
    ],
    [
      "Suggest an absurd a cappella performance",
      {
        "social": 4,
        "confidence": 6,
        "stress": 5
      }
    ],
    [
      "Watch the performance instead",
      {
        "happiness": 3
      }
    ],
    "An invitation to a practice session",
    "Someone from the show invites you to a community rehearsal, remembering your willingness to learn.",
    [
      "Learn another part",
      {
        "creativity": 6,
        "confidence": 3
      }
    ],
    [
      "Enjoy the music without performing",
      {
        "happiness": 4
      }
    ],
    "The unexpectedly popular performance",
    "The unusual performance has become an affectionate local legend; a gathering invites you to recreate it.",
    [
      "Perform a new comic arrangement",
      {
        "creativity": 7,
        "social": 4
      }
    ],
    [
      "Retire the joke gracefully",
      {
        "reputation": 2,
        "stress": -3
      }
    ]
  ],
  [
    "roommate-label",
    18,
    45,
    "personal",
    null,
    "The fridge with a constitution",
    "At a shared meal, someone suggests labeling every shelf and forming a committee to settle leftover disputes.",
    [
      "Propose a fair system",
      {
        "kindness": 5,
        "stress": -3
      }
    ],
    [
      "Write a mock constitution for leftovers",
      {
        "creativity": 6,
        "social": 3,
        "stress": 2
      }
    ],
    [
      "Buy your own meal and avoid the debate",
      {
        "cash": -35,
        "happiness": 2
      }
    ],
    "An invitation to organize a meal",
    "The host of the earlier gathering asks you to help plan a community meal with clear shared expectations.",
    [
      "Coordinate the food list",
      {
        "kindness": 5,
        "confidence": 3
      }
    ],
    [
      "Bring a dish and leave organizing to others",
      {
        "cash": -25,
        "happiness": 4
      }
    ],
    "The leftover constitution goes public",
    "Your humorous rules inspired a local potluck theme, and the organizers ask for a new opening announcement.",
    [
      "Write another playful announcement",
      {
        "creativity": 5,
        "reputation": 3
      }
    ],
    [
      "Let someone else take the stage",
      {
        "stress": -2
      }
    ]
  ],
  [
    "office-mascot",
    20,
    65,
    "career",
    "job",
    "The accidental office mascot",
    "A novelty mug you brought to work becomes the unofficial symbol of the department. Your manager asks whether to use it in a presentation.",
    [
      "Suggest a small team-building joke",
      {
        "performance": 3,
        "social": 4
      }
    ],
    [
      "Pitch an extravagant mascot campaign",
      {
        "creativity": 6,
        "stress": 5,
        "reputation": -2
      }
    ],
    [
      "Keep the mug on your desk",
      {
        "stress": -2
      }
    ],
    "A team celebration",
    "The department remembers the playful presentation and invites you to contribute a new activity.",
    [
      "Plan a short inclusive game",
      {
        "performance": 4,
        "kindness": 3
      }
    ],
    [
      "Attend without leading",
      {
        "happiness": 3
      }
    ],
    "The mascot proposal resurfaces",
    "A group organizing a workplace event wants to revisit the larger mascot idea with a realistic budget.",
    [
      "Offer a simpler design",
      {
        "creativity": 5,
        "financialSkill": 3
      }
    ],
    [
      "Withdraw the old proposal",
      {
        "confidence": 2,
        "stress": -3
      }
    ]
  ],
  [
    "bad-review",
    18,
    100,
    "business",
    "business",
    "A review that reviews everything except your product",
    "A customer writes a long review of the color of your shop's sign, without mentioning what they bought.",
    [
      "Respond with humor and ask for useful feedback",
      {
        "businessQuality": 3,
        "reputation": 4
      }
    ],
    [
      "Redesign the sign immediately",
      {
        "cash": -250,
        "creativity": 4,
        "stress": 3
      }
    ],
    [
      "Leave the review unanswered",
      {
        "stress": -2
      }
    ],
    "The useful feedback arrives",
    "A later customer survey references the original response and offers clearer suggestions.",
    [
      "Improve a small feature",
      {
        "cash": -100,
        "businessQuality": 5
      }
    ],
    [
      "Thank respondents and keep the current design",
      {
        "reputation": 3
      }
    ],
    "The sign becomes a local curiosity",
    "A local design group invites you to discuss the unusual sign redesign.",
    [
      "Share what the redesign taught you",
      {
        "financialSkill": 4,
        "confidence": 3
      }
    ],
    [
      "Keep the design private",
      {
        "stress": -2
      }
    ]
  ],
  [
    "public-reading",
    18,
    75,
    "personal",
    null,
    "Your unfinished poem on the program",
    "At an open-mic night, you discover your name on the program for a poem you never finished.",
    [
      "Read a short honest draft",
      {
        "creativity": 5,
        "confidence": 4,
        "stress": 3
      }
    ],
    [
      "Turn the missing ending into audience participation",
      {
        "social": 6,
        "confidence": 4,
        "stress": 5
      }
    ],
    [
      "Ask to be removed from the program",
      {
        "stress": -4
      }
    ],
    "A writing group invitation",
    "A reader remembers your draft and invites you to a workshop.",
    [
      "Attend and revise the poem",
      {
        "creativity": 7,
        "knowledge": 3
      }
    ],
    [
      "Keep writing privately",
      {
        "creativity": 3,
        "stress": -2
      }
    ],
    "The open-ended poem returns",
    "A host remembers the audience participation and asks whether you want to repeat the experiment.",
    [
      "Try a new collaborative poem",
      {
        "social": 5,
        "creativity": 6
      }
    ],
    [
      "Enjoy someone else's performance",
      {
        "happiness": 4
      }
    ]
  ],
  [
    "trip-suitcase",
    18,
    90,
    "personal",
    null,
    "The suitcase full of costume hats",
    "A luggage mix-up at a community excursion leaves you with a bag containing costume hats. Staff are arranging the return.",
    [
      "Help staff identify the owner",
      {
        "kindness": 5,
        "social": 3
      }
    ],
    [
      "Suggest a photo booth with the owner's permission",
      {
        "creativity": 5,
        "confidence": 3
      }
    ],
    [
      "Wait for staff to resolve it",
      {
        "stress": -2
      }
    ],
    "An unexpected thank-you",
    "The excursion organizer remembers your help and invites you to a volunteer welcome session.",
    [
      "Welcome new visitors",
      {
        "kindness": 5,
        "social": 4
      }
    ],
    [
      "Send a friendly message",
      {
        "happiness": 3
      }
    ],
    "A costume event invitation",
    "The organizers of a later community event recall the costume idea and invite you to contribute.",
    [
      "Make a costume of your own",
      {
        "cash": -40,
        "creativity": 6
      }
    ],
    [
      "Attend as a spectator",
      {
        "happiness": 4
      }
    ]
  ],
  [
    "talent-auction",
    25,
    90,
    "personal",
    null,
    "The auction of useless talents",
    "A charity event auctions humorous services, including extremely dramatic readings of grocery lists.",
    [
      "Offer a modest useful service",
      {
        "kindness": 6,
        "confidence": 3
      }
    ],
    [
      "Perform an overdramatic grocery list",
      {
        "creativity": 6,
        "social": 4,
        "stress": 3
      }
    ],
    [
      "Donate a small amount instead",
      {
        "cash": -30,
        "kindness": 4
      }
    ],
    "The volunteer thank-you gathering",
    "The organizers remember your contribution and invite you to another community event.",
    [
      "Offer help again",
      {
        "kindness": 6,
        "reputation": 3
      }
    ],
    [
      "Enjoy the gathering",
      {
        "happiness": 4
      }
    ],
    "A ridiculous reading contest",
    "The comedic reading inspired a small amateur contest.",
    [
      "Try a new reading",
      {
        "confidence": 5,
        "creativity": 5
      }
    ],
    [
      "Cheer for other performers",
      {
        "social": 3,
        "happiness": 3
      }
    ]
  ],
  [
    "family-recipe",
    35,
    100,
    "family",
    null,
    "The recipe with impossible measurements",
    "At a gathering, a handwritten recipe calls for 'one handful of optimism' and no temperature.",
    [
      "Reconstruct the recipe carefully",
      {
        "knowledge": 4,
        "kindness": 4
      }
    ],
    [
      "Invent a new version with a funny name",
      {
        "creativity": 6,
        "happiness": 3
      }
    ],
    [
      "Bring a familiar dish instead",
      {
        "cash": -25,
        "stress": -2
      }
    ],
    "A recipe exchange",
    "A later gathering remembers the recipe and invites people to write down their own traditions.",
    [
      "Document the recipe and its story",
      {
        "knowledge": 4,
        "kindness": 5
      }
    ],
    [
      "Listen to other people's stories",
      {
        "happiness": 4
      }
    ],
    "A friendly cooking rematch",
    "The unusual dish has inspired a lighthearted cooking exchange.",
    [
      "Make a new variation",
      {
        "cash": -30,
        "creativity": 6
      }
    ],
    [
      "Enjoy the tasting",
      {
        "happiness": 4,
        "social": 2
      }
    ]
  ],
  [
    "senior-class",
    60,
    105,
    "legacy",
    null,
    "The class where everyone is a beginner",
    "You join a local class and find that the youngest participant is teaching everyone an unexpectedly complicated dance.",
    [
      "Practice patiently at your own pace",
      {
        "health": 3,
        "confidence": 4,
        "happiness": 3
      }
    ],
    [
      "Suggest a humorous slow-motion version",
      {
        "creativity": 5,
        "social": 4
      }
    ],
    [
      "Choose to watch and enjoy the music",
      {
        "happiness": 4,
        "stress": -2
      }
    ],
    "A beginner's reunion",
    "The class invites returning learners to share what has helped them gain confidence.",
    [
      "Share your patient practice routine",
      {
        "kindness": 4,
        "confidence": 4
      }
    ],
    [
      "Listen and enjoy the reunion",
      {
        "happiness": 4
      }
    ],
    "The slow-motion show",
    "A community celebration invites the class to demonstrate the funny slow-motion dance.",
    [
      "Join the performance",
      {
        "health": 2,
        "confidence": 5,
        "social": 3
      }
    ],
    [
      "Applaud the group",
      {
        "happiness": 4,
        "kindness": 2
      }
    ]
  ]
];
const choices=list=>list.map(([text,effects])=>({text,effects}));
export function wildLifeCards(start){const cards=[];for(const [key,min,max,category,requires,title,prompt,a,b,c,t1,p1,a1,b1,t2,p2,a2,b2] of rows){const id=start+cards.length,arc='wild-life-'+key;cards.push({id,title,prompt,min,max,category,requires:requires||undefined,origin:'wild-life',arcStart:arc,followId:id+1,followIds:[id+1,id+2,null],delay:2,choices:choices([a,b,c])});cards.push({id:id+1,title:t1,prompt:p1,min:0,max:110,category,origin:'wild-life-followup',arcEnd:arc,choices:choices([a1,b1])});cards.push({id:id+2,title:t2,prompt:p2,min:0,max:110,category,origin:'wild-life-followup',arcEnd:arc,choices:choices([a2,b2])});}return cards;}
