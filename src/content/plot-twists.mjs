// Authored fictional mysteries. The underlying fact is selected from the stable episode ID, not from a player's choice or the simulation RNG.
export const mysteryThemes=Object.freeze([
  {
    "id": "anonymous-gift",
    "title": "The gift with no sender",
    "min": 14,
    "context": "An unexplained delivery leaves two people with different theories.",
    "rarity": "mystery",
    "beats": [
      "The unexpected clue",
      "The search for answers",
      "The truth comes out"
    ],
    "scenes": [
      "{first} brings a small wrapped gift with your name on it but no sender. {second} thinks it may have been delivered to the wrong person.",
      "The wrapping contains an old event ticket and a short handwritten message. The two people disagree about whether to ask around or wait for an explanation.",
      ""
    ],
    "choices": [
      [
        [
          "Ask both people what they remember",
          "Look for context without accusing anyone",
          "care"
        ],
        [
          "Check the note and delivery details",
          "Find verifiable clues",
          "truth"
        ],
        [
          "Suggest asking the event organizer",
          "Take the initiative",
          "bold"
        ]
      ],
      [
        [
          "Keep the gift safe while you investigate",
          "Avoid opening anything else without permission",
          "care"
        ],
        [
          "Compare the ticket with the event records",
          "Check the available evidence",
          "truth"
        ],
        [
          "Ask the organizer for a private explanation",
          "Find the answer directly",
          "bold"
        ]
      ],
      []
    ],
    "variants": [
      {
        "headline": "An unexpected thank-you",
        "scene": "The organizer explains that the gift was arranged by volunteers to thank you for a small kindness. They wanted the message to reach you without making the gesture public.",
        "choices": [
          [
            "Thank the volunteers privately",
            "Respect their wish for discretion",
            "care"
          ],
          [
            "Ask how the kindness helped",
            "Understand what mattered to them",
            "truth"
          ],
          [
            "Offer to help with their next project",
            "Turn the surprise into a new opportunity",
            "bold"
          ]
        ],
        "memory": "The anonymous gift turned out to be a quiet expression of gratitude.",
        "echo": "Years later, the small gift reminds you that ordinary kindness can be remembered."
      },
      {
        "headline": "A mistaken delivery",
        "scene": "The organizer confirms that two people with the same name were on the list. The intended recipient has been wondering where the gift went.",
        "choices": [
          [
            "Help return the gift discreetly",
            "Keep the mistake from becoming embarrassing",
            "care"
          ],
          [
            "Confirm the intended recipient with the organizer",
            "Make sure it reaches the right person",
            "truth"
          ],
          [
            "Offer to help improve the delivery list",
            "Turn the mix-up into something useful",
            "bold"
          ]
        ],
        "memory": "The mysterious gift was a case of mistaken identity.",
        "echo": "A later mix-up brings back the memory of the gift meant for someone else."
      }
    ]
  },
  {
    "id": "missing-recording",
    "title": "The recording that nearly ruined everything",
    "min": 16,
    "context": "An incomplete recording makes a harmless situation look very different.",
    "rarity": "mystery",
    "beats": [
      "The unexpected clue",
      "The search for answers",
      "The truth comes out"
    ],
    "scenes": [
      "{first} plays a short clip from a rehearsal that appears to show {second} criticizing your contribution. Neither person has the full recording.",
      "The rehearsal organizer finds the original recording device. The group must decide how to review the material without spreading the short clip.",
      ""
    ],
    "choices": [
      [
        [
          "Ask {second} to explain privately",
          "Give them room to respond",
          "care"
        ],
        [
          "Ask for the full recording",
          "Avoid drawing conclusions from an excerpt",
          "truth"
        ],
        [
          "Request a meeting with the organizer",
          "Resolve the situation before it spreads",
          "bold"
        ]
      ],
      [
        [
          "Keep the conversation between those involved",
          "Limit unnecessary embarrassment",
          "care"
        ],
        [
          "Review the original material in context",
          "Separate the words from the assumptions",
          "truth"
        ],
        [
          "Invite both people to hear the full explanation",
          "Face the uncomfortable moment together",
          "bold"
        ]
      ],
      []
    ],
    "variants": [
      {
        "headline": "The missing context",
        "scene": "The original recording shows that {second} was quoting a fictional character from the rehearsal script. The short clip cut off the explanation.",
        "choices": [
          [
            "Accept the explanation and move on",
            "Repair trust without creating a spectacle",
            "care"
          ],
          [
            "Ask for a clear correction of the misunderstanding",
            "Prevent the excerpt from being misread again",
            "truth"
          ],
          [
            "Suggest a funny reenactment with consent",
            "Turn the confusion into a shared joke",
            "bold"
          ]
        ],
        "memory": "The apparently hurtful recording turned out to be a line from a script.",
        "echo": "The recording mix-up later reminds you how easily context can disappear."
      },
      {
        "headline": "A difficult apology",
        "scene": "The full recording confirms that {second} made a careless remark, but also shows them immediately regretting it and asking to apologize privately.",
        "choices": [
          [
            "Hear the apology without promising forgiveness",
            "Give repair a chance while respecting your feelings",
            "care"
          ],
          [
            "Discuss what was said and set a boundary",
            "Clarify what needs to change",
            "truth"
          ],
          [
            "Request a direct conversation about future collaboration",
            "Make a deliberate decision about trust",
            "bold"
          ]
        ],
        "memory": "The recording revealed a real mistake followed by regret.",
        "echo": "The old recording reminds you that trust can require more than a quick apology."
      }
    ]
  },
  {
    "id": "mystery-recommendation",
    "title": "The recommendation you never requested",
    "min": 20,
    "context": "An unexpected invitation raises questions about who put your name forward.",
    "rarity": "mystery",
    "beats": [
      "The unexpected clue",
      "The search for answers",
      "The truth comes out"
    ],
    "scenes": [
      "{first} tells you that a local project has invited you to apply for a role. {second} is surprised because you never submitted an application.",
      "The project coordinator explains that nominations were accepted from community members. A record of the nomination is available with the nominator's permission.",
      ""
    ],
    "choices": [
      [
        [
          "Ask whether either person knows the project",
          "Listen before making assumptions",
          "care"
        ],
        [
          "Check the invitation and nomination process",
          "Confirm it is genuine",
          "truth"
        ],
        [
          "Arrange a conversation with the coordinator",
          "Explore the opportunity directly",
          "bold"
        ]
      ],
      [
        [
          "Respect the nominator's privacy",
          "Avoid demanding an identity",
          "care"
        ],
        [
          "Ask what criteria were used",
          "Understand why your name was selected",
          "truth"
        ],
        [
          "Ask about the role before deciding",
          "Consider the opportunity on its merits",
          "bold"
        ]
      ],
      []
    ],
    "variants": [
      {
        "headline": "The quiet supporter",
        "scene": "With permission, the coordinator explains that a previous collaborator nominated you after remembering how you handled a difficult task.",
        "choices": [
          [
            "Send a private note of appreciation",
            "Acknowledge the unexpected support",
            "care"
          ],
          [
            "Ask about the skills the role requires",
            "Make an informed decision",
            "truth"
          ],
          [
            "Accept an exploratory meeting",
            "Take a measured chance on the opportunity",
            "bold"
          ]
        ],
        "memory": "An unexpected nomination revealed that someone had noticed your effort.",
        "echo": "The nomination returns to mind when you consider encouraging someone else."
      },
      {
        "headline": "The shared-name confusion",
        "scene": "The coordinator discovers that another nominee has a similar name. Your invitation was accidental, but the project welcomes anyone who meets the published criteria.",
        "choices": [
          [
            "Thank the coordinator and leave it there",
            "Avoid turning the error into a dispute",
            "care"
          ],
          [
            "Ask to see the open application requirements",
            "Consider the opportunity fairly",
            "truth"
          ],
          [
            "Prepare a genuine application if interested",
            "Pursue the opportunity on your own merit",
            "bold"
          ]
        ],
        "memory": "The invitation was a mix-up, but it revealed an opportunity you could explore legitimately.",
        "echo": "A later opportunity reminds you that an accidental invitation need not define your worth."
      }
    ]
  },
  {
    "id": "forgotten-portrait",
    "title": "The portrait nobody recognized",
    "min": 40,
    "context": "An old photograph sparks an unexpected family-history puzzle.",
    "rarity": "mystery",
    "beats": [
      "The unexpected clue",
      "The search for answers",
      "The truth comes out"
    ],
    "scenes": [
      "At a local history exhibition, {first} points to a photograph that looks remarkably like someone in your family. {second} recognizes the building in the background but not the person.",
      "The archive has a caption and a dated register. The group is invited to check what is known before sharing any claims about the photograph.",
      ""
    ],
    "choices": [
      [
        [
          "Ask both people what they actually remember",
          "Treat family memories with care",
          "care"
        ],
        [
          "Check the caption and register",
          "Look for reliable records",
          "truth"
        ],
        [
          "Ask the archivist to help investigate",
          "Explore the discovery with expert guidance",
          "bold"
        ]
      ],
      [
        [
          "Keep uncertain memories private",
          "Avoid spreading unverified family claims",
          "care"
        ],
        [
          "Compare the dates and recorded names",
          "Establish which details match",
          "truth"
        ],
        [
          "Ask to review the archive together",
          "Make the investigation a shared experience",
          "bold"
        ]
      ],
      []
    ],
    "variants": [
      {
        "headline": "A familiar place, a different person",
        "scene": "The register identifies someone unrelated who happened to have a remarkable resemblance to your relative. The building was once a popular community meeting place.",
        "choices": [
          [
            "Enjoy the coincidence without making claims",
            "Respect the photographed person's identity",
            "care"
          ],
          [
            "Record the verified history of the building",
            "Keep the evidence accurate",
            "truth"
          ],
          [
            "Suggest a display about remarkable coincidences",
            "Share the discovery with permission",
            "bold"
          ]
        ],
        "memory": "The portrait was a striking coincidence, not a lost family connection.",
        "echo": "A later photograph brings back the surprising resemblance at the exhibition."
      },
      {
        "headline": "A small piece of family history",
        "scene": "The register confirms a family connection, and the archive contains a public record of a community activity involving that relative. It adds a small, verified detail to your family's history.",
        "choices": [
          [
            "Share the discovery with willing relatives",
            "Keep the memory personal",
            "care"
          ],
          [
            "Record the verified details for your family",
            "Preserve what is known without speculation",
            "truth"
          ],
          [
            "Offer a contribution to the archive with permission",
            "Help preserve the community's history",
            "bold"
          ]
        ],
        "memory": "The portrait revealed a small, documented piece of family history.",
        "echo": "Years later, the portrait reminds you that ordinary lives can leave traces worth preserving."
      }
    ]
  }
]);
const byId=new Map(mysteryThemes.map(t=>[t.id,t]));
export function mysteryVariant(theme,episode){if(!byId.has(theme?.id)||!theme.variants?.length)return null;let h=2166136261;for(const c of String(episode.id)){h=Math.imul(h^c.charCodeAt(0),16777619);}return theme.variants[(h>>>0)%theme.variants.length];}
export function mysteryScene(theme,episode){const v=episode.phase===2?mysteryVariant(theme,episode):null;return v?{headline:v.headline,prompt:v.scene,choices:v.choices}:{headline:theme.beats[episode.phase],prompt:theme.scenes[episode.phase],choices:theme.choices[episode.phase]};}
export function mysteryMemory(episode){const t=byId.get(episode.theme),v=mysteryVariant(t,episode);if(!v||episode.phase!==3||episode.choices?.length!==3)return null;const success=episode.choices[2].success;return {memory:v.memory+(success?' Your final response helped the group move forward.':' Your final response left the conversation unresolved.'),echo:v.echo};}
