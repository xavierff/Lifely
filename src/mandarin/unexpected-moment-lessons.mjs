import {unexpectedCards} from '../content/unexpected-moments.mjs';
// Authored simplified Chinese, tone-marked Pinyin and precise outcomes, matched to append-only cards.
const translations=[
 [
  [
   "在学校科学展上，我的火山模型喷出的东西溢到了旁边的纸板村庄里。另一位同学吓坏了。",
   "Zài xuéxiào kēxué zhǎn shàng, wǒ de huǒshān móxíng pēn chū de dōngxi yì dào le pángbiān de zhǐbǎn cūnzhuāng li. Lìng yí wèi tóngxué xià huài le."
  ],
  [
   "帮忙重建村庄",
   "Bāngmáng chóngjiàn cūnzhuāng"
  ],
  [
   "我道了歉，并帮忙重建受损的模型。",
   "Wǒ dào le qiàn, bìng bāngmáng chóngjiàn shòusǔn de móxíng."
  ],
  [
   "把它变成一次演示",
   "Bǎ tā biàn chéng yí cì yǎnshì"
  ],
  [
   "得到另一位同学的同意后，我把这场混乱变成了关于熔岩流动的演示。",
   "Dédào lìng yí wèi tóngxué de tóngyì hòu, wǒ bǎ zhè chǎng hùnluàn biàn chéng le guānyú róngyán liúdòng de yǎnshì."
  ],
  [
   "假装这是事先安排好的",
   "Jiǎzhuāng zhè shì shìxiān ānpái hǎo de"
  ],
  [
   "我假装这是故意的，但另一位同学一点也不觉得好笑。",
   "Wǒ jiǎzhuāng zhè shì gùyì de, dàn lìng yí wèi tóngxué yìdiǎn yě bù juéde hǎoxiào."
  ]
 ],
 [
  [
   "在后来的一次科学展上，建造村庄的同学问我能否把我们的项目结合起来。",
   "Zài hòulái de yí cì kēxué zhǎn shàng, jiànzào cūnzhuāng de tóngxué wèn wǒ néngfǒu bǎ wǒmen de xiàngmù jiéhé qǐlai."
  ],
  [
   "一起合作",
   "Yìqǐ hézuò"
  ],
  [
   "我帮忙完成了一个共同的项目。",
   "Wǒ bāngmáng wánchéng le yí ge gòngtóng de xiàngmù."
  ],
  [
   "为对方加油",
   "Wèi duìfāng jiāyóu"
  ],
  [
   "我支持了对方的参展作品。",
   "Wǒ zhīchí le duìfāng de cānzhǎn zuòpǐn."
  ]
 ],
 [
  [
   "老师邀请我演示小实验可能出现的问题。",
   "Lǎoshī yāoqǐng wǒ yǎnshì xiǎo shíyàn kěnéng chūxiàn de wèntí."
  ],
  [
   "认真准备",
   "Rènzhēn zhǔnbèi"
  ],
  [
   "我准备了一次安全的演示。",
   "Wǒ zhǔnbèi le yí cì ānquán de yǎnshì."
  ],
  [
   "主动在幕后帮忙",
   "Zhǔdòng zài mùhòu bāngmáng"
  ],
  [
   "我帮忙组织了活动。",
   "Wǒ bāngmáng zǔzhī le huódòng."
  ]
 ],
 [
  [
   "模型被我弄坏的那位同学提醒我想起了那件事。",
   "Móxíng bèi wǒ nòng huài de nà wèi tóngxué tíxǐng wǒ xiǎngqǐ le nà jiàn shì."
  ],
  [
   "认真道歉",
   "Rènzhēn dàoqiàn"
  ],
  [
   "我没有找借口，直接道了歉。",
   "Wǒ méiyǒu zhǎo jièkǒu, zhíjiē dào le qiàn."
  ],
  [
   "换个话题",
   "Huàn ge huàtí"
  ],
  [
   "我又一次回避了这场谈话。",
   "Wǒ yòu yí cì huíbì le zhè chǎng tánhuà."
  ]
 ],
 [
  [
   "我写了一条讽刺学校小组项目的抱怨，却不小心发到了项目群里。大家都看到了。",
   "Wǒ xiě le yì tiáo fěngcì xuéxiào xiǎozǔ xiàngmù de bàoyuàn, què bù xiǎoxīn fā dào le xiàngmù qún li. Dàjiā dōu kàndào le."
  ],
  [
   "承认错误并道歉",
   "Chéngrèn cuòwù bìng dàoqiàn"
  ],
  [
   "我承认了错误，并向小组成员道歉。",
   "Wǒ chéngrèn le cuòwù, bìng xiàng xiǎozǔ chéngyuán dàoqiàn."
  ],
  [
   "解释真正的问题",
   "Jiěshì zhēnzhèng de wèntí"
  ],
  [
   "我解释了自己为什么感到沮丧，没有侮辱任何人。",
   "Wǒ jiěshì le zìjǐ wèishénme gǎndào jǔsàng, méiyǒu wǔrǔ rènhé rén."
  ],
  [
   "怪自动纠错功能",
   "Guài zìdòng jiūcuò gōngnéng"
  ],
  [
   "我把责任推给自动纠错功能，但没人相信我。",
   "Wǒ bǎ zérèn tuī gěi zìdòng jiūcuò gōngnéng, dàn méi rén xiāngxìn wǒ."
  ]
 ],
 [
  [
   "一位以前的项目组员问我能不能再次合作。",
   "Yí wèi yǐqián de xiàngmù zǔyuán wèn wǒ néng bu néng zàicì hézuò."
  ],
  [
   "同意并分担责任",
   "Tóngyì bìng fēndān zérèn"
  ],
  [
   "我同意公平地合作。",
   "Wǒ tóngyì gōngpíng de hézuò."
  ],
  [
   "礼貌地拒绝",
   "Lǐmào de jùjué"
  ],
  [
   "我选择了另一个项目。",
   "Wǒ xuǎnzé le lìng yí ge xiàngmù."
  ]
 ],
 [
  [
   "学校委员会征集如何公平分配项目工作的建议。",
   "Xuéxiào wěiyuánhuì zhēngjí rúhé gōngpíng fēnpèi xiàngmù gōngzuò de jiànyì."
  ],
  [
   "提出明确的计划",
   "Tíchū míngquè de jìhuà"
  ],
  [
   "我建议公平分工。",
   "Wǒ jiànyì gōngpíng fēngōng."
  ],
  [
   "听听大家的讨论",
   "Tīngting dàjiā de tǎolùn"
  ],
  [
   "我听取了别人的意见。",
   "Wǒ tīngqǔ le biérén de yìjiàn."
  ]
 ],
 [
  [
   "在一次学校聚会上，有人提起我当年的借口。",
   "Zài yí cì xuéxiào jùhuì shàng, yǒurén tíqǐ wǒ dāngnián de jièkǒu."
  ],
  [
   "坦然承认错误",
   "Tǎnrán chéngrèn cuòwù"
  ],
  [
   "我终于承认了当时发生的事。",
   "Wǒ zhōngyú chéngrèn le dāngshí fāshēng de shì."
  ],
  [
   "再找一个借口",
   "Zài zhǎo yí ge jièkǒu"
  ],
  [
   "我又重复了那个借口。",
   "Wǒ yòu chóngfù le nà ge jièkǒu."
  ]
 ],
 [
  [
   "学校演出进行到一半时，我的伴奏突然停了。观众都在等我采取行动。",
   "Xuéxiào yǎnchū jìnxíng dào yíbàn shí, wǒ de bànzòu tūrán tíng le. Guānzhòng dōu zài děng wǒ cǎiqǔ xíngdòng."
  ],
  [
   "没有伴奏也演完",
   "Méiyǒu bànzòu yě yǎn wán"
  ],
  [
   "我在没有音乐的情况下完成了表演。",
   "Wǒ zài méiyǒu yīnyuè de qíngkuàng xià wánchéng le biǎoyǎn."
  ],
  [
   "邀请观众一起拍手",
   "Yāoqǐng guānzhòng yìqǐ pāishǒu"
  ],
  [
   "我请观众拍出节奏，我们一起完成了表演。",
   "Wǒ qǐng guānzhòng pāi chū jiézòu, wǒmen yìqǐ wánchéng le biǎoyǎn."
  ],
  [
   "离开舞台",
   "Líkāi wǔtái"
  ],
  [
   "我尴尬地离开了舞台。",
   "Wǒ gāngà de líkāi le wǔtái."
  ]
 ],
 [
  [
   "一个青少年艺术活动记得那次表演，邀请我在没有伴奏的情况下演出。",
   "Yí ge qīngshàonián yìshù huódòng jìde nà cì biǎoyǎn, yāoqǐng wǒ zài méiyǒu bànzòu de qíngkuàng xià yǎnchū."
  ],
  [
   "接受挑战",
   "Jiēshòu tiǎozhàn"
  ],
  [
   "我再次登台表演。",
   "Wǒ zàicì dēngtái biǎoyǎn."
  ],
  [
   "作为观众参加",
   "Zuòwéi guānzhòng cānjiā"
  ],
  [
   "我欣赏了大家的表演。",
   "Wǒ xīnshǎng le dàjiā de biǎoyǎn."
  ]
 ],
 [
  [
   "当地的青少年活动需要有人调动观众的积极性。",
   "Dāngdì de qīngshàonián huódòng xūyào yǒurén diàodòng guānzhòng de jījíxìng."
  ],
  [
   "自愿担任主持人",
   "Zìyuàn dānrèn zhǔchírén"
  ],
  [
   "我自愿担任了主持人。",
   "Wǒ zìyuàn dānrèn le zhǔchírén."
  ],
  [
   "支持另一位表演者",
   "Zhīchí lìng yí wèi biǎoyǎnzhě"
  ],
  [
   "我帮助一位表演者做准备。",
   "Wǒ bāngzhù yí wèi biǎoyǎnzhě zuò zhǔnbèi."
  ]
 ],
 [
  [
   "一场压力不大的小型演出邀请我再试一次。",
   "Yì chǎng yālì bù dà de xiǎoxíng yǎnchū yāoqǐng wǒ zài shì yí cì."
  ],
  [
   "再试一次",
   "Zài shì yí cì"
  ],
  [
   "我再次尝试了表演。",
   "Wǒ zàicì chángshì le biǎoyǎn."
  ],
  [
   "选择另一种爱好",
   "Xuǎnzé lìng yì zhǒng àihào"
  ],
  [
   "我决定享受另一项活动。",
   "Wǒ juédìng xiǎngshòu lìng yí xiàng huódòng."
  ]
 ],
 [
  [
   "我每天用的一件东西突然坏了。我可以换新的、修理它，或者暂时不用它。",
   "Wǒ měitiān yòng de yí jiàn dōngxi tūrán huài le. Wǒ kěyǐ huàn xīn de, xiūlǐ tā, huòzhě zànshí bú yòng tā."
  ],
  [
   "换一个更好的",
   "Huàn yí ge gèng hǎo de"
  ],
  [
   "我花钱买了替代品。",
   "Wǒ huā qián mǎi le tìdàipǐn."
  ],
  [
   "尝试简单修理",
   "Chángshì jiǎndān xiūlǐ"
  ],
  [
   "我花了一点钱修理它，并学会了如何保养它。",
   "Wǒ huā le yìdiǎn qián xiūlǐ tā, bìng xuéhuì le rúhé bǎoyǎng tā."
  ],
  [
   "暂时不用它",
   "Zànshí bú yòng tā"
  ],
  [
   "我没有使用那件东西，保住了自己的存款。",
   "Wǒ méiyǒu shǐyòng nà jiàn dōngxi, bǎozhù le zìjǐ de cúnkuǎn."
  ]
 ],
 [
  [
   "商店为我正在考虑购买的商品提供可选的延长保修服务。",
   "Shāngdiàn wèi wǒ zhèngzài kǎolǜ gòumǎi de shāngpǐn tígōng kěxuǎn de yáncháng bǎoxiū fúwù."
  ],
  [
   "先阅读条款",
   "Xiān yuèdú tiáokuǎn"
  ],
  [
   "我比较了保修条款。",
   "Wǒ bǐjiào le bǎoxiū tiáokuǎn."
  ],
  [
   "拒绝额外消费",
   "Jùjué éwài xiāofèi"
  ],
  [
   "我没有支付这笔额外费用。",
   "Wǒ méiyǒu zhīfù zhè bǐ éwài fèiyòng."
  ]
 ],
 [
  [
   "社区维修活动提供基本的保养建议。",
   "Shèqū wéixiū huódòng tígōng jīběn de bǎoyǎng jiànyì."
  ],
  [
   "参加维修讲习班",
   "Cānjiā wéixiū jiǎngxíbān"
  ],
  [
   "我学到了实用的保养习惯。",
   "Wǒ xuédào le shíyòng de bǎoyǎng xíguàn."
  ],
  [
   "捐出一个备用零件",
   "Juān chū yí ge bèiyòng língjiàn"
  ],
  [
   "我捐出了一个备用零件。",
   "Wǒ juān chū le yí ge bèiyòng língjiàn."
  ]
 ],
 [
  [
   "我发现小额消费经常会积少成多。",
   "Wǒ fāxiàn xiǎo'é xiāofèi jīngcháng huì jī shǎo chéng duō."
  ],
  [
   "设定消费限额",
   "Shèdìng xiāofèi xiàn'é"
  ],
  [
   "我开始记录小额开支。",
   "Wǒ kāishǐ jìlù xiǎo'é kāizhī."
  ],
  [
   "保持现有习惯",
   "Bǎochí xiànyǒu xíguàn"
  ],
  [
   "我保持了原来的消费习惯。",
   "Wǒ bǎochí le yuánlái de xiāofèi xíguàn."
  ]
 ],
 [
  [
   "朋友转发了一份原本给一个与我同名的人的邀请。主人发现错误后，仍然真诚地邀请了我。",
   "Péngyou zhuǎnfā le yí fèn yuánběn gěi yí ge yǔ wǒ tóngmíng de rén de yāoqǐng. Zhǔrén fāxiàn cuòwù hòu, réngrán zhēnchéng de yāoqǐng le wǒ."
  ],
  [
   "去认识新朋友",
   "Qù rènshi xīn péngyou"
  ],
  [
   "我参加了聚会，很高兴认识了陌生人。",
   "Wǒ cānjiā le jùhuì, hěn gāoxìng rènshi le mòshēngrén."
  ],
  [
   "邀请朋友一起去",
   "Yāoqǐng péngyou yìqǐ qù"
  ],
  [
   "我请朋友和我一起参加，我们度过了一个愉快的晚上。",
   "Wǒ qǐng péngyou hé wǒ yìqǐ cānjiā, wǒmen dùguò le yí ge yúkuài de wǎnshang."
  ],
  [
   "拒绝邀请，在家过夜",
   "Jùjué yāoqǐng, zài jiā guòyè"
  ],
  [
   "我谢绝了邀请，享受了一个安静的晚上。",
   "Wǒ xièjué le yāoqǐng, xiǎngshòu le yí ge ānjìng de wǎnshang."
  ]
 ],
 [
  [
   "那次聚会上认识的人邀请我参加另一场社区活动。",
   "Nà cì jùhuì shàng rènshi de rén yāoqǐng wǒ cānjiā lìng yì chǎng shèqū huódòng."
  ],
  [
   "参加聚会",
   "Cānjiā jùhuì"
  ],
  [
   "我接受了邀请。",
   "Wǒ jiēshòu le yāoqǐng."
  ],
  [
   "送上温暖的祝福",
   "Sòng shàng wēnnuǎn de zhùfú"
  ],
  [
   "我改为送上了温暖的祝福。",
   "Wǒ gǎi wéi sòng shàng le wēnnuǎn de zhùfú."
  ]
 ],
 [
  [
   "那场聚会已经成为定期举行的活动，我再次收到了邀请。",
   "Nà chǎng jùhuì yǐjīng chéngwéi dìngqī jǔxíng de huódòng, wǒ zàicì shōudào le yāoqǐng."
  ],
  [
   "帮忙组织",
   "Bāngmáng zǔzhī"
  ],
  [
   "我帮忙组织了聚会。",
   "Wǒ bāngmáng zǔzhī le jùhuì."
  ],
  [
   "享受当客人的乐趣",
   "Xiǎngshòu dāng kèrén de lèqù"
  ],
  [
   "我作为客人享受了活动。",
   "Wǒ zuòwéi kèrén xiǎngshòu le huódòng."
  ]
 ],
 [
  [
   "我收到了一份小型聚会的邀请。",
   "Wǒ shōudào le yí fèn xiǎoxíng jùhuì de yāoqǐng."
  ],
  [
   "试试小型聚会",
   "Shìshi xiǎoxíng jùhuì"
  ],
  [
   "我决定参加这个小型聚会。",
   "Wǒ juédìng cānjiā zhè ge xiǎoxíng jùhuì."
  ],
  [
   "享受安静的晚上",
   "Xiǎngshòu ānjìng de wǎnshang"
  ],
  [
   "我又一次待在家里。",
   "Wǒ yòu yí cì dāi zài jiā li."
  ]
 ],
 [
  [
   "我不小心分享了会议记录的草稿，而不是修改好的版本。里面写着我对工作中一个低效流程的直率看法。",
   "Wǒ bù xiǎoxīn fēnxiǎng le huìyì jìlù de cǎogǎo, ér bú shì xiūgǎi hǎo de bǎnběn. Lǐmiàn xiězhe wǒ duì gōngzuò zhōng yí ge dīxiào liúchéng de zhíshuài kànfǎ."
  ],
  [
   "承认自己的反馈并提出解决办法",
   "Chéngrèn zìjǐ de fǎnkuì bìng tíchū jiějué bànfǎ"
  ],
  [
   "我承认了草稿的内容，并提出了实用的改进方案。",
   "Wǒ chéngrèn le cǎogǎo de nèiróng, bìng tíchū le shíyòng de gǎijìn fāng'àn."
  ],
  [
   "请求私下讨论",
   "Qǐngqiú sīxià tǎolùn"
  ],
  [
   "我请求私下讨论，并澄清了自己的意思。",
   "Wǒ qǐngqiú sīxià tǎolùn, bìng chéngqīng le zìjǐ de yìsi."
  ],
  [
   "删除文件并否认",
   "Shānchú wénjiàn bìng fǒurèn"
  ],
  [
   "我试图否认自己写过那些话，结果让局面更尴尬了。",
   "Wǒ shìtú fǒurèn zìjǐ xiě guo nàxiē huà, jiéguǒ ràng júmiàn gèng gāngà le."
  ]
 ],
 [
  [
   "一个专业讲习班邀请我分享改进低效流程的例子。",
   "Yí ge zhuānyè jiǎngxíbān yāoqǐng wǒ fēnxiǎng gǎijìn dīxiào liúchéng de lìzi."
  ],
  [
   "分享学到的经验",
   "Fēnxiǎng xuédào de jīngyàn"
  ],
  [
   "我分享了从这次经历中学到的实用经验。",
   "Wǒ fēnxiǎng le cóng zhè cì jīnglì zhōng xuédào de shíyòng jīngyàn."
  ],
  [
   "作为听众参加",
   "Zuòwéi tīngzhòng cānjiā"
  ],
  [
   "我参加了活动，但没有发言。",
   "Wǒ cānjiā le huódòng, dàn méiyǒu fāyán."
  ]
 ],
 [
  [
   "一位工作上认识的人问我怎样建设性地提出难以开口的意见。",
   "Yí wèi gōngzuò shàng rènshi de rén wèn wǒ zěnyàng jiànshèxìng de tíchū nányǐ kāikǒu de yìjiàn."
  ],
  [
   "提出尊重他人的建议",
   "Tíchū zūnzhòng tārén de jiànyì"
  ],
  [
   "我分享了如何建设性地提出意见的建议。",
   "Wǒ fēnxiǎng le rúhé jiànshèxìng de tíchū yìjiàn de jiànyì."
  ],
  [
   "建议直接讨论",
   "Jiànyì zhíjiē tǎolùn"
  ],
  [
   "我建议坦诚地交谈。",
   "Wǒ jiànyì tǎnchéng de jiāotán."
  ]
 ],
 [
  [
   "一次关于职业责任的讨论让我想起了那份草稿。",
   "Yí cì guānyú zhíyè zérèn de tǎolùn ràng wǒ xiǎngqǐ le nà fèn cǎogǎo."
  ],
  [
   "承认自己的错误",
   "Chéngrèn zìjǐ de cuòwù"
  ],
  [
   "我承认自己当时处理得不好。",
   "Wǒ chéngrèn zìjǐ dāngshí chǔlǐ de bù hǎo."
  ],
  [
   "回避讨论",
   "Huíbì tǎolùn"
  ],
  [
   "我回避了这场难以开口的谈话。",
   "Wǒ huíbì le zhè chǎng nányǐ kāikǒu de tánhuà."
  ]
 ],
 [
  [
   "我在公园长椅上发现了一个钱包。我可以不查看私人用品，直接把它交到合适的失物招领处。",
   "Wǒ zài gōngyuán chángyǐ shàng fāxiàn le yí ge qiánbāo. Wǒ kěyǐ bù chákàn sīrén yòngpǐn, zhíjiē bǎ tā jiāo dào héshì de shīwù zhāolǐngchù."
  ],
  [
   "立即上交",
   "Lìjí shàngjiāo"
  ],
  [
   "我把钱包交给了失物招领处。",
   "Wǒ bǎ qiánbāo jiāo gěi le shīwù zhāolǐngchù."
  ],
  [
   "在附近等失主",
   "Zài fùjìn děng shīzhǔ"
  ],
  [
   "我等了一会儿，然后安全地上交了钱包。",
   "Wǒ děng le yíhuìr, ránhòu ānquán de shàngjiāo le qiánbāo."
  ],
  [
   "不碰它",
   "Bù pèng tā"
  ],
  [
   "我没有碰那个钱包，继续散步。",
   "Wǒ méiyǒu pèng nà ge qiánbāo, jìxù sànbù."
  ]
 ],
 [
  [
   "一个社区小组招募志愿者，帮助人们找回丢失的物品。",
   "Yí ge shèqū xiǎozǔ zhāomù zhìyuànzhě, bāngzhù rénmen zhǎohuí diūshī de wùpǐn."
  ],
  [
   "参加一次志愿服务",
   "Cānjiā yí cì zhìyuàn fúwù"
  ],
  [
   "我帮助了失物招领服务。",
   "Wǒ bāngzhù le shīwù zhāolǐng fúwù."
  ],
  [
   "感谢志愿者",
   "Gǎnxiè zhìyuànzhě"
  ],
  [
   "我感谢了志愿者们。",
   "Wǒ gǎnxiè le zhìyuànzhě men."
  ]
 ],
 [
  [
   "一次社区活动让我想起耐心的陌生人能给别人带来多大的帮助。",
   "Yí cì shèqū huódòng ràng wǒ xiǎngqǐ nàixīn de mòshēngrén néng gěi biérén dàilái duō dà de bāngzhù."
  ],
  [
   "主动帮助一位访客",
   "Zhǔdòng bāngzhù yí wèi fǎngkè"
  ],
  [
   "我帮助一个人找到了路。",
   "Wǒ bāngzhù yí ge rén zhǎodào le lù."
  ],
  [
   "安静地享受活动",
   "Ānjìng de xiǎngshòu huódòng"
  ],
  [
   "我享受了这次活动。",
   "Wǒ xiǎngshòu le zhè cì huódòng."
  ]
 ],
 [
  [
   "一位访客正在寻找丢失的雨伞，问有没有人能帮忙。",
   "Yí wèi fǎngkè zhèngzài xúnzhǎo diūshī de yǔsǎn, wèn yǒu méiyǒu rén néng bāngmáng."
  ],
  [
   "指引对方去失物招领处",
   "Zhǐyǐn duìfāng qù shīwù zhāolǐngchù"
  ],
  [
   "我指引对方去了失物招领处。",
   "Wǒ zhǐyǐn duìfāng qù le shīwù zhāolǐngchù."
  ],
  [
   "继续散步",
   "Jìxù sànbù"
  ],
  [
   "我继续散步。",
   "Wǒ jìxù sànbù."
  ]
 ],
 [
  [
   "在家庭聚会上，我尝试做一道大家多年前就记得的菜。我不小心放了双倍的调味料。第一个尝菜的人做出了夸张的表情。",
   "Zài jiātíng jùhuì shàng, wǒ chángshì zuò yí dào dàjiā duō nián qián jiù jìde de cài. Wǒ bù xiǎoxīn fàng le shuāngbèi de tiáowèiliào. Dì yí ge cháng cài de rén zuò chū le kuāzhāng de biǎoqíng."
  ],
  [
   "笑一笑，点一份简单的备用餐",
   "Xiào yi xiào, diǎn yí fèn jiǎndān de bèiyòng cān"
  ],
  [
   "我们笑着分享了一顿简单的备用餐。",
   "Wǒmen xiàozhe fēnxiǎng le yí dùn jiǎndān de bèiyòng cān."
  ],
  [
   "邀请大家一起补救这道菜",
   "Yāoqǐng dàjiā yìqǐ bǔjiù zhè dào cài"
  ],
  [
   "我们一起尝试补救这道菜。",
   "Wǒmen yìqǐ chángshì bǔjiù zhè dào cài."
  ],
  [
   "坚持说没有问题",
   "Jiānchí shuō méiyǒu wèntí"
  ],
  [
   "我坚持说菜没问题，让晚餐变得更尴尬。",
   "Wǒ jiānchí shuō cài méi wèntí, ràng wǎncān biàn de gèng gāngà."
  ]
 ],
 [
  [
   "家人提议举办一个有趣的烹饪之夜，纪念当年的失败经历。",
   "Jiārén tíyì jǔbàn yí ge yǒuqù de pēngrèn zhī yè, jìniàn dāngnián de shībài jīnglì."
  ],
  [
   "准备一顿小型家庭餐",
   "Zhǔnbèi yí dùn xiǎoxíng jiātíng cān"
  ],
  [
   "我准备了一顿简单的家庭餐。",
   "Wǒ zhǔnbèi le yí dùn jiǎndān de jiātíng cān."
  ],
  [
   "带一份甜点",
   "Dài yí fèn tiándiǎn"
  ],
  [
   "我带了一份甜点去聚会。",
   "Wǒ dài le yí fèn tiándiǎn qù jùhuì."
  ]
 ],
 [
  [
   "家人建议收集食谱和有趣的回忆。",
   "Jiārén jiànyì shōují shípǔ hé yǒuqù de huíyì."
  ],
  [
   "分享我们的故事",
   "Fēnxiǎng wǒmen de gùshi"
  ],
  [
   "我把这个故事写进了食谱集。",
   "Wǒ bǎ zhè ge gùshi xiě jìn le shípǔjí."
  ],
  [
   "请别人分享食谱",
   "Qǐng biérén fēnxiǎng shípǔ"
  ],
  [
   "我请别人分享他们的食谱。",
   "Wǒ qǐng biérén fēnxiǎng tāmen de shípǔ."
  ]
 ],
 [
  [
   "有人带来一道新菜，请大家给出诚实而友善的评价。",
   "Yǒurén dài lái yí dào xīn cài, qǐng dàjiā gěi chū chéngshí ér yǒushàn de píngjià."
  ],
  [
   "温和地提出意见",
   "Wēnhé de tíchū yìjiàn"
  ],
  [
   "我给出了诚实而友善的评价。",
   "Wǒ gěi chū le chéngshí ér yǒushàn de píngjià."
  ],
  [
   "避免回答",
   "Bìmiǎn huídá"
  ],
  [
   "我回避了这个问题。",
   "Wǒ huíbì le zhè ge wèntí."
  ]
 ],
 [
  [
   "我找到一张自己穿着夸张服装的老照片，却完全想不起当时是什么场合。",
   "Wǒ zhǎodào yì zhāng zìjǐ chuānzhe kuāzhāng fúzhuāng de lǎo zhàopiàn, què wánquán xiǎng bu qǐ dāngshí shì shénme chǎnghé."
  ],
  [
   "请大家帮忙辨认",
   "Qǐng dàjiā bāngmáng biànrèn"
  ],
  [
   "我四处询问，很高兴听到了大家记得的故事。",
   "Wǒ sìchù xúnwèn, hěn gāoxìng tīngdào le dàjiā jìde de gùshi."
  ],
  [
   "为了好玩重新拍摄这张照片",
   "Wèile hǎowán chóngxīn pāishè zhè zhāng zhàopiàn"
  ],
  [
   "我为了好玩，再次摆出了那个滑稽的姿势。",
   "Wǒ wèile hǎowán, zàicì bǎi chū le nà ge huájī de zīshì."
  ],
  [
   "把照片放回相册",
   "Bǎ zhàopiàn fàng huí xiàngcè"
  ],
  [
   "我把照片放回了相册，享受着那段回忆。",
   "Wǒ bǎ zhàopiàn fàng huí le xiàngcè, xiǎngshòuzhe nà duàn huíyì."
  ]
 ],
 [
  [
   "当地一个小组正在收集过去几十年里的平凡回忆。",
   "Dāngdì yí ge xiǎozǔ zhèngzài shōují guòqù jǐ shí nián li de píngfán huíyì."
  ],
  [
   "分享个人回忆",
   "Fēnxiǎng gèrén huíyì"
  ],
  [
   "我分享了一段回忆。",
   "Wǒ fēnxiǎng le yí duàn huíyì."
  ],
  [
   "听听别人的故事",
   "Tīngting biérén de gùshi"
  ],
  [
   "我听了别人的故事。",
   "Wǒ tīng le biérén de gùshi."
  ]
 ],
 [
  [
   "社区展览征集幽默的今昔对比照片。",
   "Shèqū zhǎnlǎn zhēngjí yōumò de jīnxī duìbǐ zhàopiàn."
  ],
  [
   "提交重新拍摄的照片",
   "Tíjiāo chóngxīn pāishè de zhàopiàn"
  ],
  [
   "我在获得同意后分享了重新拍摄的照片。",
   "Wǒ zài huòdé tóngyì hòu fēnxiǎng le chóngxīn pāishè de zhàopiàn."
  ],
  [
   "不公开照片",
   "Bù gōngkāi zhàopiàn"
  ],
  [
   "我没有公开那张照片。",
   "Wǒ méiyǒu gōngkāi nà zhāng zhàopiàn."
  ]
 ],
 [
  [
   "我花了一个下午整理旧纪念品。",
   "Wǒ huā le yí ge xiàwǔ zhěnglǐ jiù jìniànpǐn."
  ],
  [
   "写下一个最喜欢的故事",
   "Xiě xià yí ge zuì xǐhuan de gùshi"
  ],
  [
   "我写下了一段最喜欢的回忆。",
   "Wǒ xiě xià le yí duàn zuì xǐhuan de huíyì."
  ],
  [
   "享受翻看相册的时光",
   "Xiǎngshòu fānkàn xiàngcè de shíguāng"
  ],
  [
   "我愉快地翻看了旧照片。",
   "Wǒ yúkuài de fānkàn le jiù zhàopiàn."
  ]
 ],
 [
  [
   "在社区知识问答之夜，我自信地用一种蔬菜的名字回答了问题。正确答案其实是一位著名的发明家。队友们都笑了起来。",
   "Zài shèqū zhīshi wèndá zhī yè, wǒ zìxìn de yòng yì zhǒng shūcài de míngzi huídá le wèntí. Zhèngquè dá'àn qíshí shì yí wèi zhùmíng de fāmíngjiā. Duìyǒu men dōu xiào le qǐlai."
  ],
  [
   "把它当成队伍的昵称",
   "Bǎ tā dàng chéng duìwu de nìchēng"
  ],
  [
   "我们把那个荒唐的答案当成了队伍的昵称。",
   "Wǒmen bǎ nà ge huāngtáng de dá'àn dàng chéng le duìwu de nìchēng."
  ],
  [
   "了解正确答案",
   "Liǎojiě zhèngquè dá'àn"
  ],
  [
   "我查到了正确答案，学到了新知识。",
   "Wǒ chádào le zhèngquè dá'àn, xuédào le xīn zhīshi."
  ],
  [
   "接受这个玩笑，休息一下",
   "Jiēshòu zhè ge wánxiào, xiūxi yi xià"
  ],
  [
   "我笑了笑自己的错误，然后休息了一会儿。",
   "Wǒ xiào le xiào zìjǐ de cuòwù, ránhòu xiūxi le yíhuìr."
  ]
 ],
 [
  [
   "问答小组邀请我们的队伍回来再参加一轮比赛。",
   "Wèndá xiǎozǔ yāoqǐng wǒmen de duìwu huílai zài cānjiā yì lún bǐsài."
  ],
  [
   "回来参加再次较量",
   "Huílai cānjiā zàicì jiàoliàng"
  ],
  [
   "我参加了另一场知识问答。",
   "Wǒ cānjiā le lìng yì chǎng zhīshi wèndá."
  ],
  [
   "在观众席上加油",
   "Zài guānzhòngxí shàng jiāyóu"
  ],
  [
   "我为队伍加了油。",
   "Wǒ wèi duìwu jiā le yóu."
  ]
 ],
 [
  [
   "社区知识问答的组织者征集新问题的建议。",
   "Shèqū zhīshi wèndá de zǔzhīzhě zhēngjí xīn wèntí de jiànyì."
  ],
  [
   "写几个问题",
   "Xiě jǐ ge wèntí"
  ],
  [
   "我提供了几道问答题。",
   "Wǒ tígōng le jǐ dào wèndátí."
  ],
  [
   "建议一个主题",
   "Jiànyì yí ge zhǔtí"
  ],
  [
   "我建议了一个主题。",
   "Wǒ jiànyì le yí ge zhǔtí."
  ]
 ],
 [
  [
   "我收到邀请，去参加一个没有竞争的休闲游戏之夜。",
   "Wǒ shōudào yāoqǐng, qù cānjiā yí ge méiyǒu jìngzhēng de xiūxián yóuxì zhī yè."
  ],
  [
   "加入游戏",
   "Jiārù yóuxì"
  ],
  [
   "我加入了游戏。",
   "Wǒ jiārù le yóuxì."
  ],
  [
   "享受安静的夜晚",
   "Xiǎngshòu ānjìng de yèwǎn"
  ],
  [
   "我享受了一个安静的晚上。",
   "Wǒ xiǎngshòu le yí ge ānjìng de wǎnshang."
  ]
 ]
];
const cards=unexpectedCards(1347);
const phrase=(english,[hanzi,pinyin])=>({english,hanzi,pinyin});
export const unexpectedLessons=cards.map((e,i)=>({id:e.id,title:e.title,words:[],story:phrase(e.prompt,translations[i][0]),choices:e.choices.map((c,j)=>phrase(c.text,translations[i][j*2+1]))}));
export const unexpectedOutcomes=cards.flatMap((e,i)=>e.choices.map((c,j)=>({id:e.id,choice:j,text:e.title+': '+c.text+'.',english:e.prompt+' '+c.narrative,outcome:phrase(c.narrative,translations[i][j*2+2])})));
