// Original authored entertainment episodes; their scenes react to the actual preceding reply.
export const entertainmentThemes=Object.freeze([
  {
    "id": "wrong-envelope",
    "title": "The envelope that went to the wrong person",
    "min": 15,
    "context": "A harmless mistake has turned into a surprisingly personal mystery.",
    "beats": [
      "A message with the wrong name",
      "The unexpected explanation",
      "An ending nobody predicted"
    ],
    "scenes": [
      "{first} has received an envelope intended for {second}. The sender's name is missing, and both people are convinced it contains an invitation to a secret event.",
      "The envelope actually contains an entry ticket to a small storytelling contest, along with a note asking the recipient to bring a guest. Both people have different ideas about what to do.",
      "The organizer confirms that the ticket was accidentally sent to the wrong address and offers the group a chance to tell the story of the mix-up onstage."
    ],
    "choices": [
      [
        [
          "Ask them both before opening it",
          "Respect the intended recipient",
          "care"
        ],
        [
          "Check the address and contact the sender",
          "Find out what happened without guessing",
          "truth"
        ],
        [
          "Volunteer to unravel the mix-up",
          "Take the lead in resolving a curious mystery",
          "bold"
        ]
      ],
      [
        [
          "Invite both people to discuss the ticket",
          "Avoid turning the mistake into a rivalry",
          "care"
        ],
        [
          "Ask the organizer to confirm who may attend",
          "Check the actual entry rules",
          "truth"
        ],
        [
          "Pitch a funny joint performance",
          "Risk a little embarrassment for a memorable experience",
          "bold"
        ]
      ],
      [
        [
          "Share the spotlight together",
          "Give everyone a chance to enjoy the moment",
          "care"
        ],
        [
          "Tell the true story of the mix-up",
          "Make the humor come from what actually happened",
          "truth"
        ],
        [
          "Tell the story onstage yourself",
          "Take the microphone and accept the attention",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "Both people have had a chance to explain how they received the message.",
        "The address and the sender's missing name are now the focus of the conversation.",
        "Your offer to solve the mystery has put you at the center of the discussion."
      ],
      [
        "Your invitation to talk together is still on everyone's mind.",
        "Everyone is waiting to see whether the entry rules settle the matter.",
        "Your proposed performance has given the group an unexpected possibility."
      ]
    ]
  },
  {
    "id": "accidental-star",
    "title": "The performance nobody rehearsed",
    "min": 12,
    "context": "An ordinary gathering is about to become a story people will tell for years.",
    "beats": [
      "The missing performer",
      "The surprise audience",
      "The next invitation"
    ],
    "scenes": [
      "At a neighborhood gathering, {first} discovers that a scheduled performer has canceled. {second} suggests the group improvise something using a few props and a microphone.",
      "A small crowd gathers. The organizer asks whether the group can fill another short slot, but the two people disagree about how much attention they want.",
      "The organizer offers a place in a future community show. The group must decide whether the performance should become a hobby or simply remain a funny memory."
    ],
    "choices": [
      [
        [
          "Ask who feels comfortable performing",
          "Keep the gathering fun for everyone",
          "care"
        ],
        [
          "Find out what the organizer actually needs",
          "Plan a short manageable performance",
          "truth"
        ],
        [
          "Volunteer to improvise a short act",
          "Take a creative risk in front of the crowd",
          "bold"
        ]
      ],
      [
        [
          "Give the quieter performer a smaller role",
          "Respect their comfort while keeping them included",
          "care"
        ],
        [
          "Organize a clear running order",
          "Keep the show from getting chaotic",
          "truth"
        ],
        [
          "Suggest an audience participation game",
          "Try a bigger creative idea",
          "bold"
        ]
      ],
      [
        [
          "Agree only if everyone wants to return",
          "Make the next performance a shared decision",
          "care"
        ],
        [
          "Ask about rehearsal time before committing",
          "Balance the opportunity with real priorities",
          "truth"
        ],
        [
          "Sign up for another performance",
          "Turn the surprise into a new challenge",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "Your concern for everyone's comfort is still shaping the discussion.",
        "The practical details you asked about are central to the next decision.",
        "Your offer to perform has made you part of the show's plans."
      ],
      [
        "The group remembers your suggestion to include quieter participants.",
        "Your proposed running order is part of the discussion about another show.",
        "The idea of audience participation has raised the stakes for a future performance."
      ]
    ]
  },
  {
    "id": "forgotten-time-capsule",
    "title": "The time capsule nobody remembered",
    "min": 25,
    "context": "An unexpected object brings old memories and new disagreements.",
    "beats": [
      "A box from the past",
      "What should stay private?",
      "A message for the future"
    ],
    "scenes": [
      "While helping sort old belongings, {first} finds a sealed box of notes and photographs. {second} recognizes the handwriting but cannot remember who assembled it.",
      "The group discovers that some notes are funny and others are surprisingly personal. They need to decide what can be shared and what should stay private.",
      "A community archive offers to preserve selected memories with permission. The group can also create a new capsule or keep the old one private."
    ],
    "choices": [
      [
        [
          "Ask both people what they remember",
          "Let the owners decide how to handle the box",
          "care"
        ],
        [
          "Check the dates and names on the outside",
          "Establish the history before guessing",
          "truth"
        ],
        [
          "Propose opening it together with permission",
          "Turn the discovery into a shared event",
          "bold"
        ]
      ],
      [
        [
          "Keep personal notes private",
          "Respect the wishes of the people involved",
          "care"
        ],
        [
          "Sort items by ownership and permission",
          "Avoid sharing anything without consent",
          "truth"
        ],
        [
          "Suggest a display of approved funny memories",
          "Try something ambitious without exposing private material",
          "bold"
        ]
      ],
      [
        [
          "Return personal items to their owners",
          "Keep the most intimate memories close",
          "care"
        ],
        [
          "Preserve a small set of approved items",
          "Create a reliable record for later generations",
          "truth"
        ],
        [
          "Create a new capsule with willing participants",
          "Make a new tradition from the discovery",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "The discussion began with what each person remembered about the box.",
        "Your questions about dates and names have encouraged everyone to think about its history.",
        "Your proposal to open the box together has prompted a conversation about permission."
      ],
      [
        "Your emphasis on privacy matters as the archive makes its offer.",
        "Your proposed ownership checks are relevant to what may be preserved.",
        "Your display idea is now being weighed against the need for permission."
      ]
    ]
  },
  {
    "id": "unexpected-rematch",
    "title": "The rematch with a ridiculous trophy",
    "min": 18,
    "context": "A friendly competition is about to test pride and friendship.",
    "beats": [
      "The challenge returns",
      "An awkward rule dispute",
      "The trophy's next home"
    ],
    "scenes": [
      "{first} brings a handmade trophy to a casual community game. {second} proposes a friendly rematch, and someone jokingly calls it the most important contest of the year.",
      "The rules turn out to be unclear, and one team claims an earlier score should count. The joking tone has become unexpectedly competitive.",
      "The organizers offer a final round with clarified rules, or a chance to turn the trophy into a rotating award for good sportsmanship."
    ],
    "choices": [
      [
        [
          "Keep the competition friendly",
          "Make sure new participants feel welcome",
          "care"
        ],
        [
          "Agree on the rules before playing",
          "Avoid an argument about the score",
          "truth"
        ],
        [
          "Accept the playful challenge",
          "Enjoy the rivalry without taking it too seriously",
          "bold"
        ]
      ],
      [
        [
          "Ask both teams to accept a fair reset",
          "Protect the group's enjoyment",
          "care"
        ],
        [
          "Review the agreed rules with the organizers",
          "Resolve the scoring issue transparently",
          "truth"
        ],
        [
          "Propose a decisive tie-break round",
          "Accept the pressure of a final challenge",
          "bold"
        ]
      ],
      [
        [
          "Celebrate everyone who joined",
          "Put friendship ahead of the trophy",
          "care"
        ],
        [
          "Agree on clear rules for future games",
          "Leave a fair tradition behind",
          "truth"
        ],
        [
          "Compete for the trophy in the final round",
          "Enjoy the excitement of a genuine contest",
          "bold"
        ]
      ]
    ],
    "branches": [
      [
        "Your emphasis on welcoming everyone is relevant now that the mood has changed.",
        "Your earlier rule discussion is important now that the score is disputed.",
        "Your acceptance of the challenge is remembered as the competition intensifies."
      ],
      [
        "Your proposal for a reset is still being discussed.",
        "The group is weighing the rules you asked them to review.",
        "Your proposed tie-break gives the organizers another option."
      ]
    ]
  }
]);
export function episodeContinuation(theme,episode){if(episode.phase<1)return '';const prior=episode.choices?.[episode.phase-1];if(!prior||typeof prior.choice!=='string')return '';const tacticIndex=['care','truth','bold'].indexOf(prior.tactic),branch=theme.branches?.[episode.phase-1]?.[tacticIndex];const result=prior.success?'Your previous approach gained some support.':'Your previous approach met resistance.';return [branch||('Previously, you chose to '+prior.choice.charAt(0).toLowerCase()+prior.choice.slice(1)+'.'),result].join(' ');}
