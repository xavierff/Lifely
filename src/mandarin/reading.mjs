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
export const advancedReadingExercises=Object.freeze([
  {
    "id": "adv-work",
    "hanzi": "会上，经理听完我的建议后说：“这个想法倒是不错，不过眼下恐怕还不是时候。”散会后，他让我先把手头的项目做好。",
    "pinyin": "Huì shang, jīnglǐ tīng wán wǒ de jiànyì hòu shuō: “Zhège xiǎngfǎ dàoshi búcuò, búguò yǎnxià kǒngpà hái bú shì shíhou.” Sànhuì hòu, tā ràng wǒ xiān bǎ shǒutóu de xiàngmù zuò hǎo.",
    "english": "At the meeting the manager heard my suggestion and said, 'It's a decent idea, but I'm afraid now isn't the time.' Afterward he asked me to finish my current project first.",
    "question": "经理的言外之意是什么？",
    "options": [
      "建议需要立即执行",
      "暂时不打算采纳建议",
      "他已经彻底否定了建议"
    ],
    "answer": 1,
    "explanation": "The qualified praise and request to finish current work imply postponement rather than outright rejection.",
    "expression": "言外之意 · yánwàizhīyì · implied meaning",
    "level": "advanced"
  },
  {
    "id": "adv-family",
    "hanzi": "父亲退休以后总说自己闲不住。每次我回家，他都把饭菜准备得妥妥当当，还问我下次什么时候回来。我渐渐明白，他忙的不是家务本身。",
    "pinyin": "Fùqīn tuìxiū yǐhòu zǒng shuō zìjǐ xián bu zhù. Měi cì wǒ huí jiā, tā dōu bǎ fàncài zhǔnbèi de tuǒtuǒdàngdàng, hái wèn wǒ xià cì shénme shíhou huílai. Wǒ jiànjiàn míngbai, tā máng de bú shì jiāwù běnshēn.",
    "english": "After retirement Father always says he cannot sit idle. Whenever I visit, he prepares everything for the meal and asks when I will return. I gradually understand that the chores themselves are not what matters to him.",
    "question": "从这段话可以推断，父亲最在意什么？",
    "options": [
      "学习新的厨艺",
      "让孩子承担家务",
      "与家人相聚"
    ],
    "answer": 2,
    "explanation": "His preparations and questions about the next visit suggest that time together matters most.",
    "expression": "闲不住 · xián bu zhù · unable to sit idle",
    "level": "advanced"
  },
  {
    "id": "adv-investment",
    "hanzi": "朋友听说某项投资最近涨得很快，便劝我把积蓄全部投进去。我没有急着答应，而是先了解风险，并保留了一笔应急资金。毕竟，未雨绸缪总比事后后悔好。",
    "pinyin": "Péngyou tīngshuō mǒu xiàng tóuzī zuìjìn zhǎng de hěn kuài, biàn quàn wǒ bǎ jīxù quánbù tóu jìnqu. Wǒ méiyǒu jízhe dāying, érshì xiān liǎojiě fēngxiǎn, bìng bǎoliú le yì bǐ yìngjí zījīn. Bìjìng, wèiyǔchóumó zǒng bǐ shìhòu hòuhuǐ hǎo.",
    "english": "A friend heard that an investment had recently risen quickly and urged me to put all my savings into it. I did not rush to agree, but investigated risk and kept emergency funds. Preparing ahead is better than regretting things later.",
    "question": "文中“未雨绸缪”指什么？",
    "options": [
      "提前做好防范准备",
      "等到损失发生再处理",
      "只关注眼前的收益"
    ],
    "answer": 0,
    "explanation": "未雨绸缪 literally evokes preparing before rain; here it describes precautions before trouble occurs.",
    "expression": "未雨绸缪 · wèiyǔchóumó · prepare for trouble in advance",
    "level": "advanced"
  },
  {
    "id": "adv-friend",
    "hanzi": "朋友约我周末见面。我说最近事情比较多，可能得过一阵子再约。他没有继续追问，只说：“那你先忙，等你方便的时候再说。”",
    "pinyin": "Péngyou yuē wǒ zhōumò jiànmiàn. Wǒ shuō zuìjìn shìqing bǐjiào duō, kěnéng děi guò yí zhènzi zài yuē. Tā méiyǒu jìxù zhuīwèn, zhǐ shuō: “Nà nǐ xiān máng, děng nǐ fāngbiàn de shíhou zài shuō.”",
    "english": "A friend asked to meet this weekend. I said I had quite a lot going on and might need to arrange it later. He did not press me, saying, 'Take care of your work first; we'll talk when you're free.'",
    "question": "朋友的回应主要体现了什么？",
    "options": [
      "尊重对方的时间安排",
      "要求立即确定见面时间",
      "拒绝以后再见面"
    ],
    "answer": 0,
    "explanation": "The friend accepts the delay without pressure and leaves future arrangements open.",
    "expression": "再说 · zài shuō · discuss it later",
    "level": "advanced"
  },
  {
    "id": "adv-study",
    "hanzi": "第一次考试失利后，我照搬了以前的学习方法，结果仍不理想。老师提醒我，与其盲目增加学习时间，不如找出薄弱环节。此后，我开始有针对性地复习。",
    "pinyin": "Dì yī cì kǎoshì shīlì hòu, wǒ zhàobān le yǐqián de xuéxí fāngfǎ, jiéguǒ réng bù lǐxiǎng. Lǎoshī tíxǐng wǒ, yǔqí mángmù zēngjiā xuéxí shíjiān, bùrú zhǎochū bóruò huánjié. Cǐhòu, wǒ kāishǐ yǒu zhēnduìxìng de fùxí.",
    "english": "After failing my first exam I copied my old study method and still got poor results. The teacher reminded me that identifying weaknesses was better than blindly increasing study time. Afterward I began targeted revision.",
    "question": "老师认为最关键的改变是什么？",
    "options": [
      "延长每天的学习时间",
      "调整学习方法并弥补不足",
      "不再参加考试"
    ],
    "answer": 1,
    "explanation": "The contrast 与其…不如… recommends changing the method, not merely working longer.",
    "expression": "有针对性 · yǒu zhēnduìxìng · targeted",
    "level": "advanced"
  },
  {
    "id": "adv-customer",
    "hanzi": "顾客提出退款要求，店员解释了规定，却没有直接拒绝，而是请主管了解情况。主管最终提出换货方案，顾客虽然仍有些不满，却接受了这个折中的办法。",
    "pinyin": "Gùkè tíchū tuìkuǎn yāoqiú, diànyuán jiěshì le guīdìng, què méiyǒu zhíjiē jùjué, érshì qǐng zhǔguǎn liǎojiě qíngkuàng. Zhǔguǎn zuìzhōng tíchū huànhuò fāng'àn, gùkè suīrán réng yǒuxiē bùmǎn, què jiēshòu le zhège zhézhōng de bànfǎ.",
    "english": "A customer requested a refund. The clerk explained the rules but asked a supervisor to examine the situation rather than refusing directly. The supervisor offered an exchange, which the customer accepted despite remaining somewhat dissatisfied.",
    "question": "哪项最符合事情的结局？",
    "options": [
      "顾客获得了全额退款",
      "店员没有寻求任何帮助",
      "双方接受了换货这一折中方案"
    ],
    "answer": 2,
    "explanation": "The accepted exchange is a compromise, not a refund or complete satisfaction.",
    "expression": "折中 · zhézhōng · compromise",
    "level": "advanced"
  },
  {
    "id": "adv-neighbor",
    "hanzi": "邻居家的装修已经持续了好几个星期。昨天我去敲门，并没有责怪他们，只是说明晚上噪音影响了孩子休息。邻居连忙道歉，还主动调整了施工时间。",
    "pinyin": "Línjū jiā de zhuāngxiū yǐjīng chíxù le hǎo jǐ ge xīngqī. Zuótiān wǒ qù qiāo mén, bìng méiyǒu zéguài tāmen, zhǐshì shuōmíng wǎnshang zàoyīn yǐngxiǎng le háizi xiūxi. Línjū liánmáng dàoqiàn, hái zhǔdòng tiáozhěng le shīgōng shíjiān.",
    "english": "The neighbor's renovation had continued for weeks. Yesterday I knocked and explained that evening noise disturbed my child's rest, without blaming them. The neighbor quickly apologized and voluntarily changed the work schedule.",
    "question": "作者处理矛盾的方式是什么？",
    "options": [
      "通过沟通寻求解决办法",
      "要求邻居永久停止装修",
      "避免任何直接接触"
    ],
    "answer": 0,
    "explanation": "The author explains the impact without accusations; the neighbor responds cooperatively.",
    "expression": "主动 · zhǔdòng · take the initiative",
    "level": "advanced"
  },
  {
    "id": "adv-career",
    "hanzi": "新职位虽然薪水可观，却意味着长期出差。经过一番权衡，我决定留在原来的岗位。并非我不愿意接受挑战，只是现阶段陪伴家人对我而言更重要。",
    "pinyin": "Xīn zhíwèi suīrán xīnshuǐ kěguān, què yìwèizhe chángqī chūchāi. Jīngguò yì fān quánhéng, wǒ juédìng liú zài yuánlái de gǎngwèi. Bìngfēi wǒ bú yuànyì jiēshòu tiǎozhàn, zhǐshì xiàn jiēduàn péibàn jiārén duì wǒ ér yán gèng zhòngyào.",
    "english": "The new role paid well but meant frequent long-term business travel. After weighing the decision I stayed in my current post. It wasn't that I feared challenges; at this stage family time mattered more.",
    "question": "作者拒绝新职位的主要原因是什么？",
    "options": [
      "认为新职位收入太低",
      "不愿意接受任何挑战",
      "目前更重视陪伴家人"
    ],
    "answer": 2,
    "explanation": "并非…只是… explicitly rejects one explanation and supplies the real priority.",
    "expression": "权衡 · quánhéng · weigh alternatives",
    "level": "advanced"
  },
  {
    "id": "adv-dialogue",
    "hanzi": "同事说：“这份报告我已经改了三遍，还是不太放心。”我回答：“不如我们一起再看一遍，看看还有没有遗漏。”",
    "pinyin": "Tóngshì shuō: “Zhè fèn bàogào wǒ yǐjīng gǎi le sān biàn, háishi bú tài fàngxīn.” Wǒ huídá: “Bùrú wǒmen yìqǐ zài kàn yí biàn, kànkan hái yǒu méiyǒu yílòu.”",
    "english": "A colleague says, 'I've revised this report three times and I'm still not confident.' I reply, 'Why don't we review it together and check whether anything is missing?'",
    "question": "我的回答体现了什么态度？",
    "options": [
      "认为同事能力不足",
      "愿意协助同事解决问题",
      "不愿再看这份报告"
    ],
    "answer": 1,
    "explanation": "The reply offers a joint review rather than criticizing the colleague.",
    "expression": "遗漏 · yílòu · omission",
    "level": "advanced"
  },
  {
    "id": "adv-idiom",
    "hanzi": "为了让简历看起来更加出色，我在已经很完整的介绍后面又添了许多无关的内容。朋友看完说，这样反而让重点不够突出，简直是画蛇添足。",
    "pinyin": "Wèile ràng jiǎnlì kàn qǐlai gèngjiā chūsè, wǒ zài yǐjīng hěn wánzhěng de jièshào hòumian yòu tiān le xǔduō wúguān de nèiróng. Péngyou kàn wán shuō, zhèyàng fǎn'ér ràng zhòngdiǎn bú gòu tūchū, jiǎnzhí shì huàshétiānzú.",
    "english": "To make my résumé look better, I added lots of unrelated details to an already complete introduction. A friend said it made the main points less prominent and was a case of adding feet to a snake.",
    "question": "朋友用“画蛇添足”表达什么？",
    "options": [
      "额外的内容反而破坏了效果",
      "简历需要添加更多细节",
      "介绍缺少必要的信息"
    ],
    "answer": 0,
    "explanation": "画蛇添足 means adding unnecessary details that spoil an otherwise adequate result.",
    "expression": "画蛇添足 · huàshétiānzú · spoil something by adding unnecessary details",
    "level": "advanced"
  },
  {
    "id": "adv-health",
    "hanzi": "医生建议我循序渐进地恢复运动。我起初有些着急，想一下子恢复到以前的训练强度，后来意识到操之过急可能适得其反。",
    "pinyin": "Yīshēng jiànyì wǒ xúnxùjiànjìn de huīfù yùndòng. Wǒ qǐchū yǒuxiē zháojí, xiǎng yíxiàzi huīfù dào yǐqián de xùnliàn qiángdù, hòulái yìshí dào cāozhīguòjí kěnéng shìdéqífǎn.",
    "english": "The doctor suggested gradually resuming exercise. At first I was impatient and wanted to return to my previous intensity all at once, but realized rushing could produce the opposite result.",
    "question": "作者后来认识到什么？",
    "options": [
      "运动强度越大越好",
      "不必遵循任何恢复计划",
      "恢复需要耐心，不能急于求成"
    ],
    "answer": 2,
    "explanation": "循序渐进 contrasts with 操之过急; the narrator recognizes the value of gradual progress.",
    "expression": "适得其反 · shìdéqífǎn · produce the opposite result",
    "level": "advanced"
  },
  {
    "id": "adv-mistake",
    "hanzi": "上次合作失败以后，我没有把责任全部推给别人，而是认真分析了自己的不足。再次遇到类似的机会时，我提前明确分工，免得重蹈覆辙。",
    "pinyin": "Shàng cì hézuò shībài yǐhòu, wǒ méiyǒu bǎ zérèn quánbù tuī gěi biérén, érshì rènzhēn fēnxī le zìjǐ de bùzú. Zàicì yùdào lèisì de jīhuì shí, wǒ tíqián míngquè fēngōng, miǎnde chóngdǎofùzhé.",
    "english": "After the previous collaboration failed, I analyzed my own shortcomings instead of shifting all blame to others. When a similar opportunity came up, I clarified responsibilities in advance to avoid repeating the mistake.",
    "question": "作者为什么提前明确分工？",
    "options": [
      "希望把所有责任交给别人",
      "吸取过去的教训，避免再次失败",
      "认为合作不再有必要"
    ],
    "answer": 1,
    "explanation": "免得 introduces what the author wants to avoid; 重蹈覆辙 means repeating an earlier mistake.",
    "expression": "重蹈覆辙 · chóngdǎofùzhé · repeat a past mistake",
    "level": "advanced"
  }
]);
export const immersionReadingExercises=Object.freeze([
  {
    "id": "imm-meeting",
    "hanzi": "合作方突然提出修改合同。有人主张立即拒绝，也有人担心关系破裂。负责人要求先弄清对方的真实顾虑，再评估修改条款的影响。",
    "pinyin": "Hézuòfāng tūrán tíchū xiūgǎi hétong. Yǒu rén zhǔzhāng lìjí jùjué, yě yǒu rén dānxīn guānxì pòliè. Fùzérén yāoqiú xiān nòng qīng duìfāng de zhēnshí gùlǜ, zài pínggū xiūgǎi tiáokuǎn de yǐngxiǎng.",
    "english": "The partner suddenly proposed revising the contract. Some wanted to reject it immediately, while others feared a damaged relationship. The leader asked to clarify concerns and assess the effects of changes first.",
    "question": "负责人的处理方式最符合哪一项？",
    "options": [
      "先了解情况，再作判断",
      "无条件接受",
      "不考虑原因直接拒绝"
    ],
    "answer": 0,
    "explanation": "The leader seeks information before deciding.",
    "explanationZh": "负责人并未仓促作决定，而是先了解顾虑、评估后果。",
    "expressionZh": "顾虑：担心某种后果而产生的考虑。",
    "level": "immersion"
  },
  {
    "id": "imm-apology",
    "hanzi": "朋友因为我临时取消约定而生气。我说：“家里出了急事，但这确实给你添麻烦了，我应该早点告诉你。”",
    "pinyin": "Péngyou yīnwèi wǒ línshí qǔxiāo yuēdìng ér shēngqì. Wǒ shuō: “Jiāli chū le jíshì, dàn zhè quèshí gěi nǐ tiān máfan le, wǒ yīnggāi zǎodiǎn gàosu nǐ.”",
    "english": "A friend was upset that I canceled at short notice. I said there was a family emergency, but I had inconvenienced them and should have told them sooner.",
    "question": "这句话表达了怎样的态度？",
    "options": [
      "有急事就不需要道歉",
      "承认自己的责任",
      "要求朋友道歉"
    ],
    "answer": 1,
    "explanation": "The speaker acknowledges responsibility despite the emergency.",
    "explanationZh": "说话人解释原因，同时承认自己没有及时通知对方。",
    "expressionZh": "添麻烦：给别人造成不便。",
    "level": "immersion"
  },
  {
    "id": "imm-promotion",
    "hanzi": "主管说：“你最近的表现大家有目共睹，不过带团队和独立完成任务是两回事。下个月先让你负责一个小项目。”",
    "pinyin": "Zhǔguǎn shuō: “Nǐ zuìjìn de biǎoxiàn dàjiā yǒumùgòngdǔ, búguò dài tuánduì hé dúlì wánchéng rènwu shì liǎng huí shì. Xià ge yuè xiān ràng nǐ fùzé yí ge xiǎo xiàngmù.”",
    "english": "The supervisor said everyone had seen my performance, but leading a team differed from independent work. Next month I would manage a small project.",
    "question": "主管最可能希望考察什么？",
    "options": [
      "员工能否独自加班",
      "员工是否愿意放弃升职",
      "员工的团队领导能力"
    ],
    "answer": 2,
    "explanation": "The small project tests team leadership.",
    "explanationZh": "主管强调带团队与独立工作不同。",
    "expressionZh": "有目共睹：大家都能看到，形容事实十分明显。",
    "level": "immersion"
  },
  {
    "id": "imm-home",
    "hanzi": "看房时，房东一再强调附近交通便利，却很少提到楼下商铺的营业时间。我决定晚上再来一趟。果然，夜间的噪音远比白天明显。",
    "pinyin": "Kàn fáng shí, fángdōng yízài qiángdiào fùjìn jiāotōng biànlì, què hěn shǎo tídào lóuxià shāngpù de yíngyè shíjiān. Wǒ juédìng wǎnshang zài lái yí tàng. Guǒrán, yèjiān de zàoyīn yuǎn bǐ báitiān míngxiǎn.",
    "english": "The landlord stressed convenient transport but rarely mentioned shop hours. I returned in the evening and found nighttime noise much more noticeable.",
    "question": "作者晚上再去看房的主要目的是什么？",
    "options": [
      "验证白天没有充分了解的情况",
      "降低交通费用",
      "购买商铺的商品"
    ],
    "answer": 0,
    "explanation": "The return visit checks conditions not apparent during the day.",
    "explanationZh": "作者想亲自了解夜间环境，避免仅凭白天的印象作决定。",
    "expressionZh": "一再：多次、反复。",
    "level": "immersion"
  },
  {
    "id": "imm-team",
    "hanzi": "同事的方案很新颖，但实际操作起来困难重重。我说：“这个方向值得探索，只是我们目前的人手不够。要不先做一个小范围的试点？”",
    "pinyin": "Tóngshì de fāng'àn hěn xīnyǐng, dàn shíjì cāozuò qǐlai kùnnan chóngchóng. Wǒ shuō: “Zhège fāngxiàng zhíde tànsuǒ, zhǐshì wǒmen mùqián de rénshǒu bú gòu. Yàobu xiān zuò yí ge xiǎo fànwéi de shìdiǎn?”",
    "english": "A colleague's proposal was innovative but difficult to implement. I acknowledged its value, noted insufficient staffing, and suggested a small pilot.",
    "question": "说话人采用了什么沟通方式？",
    "options": [
      "否定同事的全部想法",
      "认可优点，同时提出调整",
      "要求同事承担所有工作"
    ],
    "answer": 1,
    "explanation": "The speaker offers a workable adjustment.",
    "explanationZh": "说话人先认可方向，再说明限制并提出试点建议。",
    "expressionZh": "试点：先在较小范围内尝试某种做法。",
    "level": "immersion"
  },
  {
    "id": "imm-parent",
    "hanzi": "母亲说不反对我去外地发展，只是反复问我住处是否安排好。我原以为她想阻止我，后来才意识到，她担心我能不能照顾好自己。",
    "pinyin": "Mǔqīn shuō bù fǎnduì wǒ qù wàidì fāzhǎn, zhǐshì fǎnfù wèn wǒ zhùchù shìfǒu ānpái hǎo. Wǒ yuányǐwéi tā xiǎng zǔzhǐ wǒ, hòulái cái yìshí dào, tā dānxīn wǒ néng bu néng zhàogù hǎo zìjǐ.",
    "english": "Mother did not oppose my moving away but asked repeatedly about accommodation. I initially thought she wanted to stop me, then realized she worried about my ability to look after myself.",
    "question": "作者后来如何理解母亲？",
    "options": [
      "母亲希望自己放弃计划",
      "母亲毫不关心",
      "母亲的询问出于关心"
    ],
    "answer": 2,
    "explanation": "The narrator recognizes concern rather than opposition.",
    "explanationZh": "母亲关心的是孩子能否独立生活，而非阻止孩子发展。",
    "expressionZh": "原以为：最初认为，后来发现实际情况有所不同。",
    "level": "immersion"
  },
  {
    "id": "imm-refusal",
    "hanzi": "邻居邀请我参加周末活动，但我已经答应陪家人。我回复说：“这次时间实在不凑巧，下次如果提前定好日期，我很乐意参加。”",
    "pinyin": "Línjū yāoqǐng wǒ cānjiā zhōumò huódòng, dàn wǒ yǐjīng dāying péi jiārén. Wǒ huífù shuō: “Zhè cì shíjiān shízài bú còuqiǎo, xià cì rúguǒ tíqián dìng hǎo rìqī, wǒ hěn lèyì cānjiā.”",
    "english": "A neighbor invited me to a weekend event, but I had promised to spend time with family. I said the timing was unfortunate but I would gladly join next time if the date were arranged in advance.",
    "question": "哪项最能概括这句话的作用？",
    "options": [
      "婉拒当前邀请，同时保留未来机会",
      "表示以后都不参加",
      "要求邻居取消活动"
    ],
    "answer": 0,
    "explanation": "The reply declines now but leaves future opportunities open.",
    "explanationZh": "说话人礼貌拒绝这次邀请，也表达了下次参加的意愿。",
    "expressionZh": "婉拒：用委婉、礼貌的方式拒绝。",
    "level": "immersion"
  },
  {
    "id": "imm-dispute",
    "hanzi": "两位朋友因分工发生争执。我建议先把各自承担的任务列出来，再讨论哪些地方需要调整，而不是继续争论谁更辛苦。",
    "pinyin": "Liǎng wèi péngyou yīn fēngōng fāshēng zhēngzhí. Wǒ jiànyì xiān bǎ gèzì chéngdān de rènwu liè chūlai, zài tǎolùn nǎxiē dìfang xūyào tiáozhěng, ér bú shì jìxù zhēnglùn shéi gèng xīnkǔ.",
    "english": "Two friends argued about dividing work. I suggested listing each person's tasks and discussing adjustments instead of arguing over who worked harder.",
    "question": "作者的建议着重解决什么？",
    "options": [
      "判断谁更值得同情",
      "明确分工并寻找调整方案",
      "让双方停止合作"
    ],
    "answer": 1,
    "explanation": "The suggestion moves from blame to concrete responsibilities.",
    "explanationZh": "列出任务可以明确实际分工，再据此讨论调整。",
    "expressionZh": "各自：各人或各方分别承担或拥有的。",
    "level": "immersion"
  }
]);
export function buildReadingRound(offset=0,limit=6,level='intermediate'){const pool=level==='immersion'?[...immersionReadingExercises,...advancedReadingExercises,...readingExercises]:level==='advanced'?[...advancedReadingExercises,...readingExercises]:readingExercises,n=pool.length,start=Number.isSafeInteger(offset)?((offset%n)+n)%n:0,size=Number.isSafeInteger(limit)?Math.min(n,Math.max(0,limit)):6;return Array.from({length:size},(_,i)=>pool[(start+i)%n]);}
export function gradeReading(q,index,assisted=false){if(!q||!Number.isInteger(index)||index<0||index>=q.options.length)return null;return index!==q.answer?'missed':assisted?'assisted':'correct';}
