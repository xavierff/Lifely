// Original non-financial life paths tied to completed actions and memories.
export const fulfillmentAmbitions=[
  {
    "id": "school-friend",
    "name": "Make school years memorable",
    "category": "relationships",
    "minAge": 8,
    "maxAge": 17,
    "stat": "social",
    "story": "School is more than awards. Make memories with people you care about.",
    "conclusion": "Your school years became a collection of moments worth remembering.",
    "steps": [
      [
        "delta",
        "outingTotal",
        2,
        "Complete two playable outings"
      ],
      [
        "actions",
        "visit",
        2,
        "Spend time with people twice"
      ],
      [
        "stat",
        "social",
        60,
        "Reach 60 social confidence"
      ]
    ],
    "icon": "✧",
    "fulfillment": true
  },
  {
    "id": "comedy-life",
    "name": "Find the funny side of life",
    "category": "hobbies",
    "minAge": 8,
    "maxAge": 96,
    "stat": "happiness",
    "story": "Collect ridiculous stories and find joy in ordinary mistakes.",
    "conclusion": "You found humor in everyday life.",
    "steps": [
      [
        "delta",
        "comicExperiences",
        2,
        "Finish two different new comic outings"
      ],
      [
        "actions",
        "create",
        2,
        "Practice creative play twice"
      ],
      [
        "stat",
        "happiness",
        70,
        "Reach 70 happiness"
      ]
    ],
    "icon": "✧",
    "fulfillment": true
  },
  {
    "id": "quiet-life",
    "name": "Choose a quieter life",
    "category": "wellbeing",
    "minAge": 18,
    "maxAge": 96,
    "stat": "happiness",
    "story": "Make room for quiet mornings and people you care about.",
    "conclusion": "You created a life with room to breathe.",
    "steps": [
      [
        "actions",
        "rest",
        4,
        "Make time to recharge four times"
      ],
      [
        "actions",
        "visit",
        2,
        "Spend time with people twice"
      ],
      [
        "lowStat",
        "stress",
        30,
        "Keep stress at 30 or below"
      ]
    ],
    "icon": "✧",
    "fulfillment": true
  },
  {
    "id": "weekend-explorer",
    "name": "Explore close to home",
    "category": "travel",
    "minAge": 18,
    "maxAge": 96,
    "stat": "confidence",
    "story": "Discover the extraordinary in familiar neighborhoods.",
    "conclusion": "Your surroundings became a source of discovery.",
    "steps": [
      [
        "delta",
        "outingDistinct",
        3,
        "Complete three new kinds of outings"
      ],
      [
        "actions",
        "learn",
        2,
        "Learn something new twice"
      ],
      [
        "stat",
        "happiness",
        65,
        "Reach 65 happiness"
      ]
    ],
    "icon": "✧",
    "fulfillment": true
  },
  {
    "id": "craft-for-joy",
    "name": "Make things for the joy of it",
    "category": "creativity",
    "minAge": 12,
    "maxAge": 96,
    "stat": "creativity",
    "story": "Develop a creative practice without needing an audience.",
    "conclusion": "You learned to enjoy making things for their own sake.",
    "steps": [
      [
        "actions",
        "create",
        4,
        "Practice creative hobbies four times"
      ],
      [
        "actions",
        "learn",
        2,
        "Read and learn twice"
      ],
      [
        "stat",
        "creativity",
        75,
        "Reach 75 creativity"
      ]
    ],
    "icon": "✧",
    "fulfillment": true
  },
  {
    "id": "reinvent-yourself",
    "name": "Begin a second chapter",
    "category": "learning",
    "minAge": 35,
    "maxAge": 96,
    "stat": "confidence",
    "story": "Explore a new direction without needing to follow your first career forever.",
    "conclusion": "You proved growth has no age limit.",
    "steps": [
      [
        "actions",
        "learn",
        3,
        "Read and learn three times"
      ],
      [
        "actions",
        "create",
        2,
        "Explore creative work twice"
      ],
      [
        "delta",
        "outingDistinct",
        1,
        "Try a new kind of outing"
      ]
    ],
    "icon": "✧",
    "fulfillment": true
  },
  {
    "id": "older-adventures",
    "name": "Keep discovering after sixty",
    "category": "hobbies",
    "minAge": 60,
    "maxAge": 96,
    "stat": "happiness",
    "story": "Later life can be full of adventure, company and curiosity.",
    "conclusion": "Your later years held new experiences.",
    "steps": [
      [
        "delta",
        "outingTotal",
        3,
        "Complete three outings"
      ],
      [
        "actions",
        "learn",
        2,
        "Learn something new twice"
      ],
      [
        "stat",
        "happiness",
        70,
        "Reach 70 happiness"
      ]
    ],
    "icon": "✧",
    "fulfillment": true
  },
  {
    "id": "small-kindness",
    "name": "Make ordinary kindness a habit",
    "category": "relationships",
    "minAge": 12,
    "maxAge": 96,
    "stat": "kindness",
    "story": "Small acts of care can matter without public recognition.",
    "conclusion": "You practiced kindness as a way of living.",
    "steps": [
      [
        "actions",
        "volunteer",
        3,
        "Volunteer three times"
      ],
      [
        "actions",
        "visit",
        3,
        "Visit people three times"
      ],
      [
        "stat",
        "kindness",
        80,
        "Reach 80 kindness"
      ]
    ],
    "icon": "✧",
    "fulfillment": true
  }
];
export function fulfillmentAchievements(s){const done=new Set((s.ambitions?.completed||[]).map(a=>a.id));return [['A Life of Laughter',done.has('comedy-life')],['A Different Kind of Success',done.has('quiet-life')],['Never Too Late',done.has('older-adventures')],['A Life of Small Kindnesses',done.has('small-kindness')]];}
