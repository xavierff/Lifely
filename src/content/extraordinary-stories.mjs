// Rare authored episodes, outcome-specific memories, and bounded stat consequences.
export const extraordinaryThemes=Object.freeze([
  {
    "id": "lost-voice",
    "title": "The speech that went hilariously wrong",
    "min": 14,
    "context": "A public mistake might become a story worth telling.",
    "beats": [
      "The microphone is live",
      "The unexpected laugh",
      "The invitation to return"
    ],
    "scenes": [
      "{first} has asked you to introduce a community event. Just as you step up, {second} notices that the notes you were given are for an entirely different occasion.",
      "The audience has noticed the mix-up. The organizer offers you a moment to recover, and the room is waiting to see what happens next.",
      "After the event, the organizer asks whether you would help with a future gathering. You must decide what the experience means to you."
    ],
    "choices": [
      [
        [
          "Acknowledge the mix-up and thank the audience",
          "Keep everyone comfortable",
          "care"
        ],
        [
          "Ask for the correct introduction",
          "Recover without guessing",
          "truth"
        ],
        [
          "Turn the mix-up into a harmless joke",
          "Take a creative risk",
          "bold"
        ]
      ],
      [
        [
          "Invite the organizer to help",
          "Share the responsibility",
          "care"
        ],
        [
          "Check the program before continuing",
          "Get the details right",
          "truth"
        ],
        [
          "Give a short improvised introduction",
          "Try to win the room over",
          "bold"
        ]
      ],
      [
        [
          "Thank everyone and finish quietly",
          "Leave with a good memory",
          "care"
        ],
        [
          "Offer to help prepare future events",
          "Use what you learned",
          "truth"
        ],
        [
          "Accept a future speaking opportunity",
          "Make the mistake a turning point",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "You chose to acknowledge the mix-up openly.",
        "You asked for the correct notes rather than guessing.",
        "Your attempt at humor has changed the atmosphere."
      ],
      [
        "Your invitation for help is remembered.",
        "Your attention to the program informs the offer.",
        "Your improvised introduction is part of the organizer's decision."
      ]
    ],
    "rarity": "extraordinary",
    "endings": [
      "The mix-up became a shared joke rather than an embarrassment.",
      "The organizer appreciated your effort to set the record straight.",
      "The awkward moment left the group less comfortable about working together.",
      "The speech remained a memorable but rather awkward experience."
    ],
    "echoes": [
      "The old microphone mishap comes up again as a fond memory.",
      "A later event uses a clearer introduction process, recalling the mix-up.",
      "The memory of the awkward speech still makes a new invitation feel uncomfortable.",
      "A later gathering reminds you of the speech that went wrong."
    ],
    "stat": "reputation",
    "gain": 5,
    "loss": -3
  },
  {
    "id": "unlikely-allies",
    "title": "The friendship nobody saw coming",
    "min": 16,
    "context": "Two people with very different outlooks unexpectedly need each other.",
    "beats": [
      "The unlikely pairing",
      "The discovery in common",
      "The choice to stay in touch"
    ],
    "scenes": [
      "{first} and {second} have been assigned to the same volunteer project. They disagree about almost everything, but the organizer asks you to help them find a workable approach.",
      "While planning the project, both discover that they have a surprisingly similar interest. Neither expected to find common ground.",
      "The project ends, and the two people have to decide whether they want to meet again or leave the connection where it began."
    ],
    "choices": [
      [
        [
          "Invite both to explain what matters to them",
          "Give each person room",
          "care"
        ],
        [
          "Find a task they can agree on",
          "Start with practical common ground",
          "truth"
        ],
        [
          "Suggest a surprising joint activity",
          "Risk a slightly awkward introduction",
          "bold"
        ]
      ],
      [
        [
          "Encourage them to share their interest",
          "Let the connection grow naturally",
          "care"
        ],
        [
          "Ask how the shared interest can help the project",
          "Keep the work moving",
          "truth"
        ],
        [
          "Propose a new activity around their interest",
          "Take a chance on a friendship",
          "bold"
        ]
      ],
      [
        [
          "Leave the invitation open to both",
          "Respect their independence",
          "care"
        ],
        [
          "Agree on a small future plan",
          "Avoid unrealistic expectations",
          "truth"
        ],
        [
          "Invite them both to a new gathering",
          "Make the unexpected connection a tradition",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "Your invitation to listen created space for different views.",
        "Your practical suggestion gave the pair a shared task.",
        "Your unexpected activity has become a topic of conversation."
      ],
      [
        "You encouraged them to talk about their shared interest.",
        "You connected the discovery to the work.",
        "You proposed another activity around the interest."
      ]
    ],
    "rarity": "extraordinary",
    "endings": [
      "An unlikely partnership became a warm shared memory.",
      "The pair found a practical way to cooperate.",
      "The attempted introduction left the pair uncomfortable.",
      "The project ended without a clear new friendship."
    ],
    "echoes": [
      "The volunteer project is remembered as an unexpected connection.",
      "The practical agreement is remembered during another project.",
      "The awkward pairing still colors memories of the project.",
      "An ordinary conversation brings the volunteer project to mind."
    ],
    "stat": "social",
    "gain": 5,
    "loss": -2
  },
  {
    "id": "hidden-talent",
    "title": "A talent you never knew you had",
    "min": 18,
    "context": "A last-minute challenge reveals an unexpected strength.",
    "beats": [
      "One empty slot",
      "A surprise response",
      "A bigger opportunity"
    ],
    "scenes": [
      "{first} is helping with a local creative showcase. An entrant drops out, and {second} suggests you try a short entry using a skill you usually keep to yourself.",
      "A reviewer takes an interest in the entry and asks how you developed the idea. The group is unsure whether to treat it as a hobby or something more.",
      "The reviewer offers a future workshop, but taking part would mean giving up some of your spare time."
    ],
    "choices": [
      [
        [
          "Ask for feedback before entering",
          "Make the experience collaborative",
          "care"
        ],
        [
          "Read the entry requirements",
          "Understand what is expected",
          "truth"
        ],
        [
          "Enter your idea at the last minute",
          "Take a creative chance",
          "bold"
        ]
      ],
      [
        [
          "Credit the people who helped",
          "Share the recognition",
          "care"
        ],
        [
          "Ask the reviewer what worked",
          "Learn from specific feedback",
          "truth"
        ],
        [
          "Show a second idea",
          "Test whether the first response was a fluke",
          "bold"
        ]
      ],
      [
        [
          "Keep creating for enjoyment",
          "Protect the pleasure of the hobby",
          "care"
        ],
        [
          "Plan a manageable practice routine",
          "Build skill steadily",
          "truth"
        ],
        [
          "Apply for the future workshop",
          "Try a more ambitious direction",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "Your request for feedback remains part of the discussion.",
        "The requirements you reviewed give context to the entry.",
        "Your last-minute entry has given the group something new to discuss."
      ],
      [
        "Your decision to credit others is remembered.",
        "The reviewer's feedback informs the workshop decision.",
        "Your second idea has broadened the discussion."
      ]
    ],
    "rarity": "extraordinary",
    "endings": [
      "The showcase became an encouraging creative milestone.",
      "You learned what was worth developing next.",
      "The experience exposed uncomfortable disagreements about the entry.",
      "The showcase left you with mixed feelings about pursuing the skill."
    ],
    "echoes": [
      "A later creative opportunity reminds you of the encouraging showcase.",
      "You recall the reviewer's useful feedback while practicing.",
      "The tense showcase remains a difficult creative memory.",
      "The old entry is a reminder that talent takes time to develop."
    ],
    "stat": "creativity",
    "gain": 6,
    "loss": -2
  },
  {
    "id": "returned-favor",
    "title": "The favor that came back years later",
    "min": 30,
    "context": "An old act of generosity returns in an unexpected form.",
    "beats": [
      "A familiar face",
      "An unexpected offer",
      "What to do with the opportunity"
    ],
    "scenes": [
      "At a local gathering, {first} remembers a time when you helped someone solve a small problem. {second} has heard the story and wants to organize a new community project inspired by it.",
      "The group offers you a role in the project, but the proposed commitment is larger than expected. Both people have different views on what you owe the community.",
      "The organizers ask what kind of involvement you want to commit to. You can help on your own terms, clarify the arrangement or take on a larger role."
    ],
    "choices": [
      [
        [
          "Hear what both people remember",
          "Learn why the small favor mattered",
          "care"
        ],
        [
          "Ask about the new project's purpose",
          "Separate the memory from the new request",
          "truth"
        ],
        [
          "Offer to explore a leadership role",
          "See whether the opportunity suits you",
          "bold"
        ]
      ],
      [
        [
          "Explain what you can realistically give",
          "Set kind boundaries",
          "care"
        ],
        [
          "Ask for a written plan",
          "Clarify time and responsibilities",
          "truth"
        ],
        [
          "Propose a larger community initiative",
          "Accept more responsibility",
          "bold"
        ]
      ],
      [
        [
          "Commit to a small sustainable contribution",
          "Keep the promise manageable",
          "care"
        ],
        [
          "Agree on a clearly defined role",
          "Make expectations explicit",
          "truth"
        ],
        [
          "Volunteer to lead the next stage",
          "Accept the responsibility of leadership",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "You asked the others to share their memories.",
        "You questioned the purpose of the new project.",
        "You explored the possibility of a leadership role."
      ],
      [
        "Your realistic boundaries shape the next discussion.",
        "The written plan you requested is relevant to the offer.",
        "Your larger initiative is being considered."
      ]
    ],
    "rarity": "extraordinary",
    "endings": [
      "The old favor inspired a renewed sense of connection.",
      "The group agreed on a clearer way to contribute.",
      "The opportunity became strained by competing expectations.",
      "The invitation left you with mixed feelings about obligation."
    ],
    "echoes": [
      "The old favor is remembered as a small act that mattered.",
      "A later community project recalls the clearer arrangement.",
      "The experience remains a reminder of the cost of unclear expectations.",
      "Another request brings the old favor to mind."
    ],
    "stat": "kindness",
    "gain": 5,
    "loss": -2
  },
  {
    "id": "second-act",
    "title": "The audition for a second act",
    "min": 50,
    "context": "An unexpected invitation challenges the idea that some dreams are too late.",
    "beats": [
      "A new beginning",
      "A difficult rehearsal",
      "The final choice"
    ],
    "scenes": [
      "{first} shows you a notice for an all-ages amateur performance. {second} wonders whether you might enjoy trying something you never had time for earlier in life.",
      "At a first meeting, the organizer describes a demanding rehearsal schedule. You find the idea exciting but are not sure how it fits your life.",
      "The organizer offers several ways to participate: a modest role, a clearly scheduled commitment, or a chance to audition for a more prominent part."
    ],
    "choices": [
      [
        [
          "Ask the others what they enjoy about it",
          "Make the activity a shared exploration",
          "care"
        ],
        [
          "Find out what participation involves",
          "Understand the commitment",
          "truth"
        ],
        [
          "Agree to try the first session",
          "Take a chance on something new",
          "bold"
        ]
      ],
      [
        [
          "Choose a pace that suits everyone",
          "Keep the activity enjoyable",
          "care"
        ],
        [
          "Review the schedule and practical limits",
          "Make a realistic plan",
          "truth"
        ],
        [
          "Try a challenging rehearsal exercise",
          "Test what you can do",
          "bold"
        ]
      ],
      [
        [
          "Accept a small role for enjoyment",
          "Put the experience first",
          "care"
        ],
        [
          "Choose a role with a clear schedule",
          "Balance the hobby with your life",
          "truth"
        ],
        [
          "Audition for a more prominent part",
          "Pursue an unexpected new dream",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "Your interest in the others' experience has shaped the discussion.",
        "Your questions about the commitment remain relevant.",
        "Your willingness to try a session has brought you to the rehearsal discussion."
      ],
      [
        "Your emphasis on a comfortable pace matters to the offer.",
        "Your schedule review helps frame the final choice.",
        "The challenging exercise you tried informs the next decision."
      ]
    ],
    "rarity": "extraordinary",
    "endings": [
      "The invitation became a joyful reminder that new interests are possible.",
      "You found a realistic way to explore the activity.",
      "The pressure around the activity left uncomfortable feelings.",
      "The experience remained an intriguing possibility rather than a clear new direction."
    ],
    "echoes": [
      "A later invitation reminds you of the joy of trying something new.",
      "The realistic approach to the hobby remains a useful memory.",
      "The rehearsal's tension still makes similar invitations feel difficult.",
      "The notice for the performance remains a memorable what-if."
    ],
    "stat": "happiness",
    "gain": 6,
    "loss": -3
  }
]);
const outcomes=['reconciled','clarified','fractured','complicated'];
export const extraordinaryTheme=id=>extraordinaryThemes.find(t=>t.id===id)||null;
export function extraordinaryWeight(theme,d){if(theme.rarity!=='extraordinary')return 1;const history=[...(d.completed||[]),...(d.queue||[]),...(d.active?[d.active]:[])];if(history.some(e=>!e.sourceLife&&e.theme===theme.id))return 0;return .28;}
export function extraordinaryResult(id,outcome){const t=extraordinaryTheme(id),i=outcomes.indexOf(outcome);if(!t||i<0)return null;return {ending:t.endings[i],echo:t.echoes[i],stat:t.stat,delta:i<2?t.gain:t.loss};}
