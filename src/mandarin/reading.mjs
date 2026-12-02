// Authored fictional life situations; never modify the simulation.
export const readingExercises=Object.freeze([
  {
    "id": "commute",
    "hanzi": "上班路上，我发现地铁停运了。为了不迟到，我改坐公交车，虽然多花了二十分钟，还是准时到了公司。",
    "pinyin": "Shàngbān lùshang, wǒ fāxiàn dìtiě tíngyùn le. Wèile bù chídào, wǒ gǎi zuò gōngjiāochē, suīrán duō huā le èrshí fēnzhōng, háishi zhǔnshí dào le gōngsī.",
    "english": "On my way to work I found the metro was suspended. To avoid being late, I switched to a bus. Although it took twenty extra minutes, I still arrived on time.",
    "question": "我为什么改坐公交车？",
    "options": [
      "为了不迟到",
      "为了省钱",
      "为了见朋友"
    ],
    "answer": 0,
    "explanation": "为了不迟到 explicitly states the purpose."
  },
  {
    "id": "budget",
    "hanzi": "这个月房租涨了，所以我决定少在外面吃饭。虽然收入没有增加，但我希望月底还能存下一点钱。",
    "pinyin": "Zhège yuè fángzū zhǎng le, suǒyǐ wǒ juédìng shǎo zài wàimiàn chīfàn. Suīrán shōurù méiyǒu zēngjiā, dàn wǒ xīwàng yuèdǐ hái néng cún xià yìdiǎn qián.",
    "english": "Rent went up this month, so I decided to eat out less. Although my income has not increased, I hope to save some money by the end of the month.",
    "question": "我的收入有什么变化？",
    "options": [
      "减少了",
      "增加了",
      "没有增加"
    ],
    "answer": 2,
    "explanation": "收入没有增加 means income has not increased."
  },
  {
    "id": "family",
    "hanzi": "妹妹本来打算周末来看我，可是她突然生病了。我告诉她先好好休息，下个星期我们再见面。",
    "pinyin": "Mèimei běnlái dǎsuàn zhōumò lái kàn wǒ, kěshì tā tūrán shēngbìng le. Wǒ gàosu tā xiān hǎohāo xiūxi, xià ge xīngqī wǒmen zài jiànmiàn.",
    "english": "My younger sister originally planned to visit this weekend, but suddenly became ill. I told her to rest first and meet next week.",
    "question": "我们打算什么时候再见面？",
    "options": [
      "今天",
      "下个星期",
      "这个周末"
    ],
    "answer": 1,
    "explanation": "下个星期 means next week."
  },
  {
    "id": "interview",
    "hanzi": "面试的时候，经理问我为什么想换工作。我解释说，除了希望学习新技能以外，我还想承担更多责任。",
    "pinyin": "Miànshì de shíhou, jīnglǐ wèn wǒ wèishénme xiǎng huàn gōngzuò. Wǒ jiěshì shuō, chúle xīwàng xuéxí xīn jìnéng yǐwài, wǒ hái xiǎng chéngdān gèng duō zérèn.",
    "english": "During the interview the manager asked why I wanted to change jobs. I explained that besides learning new skills, I wanted to take on more responsibility.",
    "question": "除了学习新技能，我还想做什么？",
    "options": [
      "减少工作时间",
      "承担更多责任",
      "搬到国外"
    ],
    "answer": 1,
    "explanation": "除了…以外，还… adds the second motivation."
  },
  {
    "id": "health",
    "hanzi": "医生建议我每天散步，并提醒我不要熬夜。我决定先从每天走二十分钟开始，等身体适应了再增加运动量。",
    "pinyin": "Yīshēng jiànyì wǒ měitiān sànbù, bìng tíxǐng wǒ bú yào áoyè. Wǒ juédìng xiān cóng měitiān zǒu èrshí fēnzhōng kāishǐ, děng shēntǐ shìyìng le zài zēngjiā yùndòngliàng.",
    "english": "The doctor advised daily walks and reminded me not to stay up late. I decided to start with twenty minutes a day and increase exercise after adjusting.",
    "question": "我一开始每天打算走多久？",
    "options": [
      "二十分钟",
      "一个小时",
      "十分钟"
    ],
    "answer": 0,
    "explanation": "先从…开始 identifies the starting routine."
  },
  {
    "id": "school",
    "hanzi": "老师说报告下周五之前交就可以。我本来想星期四才开始写，但为了有时间修改，我决定今天就动笔。",
    "pinyin": "Lǎoshī shuō bàogào xià zhōu wǔ zhīqián jiāo jiù kěyǐ. Wǒ běnlái xiǎng xīngqī sì cái kāishǐ xiě, dàn wèile yǒu shíjiān xiūgǎi, wǒ juédìng jīntiān jiù dòngbǐ.",
    "english": "The teacher said the report could be submitted before next Friday. I originally planned to start Thursday, but decided to begin today to have time to revise.",
    "question": "我为什么决定今天开始写？",
    "options": [
      "因为报告今天到期",
      "因为老师要帮我写",
      "为了有时间修改"
    ],
    "answer": 2,
    "explanation": "为了有时间修改 gives the reason for starting early."
  },
  {
    "id": "shopping",
    "hanzi": "店员告诉我，这件外套虽然在打折，但是不能退货。我试穿以后发现不太合身，于是决定不买了。",
    "pinyin": "Diànyuán gàosu wǒ, zhè jiàn wàitào suīrán zài dǎzhé, dànshì bù néng tuìhuò. Wǒ shìchuān yǐhòu fāxiàn bú tài héshēn, yúshì juédìng bù mǎi le.",
    "english": "The clerk said the coat was discounted but could not be returned. After trying it on I found it did not fit well, so I decided not to buy it.",
    "question": "最后我做了什么决定？",
    "options": [
      "买两件外套",
      "退掉已经买的外套",
      "不买外套"
    ],
    "answer": 2,
    "explanation": "于是 introduces the resulting decision, 不买了."
  },
  {
    "id": "friend",
    "hanzi": "朋友邀请我参加聚会，但那天我已经答应帮邻居搬家。我向朋友说明了情况，并约好改天一起吃饭。",
    "pinyin": "Péngyou yāoqǐng wǒ cānjiā jùhuì, dàn nà tiān wǒ yǐjīng dāying bāng línjū bānjiā. Wǒ xiàng péngyou shuōmíng le qíngkuàng, bìng yuē hǎo gǎitiān yìqǐ chīfàn.",
    "english": "A friend invited me to a party, but I had already promised to help a neighbor move that day. I explained and arranged to eat together another day.",
    "question": "那天我已经答应做什么？",
    "options": [
      "帮邻居搬家",
      "准备聚会",
      "请朋友吃饭"
    ],
    "answer": 0,
    "explanation": "已经答应 identifies the earlier commitment."
  },
  {
    "id": "housing",
    "hanzi": "我看了两套公寓。第一套离公司很近，却比第二套贵很多。考虑到每月的预算，我最后选择了第二套。",
    "pinyin": "Wǒ kàn le liǎng tào gōngyù. Dì yī tào lí gōngsī hěn jìn, què bǐ dì èr tào guì hěn duō. Kǎolǜ dào měi yuè de yùsuàn, wǒ zuìhòu xuǎnzé le dì èr tào.",
    "english": "I viewed two apartments. The first was near work but much more expensive than the second. Considering my monthly budget, I chose the second.",
    "question": "我选择第二套主要考虑什么？",
    "options": [
      "家具的颜色",
      "每月的预算",
      "朋友的意见"
    ],
    "answer": 1,
    "explanation": "考虑到每月的预算 is the deciding factor."
  },
  {
    "id": "travel",
    "hanzi": "我们到机场才发现航班取消了。工作人员帮我们改签了第二天的航班，还告诉我们附近有一家旅馆。",
    "pinyin": "Wǒmen dào jīchǎng cái fāxiàn hángbān qǔxiāo le. Gōngzuò rényuán bāng wǒmen gǎiqiān le dì èr tiān de hángbān, hái gàosu wǒmen fùjìn yǒu yì jiā lǚguǎn.",
    "english": "Only when we arrived at the airport did we discover the flight was canceled. Staff helped rebook us for the following day and told us about a nearby hotel.",
    "question": "新的航班是什么时候？",
    "options": [
      "当天晚上",
      "下个月",
      "第二天"
    ],
    "answer": 2,
    "explanation": "改签了第二天的航班 means rebooked for the following day."
  },
  {
    "id": "community",
    "hanzi": "社区组织了一次清理公园的活动。报名的人比预期多，所以负责人把大家分成小组，每组负责不同的区域。",
    "pinyin": "Shèqū zǔzhī le yí cì qīnglǐ gōngyuán de huódòng. Bàomíng de rén bǐ yùqī duō, suǒyǐ fùzérén bǎ dàjiā fēn chéng xiǎozǔ, měi zǔ fùzé bùtóng de qūyù.",
    "english": "The community organized a park cleanup. More people signed up than expected, so the organizer divided everyone into groups responsible for different areas.",
    "question": "为什么负责人把大家分成小组？",
    "options": [
      "因为报名的人比预期多",
      "因为公园关闭了",
      "因为没有人报名"
    ],
    "answer": 0,
    "explanation": "所以 connects the high turnout to the division into groups."
  },
  {
    "id": "career",
    "hanzi": "我收到了一份工资更高的工作邀请，可是新工作需要经常出差。我还没做决定，想先和家人商量一下。",
    "pinyin": "Wǒ shōudào le yí fèn gōngzī gèng gāo de gōngzuò yāoqǐng, kěshì xīn gōngzuò xūyào jīngcháng chūchāi. Wǒ hái méi zuò juédìng, xiǎng xiān hé jiārén shāngliang yíxià.",
    "english": "I received a higher-paying job offer, but the new job requires frequent business travel. I have not decided yet and want to discuss it with my family first.",
    "question": "我现在已经接受新工作了吗？",
    "options": [
      "已经接受了",
      "还没做决定",
      "已经拒绝了"
    ],
    "answer": 1,
    "explanation": "还没做决定 means the decision has not yet been made."
  }
]);
export function buildReadingRound(offset=0,limit=6){const n=readingExercises.length,start=Number.isSafeInteger(offset)?((offset%n)+n)%n:0,size=Number.isSafeInteger(limit)?Math.min(n,Math.max(0,limit)):6;return Array.from({length:size},(_,i)=>readingExercises[(start+i)%n]);}
export function gradeReading(q,index,assisted=false){if(!q||!Number.isInteger(index)||index<0||index>=q.options.length)return null;return index!==q.answer?'missed':assisted?'assisted':'correct';}
