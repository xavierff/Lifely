// Append-only school stories with matched translations and distinct consequences.
const rows=[
  [
    6,
    8,
    "The wrong classroom",
    "On my first days at school, I followed a group into the wrong classroom. The teacher asked me to introduce myself before I realized my mistake.",
    "刚上学的那几天，我跟着一群同学走错了教室。老师请我自我介绍，我才发现走错了。",
    "Gāng shàngxué de nà jǐ tiān, wǒ gēnzhe yì qún tóngxué zǒu cuò le jiàoshì. Lǎoshī qǐng wǒ zìwǒ jièshào, wǒ cái fāxiàn zǒu cuò le.",
    "🎒",
    [
      [
        "Make everyone laugh, then explain",
        "逗大家笑，然后解释",
        "Dòu dàjiā xiào, ránhòu jiěshì",
        {
          "confidence": 4,
          "social": 3,
          "stress": 2
        },
        "I made a joke before explaining my mistake."
      ],
      [
        "Ask the teacher for directions",
        "向老师问路",
        "Xiàng lǎoshī wèn lù",
        {
          "knowledge": 3,
          "stress": -2
        },
        "I asked the teacher where to go."
      ],
      [
        "Slip out quietly",
        "悄悄地溜出去",
        "Qiāoqiāo de liū chūqu",
        {
          "confidence": -2,
          "stress": 2
        },
        "I slipped out, hoping nobody noticed."
      ]
    ]
  ],
  [
    6,
    8,
    "The lunchbox exchange",
    "At lunch, a classmate noticed my snack and offered to swap something they had brought. We both looked at our lunchboxes like serious businesspeople.",
    "午饭时，一位同学看中了我的零食，提出用自己带的东西交换。我们俩像认真的商人一样盯着饭盒。",
    "Wǔfàn shí, yí wèi tóngxué kànzhòng le wǒ de língshí, tíchū yòng zìjǐ dài de dōngxi jiāohuàn. Wǒmen liǎ xiàng rènzhēn de shāngrén yíyàng dīngzhe fànhé.",
    "🍱",
    [
      [
        "Ask an adult if sharing is allowed",
        "问大人能不能分享食物",
        "Wèn dàrén néng bu néng fēnxiǎng shíwù",
        {
          "kindness": 4,
          "knowledge": 2
        },
        "I checked whether sharing was allowed."
      ],
      [
        "Suggest trading stickers instead",
        "建议交换贴纸",
        "Jiànyì jiāohuàn tiēzhǐ",
        {
          "creativity": 4,
          "social": 3
        },
        "I proposed a sticker trade instead."
      ],
      [
        "Keep my lunch and chat",
        "留下自己的午饭，和对方聊天",
        "Liúxià zìjǐ de wǔfàn, hé duìfāng liáotiān",
        {
          "happiness": 2,
          "social": 2
        },
        "I kept my lunch and enjoyed the conversation."
      ]
    ]
  ],
  [
    9,
    11,
    "The unfair team captain",
    "During a playground game, a team captain kept choosing the same friends first. A classmate who was always picked last asked me to do something.",
    "操场游戏时，队长总是先选同样的几个朋友。一个总是最后被选中的同学请我做点什么。",
    "Cāochǎng yóuxì shí, duìzhǎng zǒngshì xiān xuǎn tóngyàng de jǐ ge péngyou. Yí ge zǒngshì zuìhòu bèi xuǎnzhòng de tóngxué qǐng wǒ zuò diǎn shénme.",
    "🏅",
    [
      [
        "Suggest rotating the captains",
        "建议轮流当队长",
        "Jiànyì lúnliú dāng duìzhǎng",
        {
          "kindness": 5,
          "confidence": 3,
          "stress": 2
        },
        "I suggested rotating captains so everyone had a chance."
      ],
      [
        "Invite the classmate to my team",
        "邀请那位同学加入我的队伍",
        "Yāoqǐng nà wèi tóngxué jiārù wǒ de duìwu",
        {
          "kindness": 4,
          "social": 3
        },
        "I invited the classmate to my team."
      ],
      [
        "Stay silent to avoid an argument",
        "保持沉默，避免争吵",
        "Bǎochí chénmò, bìmiǎn zhēngchǎo",
        {
          "stress": -2,
          "kindness": -3
        },
        "I stayed silent rather than challenge the captain."
      ]
    ]
  ],
  [
    9,
    11,
    "The spelling contest disaster",
    "At a school spelling contest, I confidently answered a completely different word from the one the judge had asked for. A few people started laughing.",
    "在学校拼写比赛中，我自信地拼出了一个与评委所问完全不同的单词。几个人笑了起来。",
    "Zài xuéxiào pīnxiě bǐsài zhōng, wǒ zìxìn de pīnchū le yí ge yǔ píngwěi suǒ wèn wánquán bùtóng de dāncí. Jǐ ge rén xiào le qǐlai.",
    "🔤",
    [
      [
        "Laugh at my own mistake",
        "笑笑自己的错误",
        "Xiào xiao zìjǐ de cuòwù",
        {
          "confidence": 4,
          "happiness": 2
        },
        "I laughed at my own mistake."
      ],
      [
        "Ask if I can try again",
        "问能不能再试一次",
        "Wèn néng bu néng zài shì yí cì",
        {
          "confidence": 3,
          "knowledge": 3,
          "stress": 2
        },
        "I asked for another attempt."
      ],
      [
        "Leave the stage quietly",
        "安静地离开舞台",
        "Ānjìng de líkāi wǔtái",
        {
          "confidence": -2,
          "stress": -2
        },
        "I left the stage quietly."
      ]
    ]
  ],
  [
    12,
    14,
    "The mysterious crush note",
    "A classmate handed me a folded note saying someone had a crush on me. They refused to tell me who wrote it, and the whole situation felt suspicious.",
    "一位同学递给我一张折起来的纸条，说有人喜欢我。对方不肯告诉我是谁写的，整件事让我觉得有点可疑。",
    "Yí wèi tóngxué dì gěi wǒ yì zhāng zhé qǐlai de zhǐtiáo, shuō yǒurén xǐhuan wǒ. Duìfāng bù kěn gàosu wǒ shì shéi xiě de, zhěng jiàn shì ràng wǒ juéde yǒudiǎn kěyí.",
    "💌",
    [
      [
        "Keep it private and wait",
        "保守秘密，耐心等待",
        "Bǎoshǒu mìmì, nàixīn děngdài",
        {
          "kindness": 4,
          "stress": -2
        },
        "I kept the note private."
      ],
      [
        "Ask the classmate if it is a joke",
        "问同学是不是在开玩笑",
        "Wèn tóngxué shì bu shì zài kāi wánxiào",
        {
          "confidence": 3,
          "stress": 2
        },
        "I asked whether someone was playing a joke."
      ],
      [
        "Show everyone the note",
        "把纸条给大家看",
        "Bǎ zhǐtiáo gěi dàjiā kàn",
        {
          "social": 3,
          "kindness": -5,
          "reputation": -3
        },
        "I showed the note to everyone without knowing who wrote it."
      ]
    ]
  ],
  [
    12,
    14,
    "The popularity contest",
    "A group of students started ranking classmates by popularity. They invited me to vote. Some names on the list belonged to students who were already being left out.",
    "一群学生开始按受欢迎程度给同学排名，并邀请我投票。名单上有些学生本来就受到冷落。",
    "Yì qún xuésheng kāishǐ àn shòu huānyíng chéngdù gěi tóngxué páimíng, bìng yāoqǐng wǒ tóupiào. Míngdān shàng yǒuxiē xuésheng běnlái jiù shòudào lěngluò.",
    "👑",
    [
      [
        "Suggest celebrating different talents",
        "建议表扬不同的才能",
        "Jiànyì biǎoyáng bùtóng de cáinéng",
        {
          "kindness": 5,
          "confidence": 4
        },
        "I suggested celebrating everyone's different talents."
      ],
      [
        "Refuse to vote",
        "拒绝投票",
        "Jùjué tóupiào",
        {
          "confidence": 3,
          "stress": -1
        },
        "I refused to vote."
      ],
      [
        "Join in to fit with the group",
        "为了合群而参加",
        "Wèile héqún ér cānjiā",
        {
          "social": 3,
          "kindness": -5,
          "reputation": -2
        },
        "I joined in because I wanted to fit in."
      ]
    ]
  ],
  [
    15,
    17,
    "The rival I accidentally helped",
    "Before a school competition, someone who usually competed against me dropped their preparation notes. I had a chance to help before they noticed.",
    "学校比赛前，一个平时总和我竞争的同学掉了准备资料。在对方发现前，我有机会帮忙。",
    "Xuéxiào bǐsài qián, yí ge píngshí zǒng hé wǒ jìngzhēng de tóngxué diào le zhǔnbèi zīliào. Zài duìfāng fāxiàn qián, wǒ yǒu jīhuì bāngmáng.",
    "🏆",
    [
      [
        "Return the notes immediately",
        "立刻归还资料",
        "Lìkè guīhuán zīliào",
        {
          "kindness": 5,
          "reputation": 3
        },
        "I returned the notes immediately."
      ],
      [
        "Hand them to the organizer",
        "把资料交给组织者",
        "Bǎ zīliào jiāo gěi zǔzhīzhě",
        {
          "knowledge": 2,
          "kindness": 3
        },
        "I handed the notes to the organizer."
      ],
      [
        "Pretend I did not see them",
        "假装没有看见",
        "Jiǎzhuāng méiyǒu kànjiàn",
        {
          "kindness": -4,
          "stress": 3
        },
        "I pretended not to see the dropped notes."
      ]
    ]
  ],
  [
    15,
    17,
    "One last school photo",
    "My classmates wanted to take a photo to remember our school years. Someone suggested leaving out a student who had argued with the group.",
    "同学们想拍张照片纪念校园时光。有人提议不让一个曾经和大家争吵的同学参加。",
    "Tóngxuémen xiǎng pāi zhāng zhàopiàn jìniàn xiàoyuán shíguāng. Yǒurén tíyì bú ràng yí ge céngjīng hé dàjiā zhēngchǎo de tóngxué cānjiā.",
    "📸",
    [
      [
        "Insist everyone is welcome",
        "坚持欢迎每个人参加",
        "Jiānchí huānyíng měi ge rén cānjiā",
        {
          "kindness": 5,
          "confidence": 4,
          "stress": 2
        },
        "I insisted that everyone was welcome."
      ],
      [
        "Suggest taking a few different photos",
        "建议拍几张不同的照片",
        "Jiànyì pāi jǐ zhāng bùtóng de zhàopiàn",
        {
          "social": 4,
          "creativity": 3
        },
        "I suggested taking several photos so no one had to be excluded."
      ],
      [
        "Skip the group photo",
        "不参加合照",
        "Bù cānjiā hézhào",
        {
          "stress": -2,
          "happiness": -2
        },
        "I decided to skip the group photo."
      ]
    ]
  ]
];
export function schoolBundle(start){
 const cards=[],lessons=[],phrase=(english,hanzi,pinyin)=>({english,hanzi,pinyin});
 rows.forEach(([min,max,title,prompt,hanzi,pinyin,icon,choices],i)=>{const id=start+i;
 cards.push({id,title,prompt,min,max,category:min>=12?'relationship':'childhood',origin:'school-life',schoolLife:true,icon,autobiography:true,choices:choices.map(([text,h,p,effects,narrative])=>({text,effects,narrative}))});
 lessons.push({id,title,words:[],story:phrase(prompt,hanzi,pinyin),choices:choices.map(([english,hanzi,pinyin])=>phrase(english,hanzi,pinyin))});
 });return {cards,lessons};
}
export function schoolPool(s,pool){
 const ordinary=pool.filter(e=>!e.schoolLife);
 if(s.replay?.origin!=='random')return ordinary;
 const school=pool.filter(e=>e.schoolLife&&s.age>=e.min&&s.age<=e.max&&!(s.scenario?.seen?.[e.id]>0));
 // Reserve a school episode at the opening of each school stage when no due story has priority.
 if([6,9,12,15].includes(s.age)&&school.length)return school;
 return [...ordinary,...school];
}
