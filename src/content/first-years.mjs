// Append-only, original bilingual childhood stories.
const rows=[
  [
    1,
    "A box is better than a toy",
    "Someone gave me a new toy, but the empty box was far more fascinating.",
    "有人送了我一个新玩具，可是空盒子更吸引我。",
    "Yǒurén sòng le wǒ yí ge xīn wánjù, kěshì kōng hézi gèng xīyǐn wǒ.",
    "📦",
    [
      [
        "Play with the box",
        "玩空盒子",
        "Wán kōng hézi",
        "creativity",
        "I played with the box."
      ],
      [
        "Reach for the toy",
        "伸手去拿玩具",
        "Shēnshǒu qù ná wánjù",
        "happiness",
        "I reached for the toy."
      ],
      [
        "Show everyone the box",
        "把盒子给大家看",
        "Bǎ hézi gěi dàjiā kàn",
        "social",
        "I showed everyone the box."
      ]
    ]
  ],
  [
    1,
    "My first birthday",
    "Everyone was singing to me. I was fascinated by the funny paper hats.",
    "大家都在为我唱歌。我被有趣的纸帽子吸引住了。",
    "Dàjiā dōu zài wèi wǒ chànggē. Wǒ bèi yǒuqù de zhǐ màozi xīyǐn zhù le.",
    "🎂",
    [
      [
        "Reach for a hat",
        "伸手去拿帽子",
        "Shēnshǒu qù ná màozi",
        "creativity",
        "I reached for a hat."
      ],
      [
        "Clap along",
        "跟着拍手",
        "Gēnzhe pāishǒu",
        "social",
        "I clapped along."
      ],
      [
        "Giggle",
        "咯咯笑",
        "Gēgē xiào",
        "happiness",
        "I giggled."
      ]
    ]
  ],
  [
    2,
    "The great sock escape",
    "I discovered that I could pull off my socks. Every time someone put them back on, I wanted to do it again.",
    "我发现自己可以脱掉袜子。每次有人帮我穿回去，我都想再脱一次。",
    "Wǒ fāxiàn zìjǐ kěyǐ tuōdiào wàzi. Měi cì yǒurén bāng wǒ chuān huíqù, wǒ dōu xiǎng zài tuō yí cì.",
    "🧦",
    [
      [
        "Pull them off again",
        "再脱一次袜子",
        "Zài tuō yí cì wàzi",
        "confidence",
        "I pulled them off again."
      ],
      [
        "Try putting them on myself",
        "试着自己穿袜子",
        "Shìzhe zìjǐ chuān wàzi",
        "knowledge",
        "I tried putting them on myself."
      ],
      [
        "Leave them on and laugh",
        "穿着袜子笑起来",
        "Chuānzhe wàzi xiào qǐlai",
        "happiness",
        "I left them on and laughed."
      ]
    ]
  ],
  [
    2,
    "The very important puddle",
    "On a walk with an adult, I spotted a tiny puddle. To me, it looked like the most exciting place in the world.",
    "大人陪我散步时，我看见了一个小水坑。对我来说，那是世界上最有趣的地方。",
    "Dàrén péi wǒ sànbù shí, wǒ kànjiàn le yí ge xiǎo shuǐkēng. Duì wǒ lái shuō, nà shì shìjiè shàng zuì yǒuqù de dìfang.",
    "💧",
    [
      [
        "Ask to splash in it",
        "请求在水坑里踩水",
        "Qǐngqiú zài shuǐkēng li cǎishuǐ",
        "happiness",
        "I asked to splash in the puddle."
      ],
      [
        "Look at my reflection",
        "看看自己的倒影",
        "Kànkan zìjǐ de dàoyǐng",
        "knowledge",
        "I looked at my reflection."
      ],
      [
        "Walk around it",
        "绕过去",
        "Rào guòqu",
        "confidence",
        "I walked around it."
      ]
    ]
  ],
  [
    3,
    "The invisible pet",
    "I announced that I had an invisible pet. Someone asked what it liked to eat. I had not thought that far ahead.",
    "我宣布自己有一只隐形宠物。有人问它喜欢吃什么。我还没想过这个问题。",
    "Wǒ xuānbù zìjǐ yǒu yì zhī yǐnxíng chǒngwù. Yǒurén wèn tā xǐhuan chī shénme. Wǒ hái méi xiǎngguo zhè ge wèntí.",
    "🐾",
    [
      [
        "Say it eats rainbows",
        "说它吃彩虹",
        "Shuō tā chī cǎihóng",
        "creativity",
        "I decided it ate rainbows."
      ],
      [
        "Ask for help choosing",
        "请别人帮我选",
        "Qǐng biérén bāng wǒ xuǎn",
        "social",
        "I asked for help choosing."
      ],
      [
        "Give it an imaginary snack",
        "给它一份想象中的零食",
        "Gěi tā yí fèn xiǎngxiàng zhōng de língshí",
        "happiness",
        "I gave it an imaginary snack."
      ]
    ]
  ],
  [
    3,
    "A masterpiece on paper",
    "I drew a strange picture. Someone asked what it was supposed to be.",
    "我画了一幅奇怪的画。有人问我画的是什么。",
    "Wǒ huà le yì fú qíguài de huà. Yǒurén wèn wǒ huà de shì shénme.",
    "🎨",
    [
      [
        "Call it a dancing dinosaur",
        "说这是一只跳舞的恐龙",
        "Shuō zhè shì yì zhī tiàowǔ de kǒnglóng",
        "creativity",
        "I called it a dancing dinosaur."
      ],
      [
        "Explain what I tried to draw",
        "解释自己原本想画什么",
        "Jiěshì zìjǐ yuánběn xiǎng huà shénme",
        "knowledge",
        "I explained what I had tried to draw."
      ],
      [
        "Ask them to draw with me",
        "请对方和我一起画",
        "Qǐng duìfāng hé wǒ yìqǐ huà",
        "social",
        "I asked them to draw with me."
      ]
    ]
  ],
  [
    4,
    "The blanket kingdom",
    "I made a blanket fort and declared it a kingdom. Someone wanted to come inside.",
    "我用毯子搭了一座堡垒，宣布它是一个王国。有人想进来。",
    "Wǒ yòng tǎnzi dā le yí zuò bǎolěi, xuānbù tā shì yí ge wángguó. Yǒurén xiǎng jìnlai.",
    "🏰",
    [
      [
        "Welcome my royal guest",
        "欢迎我的贵宾",
        "Huānyíng wǒ de guìbīn",
        "kindness",
        "I welcomed my royal guest."
      ],
      [
        "Invent a silly password",
        "想一个搞笑的口令",
        "Xiǎng yí ge gǎoxiào de kǒulìng",
        "creativity",
        "I invented a silly password."
      ],
      [
        "Make another fort together",
        "一起搭另一座堡垒",
        "Yìqǐ dā lìng yí zuò bǎolěi",
        "social",
        "We made another fort together."
      ]
    ]
  ],
  [
    4,
    "The puzzle champion",
    "I finished a small puzzle, only to discover that one piece was upside down. I was still proud of it.",
    "我拼完了一个小拼图，却发现有一块放反了。我仍然很自豪。",
    "Wǒ pīn wán le yí ge xiǎo pīntú, què fāxiàn yǒu yí kuài fàng fǎn le. Wǒ réngrán hěn zìháo.",
    "🧩",
    [
      [
        "Fix the last piece",
        "把最后一块拼好",
        "Bǎ zuìhòu yí kuài pīn hǎo",
        "knowledge",
        "I fixed the last piece."
      ],
      [
        "Celebrate my first attempt",
        "庆祝自己的第一次尝试",
        "Qìngzhù zìjǐ de dì yí cì chángshì",
        "confidence",
        "I celebrated my first attempt."
      ],
      [
        "Try a different puzzle",
        "试试另一个拼图",
        "Shìshi lìng yí ge pīntú",
        "creativity",
        "I tried another puzzle."
      ]
    ]
  ],
  [
    5,
    "The school bag inspection",
    "I was getting ready for school. I had room in my bag for one extra thing.",
    "我正在为上学做准备。书包里还有地方可以放一样东西。",
    "Wǒ zhèngzài wèi shàngxué zuò zhǔnbèi. Shūbāo li hái yǒu dìfang kěyǐ fàng yí yàng dōngxi.",
    "🎒",
    [
      [
        "Pack a favorite drawing",
        "带上一幅最喜欢的画",
        "Dài shàng yì fú zuì xǐhuan de huà",
        "creativity",
        "I packed a favorite drawing."
      ],
      [
        "Pack a little notebook",
        "带上一本小笔记本",
        "Dài shàng yì běn xiǎo bǐjìběn",
        "knowledge",
        "I packed a little notebook."
      ],
      [
        "Leave room for school supplies",
        "给学习用品留点空间",
        "Gěi xuéxí yòngpǐn liú diǎn kōngjiān",
        "confidence",
        "I left room for school supplies."
      ]
    ]
  ],
  [
    5,
    "The longest goodbye",
    "At a supervised children's activity, I was waving goodbye to the person who brought me. I noticed another child looking nervous.",
    "在有人照看的儿童活动中，我正向送我来的人挥手告别。我注意到另一个孩子很紧张。",
    "Zài yǒurén zhàokàn de értóng huódòng zhōng, wǒ zhèng xiàng sòng wǒ lái de rén huīshǒu gàobié. Wǒ zhùyì dào lìng yí ge háizi hěn jǐnzhāng.",
    "👋",
    [
      [
        "Smile and say hello",
        "微笑着打招呼",
        "Wēixiàozhe dǎ zhāohu",
        "social",
        "I smiled and said hello."
      ],
      [
        "Offer to play together",
        "提议一起玩",
        "Tíyì yìqǐ wán",
        "kindness",
        "I offered to play together."
      ],
      [
        "Ask the adult for help",
        "向大人寻求帮助",
        "Xiàng dàrén xúnqiú bāngzhù",
        "confidence",
        "I asked the adult for help."
      ]
    ]
  ]
];
export function openingBundle(start){
const cards=[],lessons=[],phrase=(english,hanzi,pinyin)=>({english,hanzi,pinyin});
rows.forEach(([age,title,prompt,hanzi,pinyin,icon,choices],i)=>{
const id=start+i;cards.push({id,title,prompt,min:age,max:age,category:'childhood',origin:'early-life',opening:true,icon,autobiography:true,choices:choices.map(([text,h,p,stat,narrative])=>({text,effects:{[stat]:3},narrative}))});
lessons.push({id,title,words:[],story:phrase(prompt,hanzi,pinyin),choices:choices.map(([english,hanzi,pinyin])=>phrase(english,hanzi,pinyin))});
});return {cards,lessons};
}
export function openingPool(s,pool){
if(s.replay?.origin!=='random'||s.age<1||s.age>5)return pool.filter(e=>!e.opening);
const candidates=pool.filter(e=>e.opening&&e.min===s.age);
return candidates.length?candidates:pool.filter(e=>!e.opening);
}
