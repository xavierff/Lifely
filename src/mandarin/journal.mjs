import {unexpectedOutcomes} from './unexpected-moment-lessons.mjs';
import {entertainmentOutcomes} from './entertainment-journal.mjs';
import {authoredLessons} from './catalog.mjs';
// Exact saved-text matches only; no guessing about actions or outcomes.
export const autobiographyOutcomes=Object.freeze([
  {
    "id": 1223,
    "choice": 0,
    "text": "The lunchbox mix-up: Find the other student.",
    "english": "At school, I opened my lunchbox and found a meal I did not recognize. Another student had picked up a nearly identical box. I helped return the lunchboxes to their owners.",
    "outcome": {
      "english": "I helped return the lunchboxes to their owners.",
      "hanzi": "我帮忙把饭盒还给了各自的主人。",
      "pinyin": "Wǒ bāngmáng bǎ fànhé huán gěi le gèzì de zhǔrén."
    }
  },
  {
    "id": 1223,
    "choice": 1,
    "text": "The lunchbox mix-up: Ask the teacher for help.",
    "english": "At school, I opened my lunchbox and found a meal I did not recognize. Another student had picked up a nearly identical box. I asked a teacher to help sort out the mix-up.",
    "outcome": {
      "english": "I asked a teacher to help sort out the mix-up.",
      "hanzi": "我请老师帮忙解决了这个误会。",
      "pinyin": "Wǒ qǐng lǎoshī bāngmáng jiějué le zhè ge wùhuì."
    }
  },
  {
    "id": 1223,
    "choice": 2,
    "text": "The lunchbox mix-up: Wait quietly until lunch is over.",
    "english": "At school, I opened my lunchbox and found a meal I did not recognize. Another student had picked up a nearly identical box. I waited without resolving the mix-up.",
    "outcome": {
      "english": "I waited without resolving the mix-up.",
      "hanzi": "我一直等着，没有解决这个误会。",
      "pinyin": "Wǒ yìzhí děngzhe, méiyǒu jiějué zhè ge wùhuì."
    }
  },
  {
    "id": 1224,
    "choice": 0,
    "text": "The lunchbox detective: Help search together.",
    "english": "Two years later, a younger student is struggling to locate a missing schoolbag. Someone remembers how I helped with the lunchboxes. I helped the student look for the bag.",
    "outcome": {
      "english": "I helped the student look for the bag.",
      "hanzi": "我帮助那位学生寻找书包。",
      "pinyin": "Wǒ bāngzhù nà wèi xuésheng xúnzhǎo shūbāo."
    }
  },
  {
    "id": 1224,
    "choice": 1,
    "text": "The lunchbox detective: Suggest asking a teacher.",
    "english": "Two years later, a younger student is struggling to locate a missing schoolbag. Someone remembers how I helped with the lunchboxes. I suggested involving a teacher.",
    "outcome": {
      "english": "I suggested involving a teacher.",
      "hanzi": "我建议请老师帮忙。",
      "pinyin": "Wǒ jiànyì qǐng lǎoshī bāngmáng."
    }
  },
  {
    "id": 1225,
    "choice": 0,
    "text": "A better labeling system: Suggest colorful name labels.",
    "english": "My school is collecting ideas to prevent belongings from getting mixed up. I shared an idea for colorful name labels.",
    "outcome": {
      "english": "I shared an idea for colorful name labels.",
      "hanzi": "我分享了使用彩色姓名标签的想法。",
      "pinyin": "Wǒ fēnxiǎng le shǐyòng cǎisè xìngmíng biāoqiān de xiǎngfǎ."
    }
  },
  {
    "id": 1225,
    "choice": 1,
    "text": "A better labeling system: Let someone else organize it.",
    "english": "My school is collecting ideas to prevent belongings from getting mixed up. I left the project to others.",
    "outcome": {
      "english": "I left the project to others.",
      "hanzi": "我把项目留给了别人。",
      "pinyin": "Wǒ bǎ xiàngmù liú gěi le biérén."
    }
  },
  {
    "id": 1226,
    "choice": 0,
    "text": "Speak up next time: Explain what I noticed.",
    "english": "I recognize a similar confusion at school and remember the lunchbox incident. I spoke up this time.",
    "outcome": {
      "english": "I spoke up this time.",
      "hanzi": "这次我主动说了出来。",
      "pinyin": "Zhè cì wǒ zhǔdòng shuō le chūlai."
    }
  },
  {
    "id": 1226,
    "choice": 1,
    "text": "Speak up next time: Ask someone to help explain.",
    "english": "I recognize a similar confusion at school and remember the lunchbox incident. I asked for help explaining the confusion.",
    "outcome": {
      "english": "I asked for help explaining the confusion.",
      "hanzi": "我请别人帮忙解释这场混乱。",
      "pinyin": "Wǒ qǐng biérén bāngmáng jiěshì zhè chǎng hùnluàn."
    }
  },
  {
    "id": 1227,
    "choice": 0,
    "text": "The wrong stage cue: Pause and improvise.",
    "english": "During a school performance, I heard the wrong cue and nearly walked onto the stage during someone else’s scene. I improvised and avoided interrupting the scene.",
    "outcome": {
      "english": "I improvised and avoided interrupting the scene.",
      "hanzi": "我随机应变，避免打断表演。",
      "pinyin": "Wǒ suíjī yìngbiàn, bìmiǎn dǎduàn biǎoyǎn."
    }
  },
  {
    "id": 1227,
    "choice": 1,
    "text": "The wrong stage cue: Ask the stage crew for guidance.",
    "english": "During a school performance, I heard the wrong cue and nearly walked onto the stage during someone else’s scene. I asked the crew to guide me.",
    "outcome": {
      "english": "I asked the crew to guide me.",
      "hanzi": "我请工作人员指导我。",
      "pinyin": "Wǒ qǐng gōngzuò rényuán zhǐdǎo wǒ."
    }
  },
  {
    "id": 1227,
    "choice": 2,
    "text": "The wrong stage cue: Leave the stage briefly.",
    "english": "During a school performance, I heard the wrong cue and nearly walked onto the stage during someone else’s scene. I stepped away until I felt ready.",
    "outcome": {
      "english": "I stepped away until I felt ready.",
      "hanzi": "我暂时离开，直到自己准备好。",
      "pinyin": "Wǒ zànshí líkāi, zhídào zìjǐ zhǔnbèi hǎo."
    }
  },
  {
    "id": 1228,
    "choice": 0,
    "text": "The improv invitation: Join the workshop.",
    "english": "A youth performance organizer remembers my quick thinking and invites me to try an improvisation workshop. I tried improvisation.",
    "outcome": {
      "english": "I tried improvisation.",
      "hanzi": "我尝试了即兴表演。",
      "pinyin": "Wǒ chángshì le jíxìng biǎoyǎn."
    }
  },
  {
    "id": 1228,
    "choice": 1,
    "text": "The improv invitation: Enjoy the memory.",
    "english": "A youth performance organizer remembers my quick thinking and invites me to try an improvisation workshop. I chose not to join.",
    "outcome": {
      "english": "I chose not to join.",
      "hanzi": "我选择不参加。",
      "pinyin": "Wǒ xuǎnzé bù cānjiā."
    }
  },
  {
    "id": 1229,
    "choice": 0,
    "text": "Behind the curtain: Volunteer backstage.",
    "english": "A local youth show is recruiting helpers to coordinate cues and props. I helped coordinate the show.",
    "outcome": {
      "english": "I helped coordinate the show.",
      "hanzi": "我帮忙协调了演出。",
      "pinyin": "Wǒ bāngmáng xiétiáo le yǎnchū."
    }
  },
  {
    "id": 1229,
    "choice": 1,
    "text": "Behind the curtain: Watch the performance.",
    "english": "A local youth show is recruiting helpers to coordinate cues and props. I enjoyed the performance as a spectator.",
    "outcome": {
      "english": "I enjoyed the performance as a spectator.",
      "hanzi": "我作为观众欣赏了表演。",
      "pinyin": "Wǒ zuòwéi guānzhòng xīnshǎng le biǎoyǎn."
    }
  },
  {
    "id": 1230,
    "choice": 0,
    "text": "A smaller audience: Give it a try.",
    "english": "A small performance group offers a less intimidating way to try being on stage. I tried performing in a smaller group.",
    "outcome": {
      "english": "I tried performing in a smaller group.",
      "hanzi": "我尝试在一个较小的团体中表演。",
      "pinyin": "Wǒ chángshì zài yí ge jiào xiǎo de tuántǐ zhōng biǎoyǎn."
    }
  },
  {
    "id": 1230,
    "choice": 1,
    "text": "A smaller audience: Choose a different hobby.",
    "english": "A small performance group offers a less intimidating way to try being on stage. I decided to focus on other interests.",
    "outcome": {
      "english": "I decided to focus on other interests.",
      "hanzi": "我决定专注于其他兴趣。",
      "pinyin": "Wǒ juédìng zhuānzhù yú qítā xìngqù."
    }
  },
  {
    "id": 1231,
    "choice": 0,
    "text": "The message meant for nobody: Laugh at my mistake.",
    "english": "I accidentally sent a silly draft message to a group chat. Several people saw it before I could remove it. I acknowledged the mistake and laughed along.",
    "outcome": {
      "english": "I acknowledged the mistake and laughed along.",
      "hanzi": "我承认了错误，并跟着大家一起笑。",
      "pinyin": "Wǒ chéngrèn le cuòwù, bìng gēnzhe dàjiā yìqǐ xiào."
    }
  },
  {
    "id": 1231,
    "choice": 1,
    "text": "The message meant for nobody: Explain the mix-up.",
    "english": "I accidentally sent a silly draft message to a group chat. Several people saw it before I could remove it. I clarified that the message was a draft.",
    "outcome": {
      "english": "I clarified that the message was a draft.",
      "hanzi": "我澄清了那条消息只是草稿。",
      "pinyin": "Wǒ chéngqīng le nà tiáo xiāoxi zhǐ shì cǎogǎo."
    }
  },
  {
    "id": 1231,
    "choice": 2,
    "text": "The message meant for nobody: Mute the chat for a while.",
    "english": "I accidentally sent a silly draft message to a group chat. Several people saw it before I could remove it. I took a break from the conversation.",
    "outcome": {
      "english": "I took a break from the conversation.",
      "hanzi": "我暂时退出了谈话。",
      "pinyin": "Wǒ zànshí tuìchū le tánhuà."
    }
  },
  {
    "id": 1232,
    "choice": 0,
    "text": "The running joke: Laugh along again.",
    "english": "Someone from the old chat brings up the incident at a casual get-together. I laughed about the old message.",
    "outcome": {
      "english": "I laughed about the old message.",
      "hanzi": "我笑着回忆那条旧消息。",
      "pinyin": "Wǒ xiàozhe huíyì nà tiáo jiù xiāoxi."
    }
  },
  {
    "id": 1232,
    "choice": 1,
    "text": "The running joke: Ask to retire the joke.",
    "english": "Someone from the old chat brings up the incident at a casual get-together. I explained that I was ready to move on.",
    "outcome": {
      "english": "I explained that I was ready to move on.",
      "hanzi": "我解释说自己已经准备好翻篇了。",
      "pinyin": "Wǒ jiěshì shuō zìjǐ yǐjīng zhǔnbèi hǎo fānpiān le."
    }
  },
  {
    "id": 1233,
    "choice": 0,
    "text": "The misunderstood message: Clarify calmly.",
    "english": "A different misunderstanding reminds me of how quickly written messages can be misread. I clarified the misunderstanding.",
    "outcome": {
      "english": "I clarified the misunderstanding.",
      "hanzi": "我澄清了误会。",
      "pinyin": "Wǒ chéngqīng le wùhuì."
    }
  },
  {
    "id": 1233,
    "choice": 1,
    "text": "The misunderstood message: Take time before replying.",
    "english": "A different misunderstanding reminds me of how quickly written messages can be misread. I waited before responding.",
    "outcome": {
      "english": "I waited before responding.",
      "hanzi": "我等了一会儿才回复。",
      "pinyin": "Wǒ děng le yíhuìr cái huífù."
    }
  },
  {
    "id": 1234,
    "choice": 0,
    "text": "An invitation back: Join with boundaries.",
    "english": "I receive an invitation to a group conversation and remember why I stepped away. I joined with clear boundaries.",
    "outcome": {
      "english": "I joined with clear boundaries.",
      "hanzi": "我在明确界限后加入了谈话。",
      "pinyin": "Wǒ zài míngquè jièxiàn hòu jiārù le tánhuà."
    }
  },
  {
    "id": 1234,
    "choice": 1,
    "text": "An invitation back: Decline politely.",
    "english": "I receive an invitation to a group conversation and remember why I stepped away. I declined the invitation.",
    "outcome": {
      "english": "I declined the invitation.",
      "hanzi": "我拒绝了邀请。",
      "pinyin": "Wǒ jùjué le yāoqǐng."
    }
  },
  {
    "id": 1235,
    "choice": 0,
    "text": "The presentation from last year: Explain and continue from notes.",
    "english": "At work, I discovered that the slides I had opened for a discussion were an outdated version. Everyone was waiting. I explained the mistake and continued using my notes.",
    "outcome": {
      "english": "I explained the mistake and continued using my notes.",
      "hanzi": "我解释了错误，并继续使用笔记进行汇报。",
      "pinyin": "Wǒ jiěshì le cuòwù, bìng jìxù shǐyòng bǐjì jìnxíng huìbào."
    }
  },
  {
    "id": 1235,
    "choice": 1,
    "text": "The presentation from last year: Ask for a brief pause.",
    "english": "At work, I discovered that the slides I had opened for a discussion were an outdated version. Everyone was waiting. I asked for a pause and checked the right version.",
    "outcome": {
      "english": "I asked for a pause and checked the right version.",
      "hanzi": "我请求暂停，并核对了正确的版本。",
      "pinyin": "Wǒ qǐngqiú zàntíng, bìng héduì le zhèngquè de bǎnběn."
    }
  },
  {
    "id": 1235,
    "choice": 2,
    "text": "The presentation from last year: Offer to reschedule.",
    "english": "At work, I discovered that the slides I had opened for a discussion were an outdated version. Everyone was waiting. I offered to resume once the correct material was ready.",
    "outcome": {
      "english": "I offered to resume once the correct material was ready.",
      "hanzi": "我提出等正确的材料准备好后再继续。",
      "pinyin": "Wǒ tíchū děng zhèngquè de cáiliào zhǔnbèi hǎo hòu zài jìxù."
    }
  },
  {
    "id": 1236,
    "choice": 0,
    "text": "An invitation to share lessons: Share what happened.",
    "english": "A professional group is looking for practical lessons about presenting under pressure. I shared my experience.",
    "outcome": {
      "english": "I shared my experience.",
      "hanzi": "我分享了自己的经历。",
      "pinyin": "Wǒ fēnxiǎng le zìjǐ de jīnglì."
    }
  },
  {
    "id": 1236,
    "choice": 1,
    "text": "An invitation to share lessons: Keep the experience private.",
    "english": "A professional group is looking for practical lessons about presenting under pressure. I kept the lesson to myself.",
    "outcome": {
      "english": "I kept the lesson to myself.",
      "hanzi": "我把这次教训留给了自己。",
      "pinyin": "Wǒ bǎ zhè cì jiàoxun liú gěi le zìjǐ."
    }
  },
  {
    "id": 1237,
    "choice": 0,
    "text": "The file naming debate: Suggest a version system.",
    "english": "I see a discussion about preventing document mix-ups and remember my old presentation. I suggested clearer version labels.",
    "outcome": {
      "english": "I suggested clearer version labels.",
      "hanzi": "我建议使用更清楚的版本标签。",
      "pinyin": "Wǒ jiànyì shǐyòng gèng qīngchu de bǎnběn biāoqiān."
    }
  },
  {
    "id": 1237,
    "choice": 1,
    "text": "The file naming debate: Leave it to others.",
    "english": "I see a discussion about preventing document mix-ups and remember my old presentation. I left the discussion to others.",
    "outcome": {
      "english": "I left the discussion to others.",
      "hanzi": "我把讨论留给了别人。",
      "pinyin": "Wǒ bǎ tǎolùn liú gěi le biérén."
    }
  },
  {
    "id": 1238,
    "choice": 0,
    "text": "A second chance to prepare: Prepare a backup.",
    "english": "Another professional discussion brings back the memory of the outdated slides. I prepared a backup before the discussion.",
    "outcome": {
      "english": "I prepared a backup before the discussion.",
      "hanzi": "我在讨论前准备了备用方案。",
      "pinyin": "Wǒ zài tǎolùn qián zhǔnbèi le bèiyòng fāng'àn."
    }
  },
  {
    "id": 1238,
    "choice": 1,
    "text": "A second chance to prepare: Keep the agenda simple.",
    "english": "Another professional discussion brings back the memory of the outdated slides. I kept my preparation simple.",
    "outcome": {
      "english": "I kept my preparation simple.",
      "hanzi": "我让准备工作保持简单。",
      "pinyin": "Wǒ ràng zhǔnbèi gōngzuò bǎochí jiǎndān."
    }
  },
  {
    "id": 1239,
    "choice": 0,
    "text": "The mysterious café order: Check the order politely.",
    "english": "At a café, a drink arrived that looked nothing like the one I had ordered. The server looked just as confused as I did. I clarified the order without blaming anyone.",
    "outcome": {
      "english": "I clarified the order without blaming anyone.",
      "hanzi": "我核对了订单，没有责怪任何人。",
      "pinyin": "Wǒ héduì le dìngdān, méiyǒu zéguài rènhé rén."
    }
  },
  {
    "id": 1239,
    "choice": 1,
    "text": "The mysterious café order: Ask what the drink is.",
    "english": "At a café, a drink arrived that looked nothing like the one I had ordered. The server looked just as confused as I did. I asked about the unfamiliar drink.",
    "outcome": {
      "english": "I asked about the unfamiliar drink.",
      "hanzi": "我询问了那杯陌生的饮料。",
      "pinyin": "Wǒ xúnwèn le nà bēi mòshēng de yǐnliào."
    }
  },
  {
    "id": 1239,
    "choice": 2,
    "text": "The mysterious café order: Cancel the mistaken order.",
    "english": "At a café, a drink arrived that looked nothing like the one I had ordered. The server looked just as confused as I did. I asked to cancel the mistaken order.",
    "outcome": {
      "english": "I asked to cancel the mistaken order.",
      "hanzi": "我要求取消弄错的订单。",
      "pinyin": "Wǒ yāoqiú qǔxiāo nòng cuò de dìngdān."
    }
  },
  {
    "id": 1240,
    "choice": 0,
    "text": "The familiar mix-up: Offer to help clarify.",
    "english": "At another café, I notice someone else trying to explain an incorrect order. I offered to help explain.",
    "outcome": {
      "english": "I offered to help explain.",
      "hanzi": "我主动提出帮忙解释。",
      "pinyin": "Wǒ zhǔdòng tíchū bāngmáng jiěshì."
    }
  },
  {
    "id": 1240,
    "choice": 1,
    "text": "The familiar mix-up: Give them space.",
    "english": "At another café, I notice someone else trying to explain an incorrect order. I gave them space to resolve it.",
    "outcome": {
      "english": "I gave them space to resolve it.",
      "hanzi": "我给对方留出自行解决问题的空间。",
      "pinyin": "Wǒ gěi duìfāng liúchū zìxíng jiějué wèntí de kōngjiān."
    }
  },
  {
    "id": 1241,
    "choice": 0,
    "text": "A new café discovery: Learn more about it.",
    "english": "I spot a café menu featuring the drink I once received by mistake. I asked about the drink.",
    "outcome": {
      "english": "I asked about the drink.",
      "hanzi": "我询问了那杯饮料的情况。",
      "pinyin": "Wǒ xúnwèn le nà bēi yǐnliào de qíngkuàng."
    }
  },
  {
    "id": 1241,
    "choice": 1,
    "text": "A new café discovery: Choose a familiar option.",
    "english": "I spot a café menu featuring the drink I once received by mistake. I chose something familiar.",
    "outcome": {
      "english": "I chose something familiar.",
      "hanzi": "我选择了熟悉的饮料。",
      "pinyin": "Wǒ xuǎnzé le shúxī de yǐnliào."
    }
  },
  {
    "id": 1242,
    "choice": 0,
    "text": "A clearer menu: Suggest clearer descriptions.",
    "english": "A local business invites feedback on how it describes its menu items. I shared a suggestion for clearer descriptions.",
    "outcome": {
      "english": "I shared a suggestion for clearer descriptions.",
      "hanzi": "我提出了让描述更清楚的建议。",
      "pinyin": "Wǒ tíchū le ràng miáoshù gèng qīngchu de jiànyì."
    }
  },
  {
    "id": 1242,
    "choice": 1,
    "text": "A clearer menu: Skip the survey.",
    "english": "A local business invites feedback on how it describes its menu items. I skipped the survey.",
    "outcome": {
      "english": "I skipped the survey.",
      "hanzi": "我没有参加调查。",
      "pinyin": "Wǒ méiyǒu cānjiā diàochá."
    }
  },
  {
    "id": 1243,
    "choice": 0,
    "text": "The surprising secondhand price: Ask for a price check.",
    "english": "At a secondhand shop, I found an item with two different price labels. The clerk was unsure which one was correct. I asked the clerk to confirm the price.",
    "outcome": {
      "english": "I asked the clerk to confirm the price.",
      "hanzi": "我请店员确认价格。",
      "pinyin": "Wǒ qǐng diànyuán quèrèn jiàgé."
    }
  },
  {
    "id": 1243,
    "choice": 1,
    "text": "The surprising secondhand price: Point out the old label.",
    "english": "At a secondhand shop, I found an item with two different price labels. The clerk was unsure which one was correct. I pointed out that one label might be outdated.",
    "outcome": {
      "english": "I pointed out that one label might be outdated.",
      "hanzi": "我指出其中一个标签可能已经过时。",
      "pinyin": "Wǒ zhǐchū qízhōng yí ge biāoqiān kěnéng yǐjīng guòshí."
    }
  },
  {
    "id": 1243,
    "choice": 2,
    "text": "The surprising secondhand price: Walk away.",
    "english": "At a secondhand shop, I found an item with two different price labels. The clerk was unsure which one was correct. I left without making a purchase.",
    "outcome": {
      "english": "I left without making a purchase.",
      "hanzi": "我没有买东西就离开了。",
      "pinyin": "Wǒ méiyǒu mǎi dōngxi jiù líkāi le."
    }
  },
  {
    "id": 1244,
    "choice": 0,
    "text": "The careful shopper: Check the details first.",
    "english": "I encounter a similar pricing discrepancy while browsing another shop. I checked the details before committing.",
    "outcome": {
      "english": "I checked the details before committing.",
      "hanzi": "我在作决定前核对了细节。",
      "pinyin": "Wǒ zài zuò juédìng qián héduì le xìjié."
    }
  },
  {
    "id": 1244,
    "choice": 1,
    "text": "The careful shopper: Decide not to buy.",
    "english": "I encounter a similar pricing discrepancy while browsing another shop. I decided not to buy anything.",
    "outcome": {
      "english": "I decided not to buy anything.",
      "hanzi": "我决定什么都不买。",
      "pinyin": "Wǒ juédìng shénme dōu bù mǎi."
    }
  },
  {
    "id": 1245,
    "choice": 0,
    "text": "A useful consumer tip: Share the price-label lesson.",
    "english": "A community newsletter asks readers for practical shopping tips. I shared the lesson about checking labels.",
    "outcome": {
      "english": "I shared the lesson about checking labels.",
      "hanzi": "我分享了核对价格标签的经验。",
      "pinyin": "Wǒ fēnxiǎng le héduì jiàgé biāoqiān de jīngyàn."
    }
  },
  {
    "id": 1245,
    "choice": 1,
    "text": "A useful consumer tip: Keep the advice to myself.",
    "english": "A community newsletter asks readers for practical shopping tips. I kept the advice to myself.",
    "outcome": {
      "english": "I kept the advice to myself.",
      "hanzi": "我把建议留给了自己。",
      "pinyin": "Wǒ bǎ jiànyì liú gěi le zìjǐ."
    }
  },
  {
    "id": 1246,
    "choice": 0,
    "text": "The tempting bargain: Compare alternatives.",
    "english": "A sale advertisement reminds me of the item with uncertain pricing. I compared alternatives before deciding.",
    "outcome": {
      "english": "I compared alternatives before deciding.",
      "hanzi": "我在决定前比较了其他选择。",
      "pinyin": "Wǒ zài juédìng qián bǐjiào le qítā xuǎnzé."
    }
  },
  {
    "id": 1246,
    "choice": 1,
    "text": "The tempting bargain: Ignore the sale.",
    "english": "A sale advertisement reminds me of the item with uncertain pricing. I ignored the sale.",
    "outcome": {
      "english": "I ignored the sale.",
      "hanzi": "我没有理会促销。",
      "pinyin": "Wǒ méiyǒu lǐhuì cùxiāo."
    }
  },
  {
    "id": 1247,
    "choice": 0,
    "text": "The mislabeled photograph: Ask the family about them.",
    "english": "While looking through old photographs, I noticed two nearly identical captions attached to completely different pictures. I asked my family to help identify the pictures.",
    "outcome": {
      "english": "I asked my family to help identify the pictures.",
      "hanzi": "我请家人帮忙辨认照片。",
      "pinyin": "Wǒ qǐng jiārén bāngmáng biànrèn zhàopiàn."
    }
  },
  {
    "id": 1247,
    "choice": 1,
    "text": "The mislabeled photograph: Organize the album carefully.",
    "english": "While looking through old photographs, I noticed two nearly identical captions attached to completely different pictures. I organized the photographs without guessing the missing details.",
    "outcome": {
      "english": "I organized the photographs without guessing the missing details.",
      "hanzi": "我整理了照片，没有猜测缺失的细节。",
      "pinyin": "Wǒ zhěnglǐ le zhàopiàn, méiyǒu cāicè quēshī de xìjié."
    }
  },
  {
    "id": 1247,
    "choice": 2,
    "text": "The mislabeled photograph: Leave the mystery alone.",
    "english": "While looking through old photographs, I noticed two nearly identical captions attached to completely different pictures. I chose to leave the mystery unresolved.",
    "outcome": {
      "english": "I chose to leave the mystery unresolved.",
      "hanzi": "我选择不再追究这个谜。",
      "pinyin": "Wǒ xuǎnzé bú zài zhuījiū zhè ge mí."
    }
  },
  {
    "id": 1248,
    "choice": 0,
    "text": "Stories behind the pictures: Write down the stories I remember.",
    "english": "The old photo mix-up comes to mind while I am organizing family memories. I wrote down the stories I remembered.",
    "outcome": {
      "english": "I wrote down the stories I remembered.",
      "hanzi": "我写下了自己记得的故事。",
      "pinyin": "Wǒ xiě xià le zìjǐ jìde de gùshi."
    }
  },
  {
    "id": 1248,
    "choice": 1,
    "text": "Stories behind the pictures: Preserve the pictures as they are.",
    "english": "The old photo mix-up comes to mind while I am organizing family memories. I kept the pictures in their existing form.",
    "outcome": {
      "english": "I kept the pictures in their existing form.",
      "hanzi": "我按原样保存了照片。",
      "pinyin": "Wǒ àn yuányàng bǎocún le zhàopiàn."
    }
  },
  {
    "id": 1249,
    "choice": 0,
    "text": "A request for a family archive: Create an index.",
    "english": "I come across another collection of old photos and think about making their history easier to preserve. I made a simple index.",
    "outcome": {
      "english": "I made a simple index.",
      "hanzi": "我制作了一个简单的索引。",
      "pinyin": "Wǒ zhìzuò le yí ge jiǎndān de suǒyǐn."
    }
  },
  {
    "id": 1249,
    "choice": 1,
    "text": "A request for a family archive: Keep a small collection.",
    "english": "I come across another collection of old photos and think about making their history easier to preserve. I kept a small collection of memories.",
    "outcome": {
      "english": "I kept a small collection of memories.",
      "hanzi": "我保留了一小份回忆收藏。",
      "pinyin": "Wǒ bǎoliú le yì xiǎo fèn huíyì shōucáng."
    }
  },
  {
    "id": 1250,
    "choice": 0,
    "text": "The mystery photograph: Record what I actually know.",
    "english": "An unfamiliar photograph reminds me that not every memory has a complete explanation. I recorded only what I knew.",
    "outcome": {
      "english": "I recorded only what I knew.",
      "hanzi": "我只记录了自己知道的事情。",
      "pinyin": "Wǒ zhǐ jìlù le zìjǐ zhīdào de shìqing."
    }
  },
  {
    "id": 1250,
    "choice": 1,
    "text": "The mystery photograph: Enjoy the photograph.",
    "english": "An unfamiliar photograph reminds me that not every memory has a complete explanation. I enjoyed the photograph without adding a story.",
    "outcome": {
      "english": "I enjoyed the photograph without adding a story.",
      "hanzi": "我欣赏了照片，没有添加任何故事。",
      "pinyin": "Wǒ xīnshǎng le zhàopiàn, méiyǒu tiānjiā rènhé gùshi."
    }
  },
  {
    "id": 1251,
    "choice": 0,
    "text": "The neighborhood notice: Ask for a factual correction.",
    "english": "I saw a neighborhood notice blaming the wrong resident for a recurring problem. The information on the notice was incomplete. I asked for the information to be checked before blaming anyone.",
    "outcome": {
      "english": "I asked for the information to be checked before blaming anyone.",
      "hanzi": "我要求先核实信息，再决定是否责怪任何人。",
      "pinyin": "Wǒ yāoqiú xiān héshí xìnxī, zài juédìng shìfǒu zéguài rènhé rén."
    }
  },
  {
    "id": 1251,
    "choice": 1,
    "text": "The neighborhood notice: Speak privately to the organizer.",
    "english": "I saw a neighborhood notice blaming the wrong resident for a recurring problem. The information on the notice was incomplete. I raised my concern privately with the organizer.",
    "outcome": {
      "english": "I raised my concern privately with the organizer.",
      "hanzi": "我私下向组织者提出了疑虑。",
      "pinyin": "Wǒ sīxià xiàng zǔzhīzhě tíchū le yílǜ."
    }
  },
  {
    "id": 1251,
    "choice": 2,
    "text": "The neighborhood notice: Avoid spreading the notice.",
    "english": "I saw a neighborhood notice blaming the wrong resident for a recurring problem. The information on the notice was incomplete. I chose not to repeat information I could not verify.",
    "outcome": {
      "english": "I chose not to repeat information I could not verify.",
      "hanzi": "我选择不转述无法核实的信息。",
      "pinyin": "Wǒ xuǎnzé bù zhuǎnshù wúfǎ héshí de xìnxī."
    }
  },
  {
    "id": 1252,
    "choice": 0,
    "text": "A better neighborhood notice: Suggest a fact-checking step.",
    "english": "A local discussion revisits the need for accurate community notices. I suggested checking information before posting.",
    "outcome": {
      "english": "I suggested checking information before posting.",
      "hanzi": "我建议发布前核查信息。",
      "pinyin": "Wǒ jiànyì fābù qián héchá xìnxī."
    }
  },
  {
    "id": 1252,
    "choice": 1,
    "text": "A better neighborhood notice: Listen without joining the project.",
    "english": "A local discussion revisits the need for accurate community notices. I listened without joining the project.",
    "outcome": {
      "english": "I listened without joining the project.",
      "hanzi": "我认真倾听，但没有加入项目。",
      "pinyin": "Wǒ rènzhēn qīngtīng, dàn méiyǒu jiārù xiàngmù."
    }
  },
  {
    "id": 1253,
    "choice": 0,
    "text": "A request for feedback: Offer constructive feedback.",
    "english": "A community organizer asks for feedback on how concerns should be handled. I offered constructive feedback.",
    "outcome": {
      "english": "I offered constructive feedback.",
      "hanzi": "我提供了建设性的反馈。",
      "pinyin": "Wǒ tígōng le jiànshèxìng de fǎnkuì."
    }
  },
  {
    "id": 1253,
    "choice": 1,
    "text": "A request for feedback: Decline the request.",
    "english": "A community organizer asks for feedback on how concerns should be handled. I declined the request.",
    "outcome": {
      "english": "I declined the request.",
      "hanzi": "我拒绝了请求。",
      "pinyin": "Wǒ jùjué le qǐngqiú."
    }
  },
  {
    "id": 1254,
    "choice": 0,
    "text": "A new rumor: Ask for reliable information.",
    "english": "Another neighborhood rumor reminds me of the earlier notice. I asked for reliable information.",
    "outcome": {
      "english": "I asked for reliable information.",
      "hanzi": "我询问了可靠的信息。",
      "pinyin": "Wǒ xúnwèn le kěkào de xìnxī."
    }
  },
  {
    "id": 1254,
    "choice": 1,
    "text": "A new rumor: Refuse to repeat it.",
    "english": "Another neighborhood rumor reminds me of the earlier notice. I refused to pass it on.",
    "outcome": {
      "english": "I refused to pass it on.",
      "hanzi": "我拒绝继续传播它。",
      "pinyin": "Wǒ jùjué jìxù chuánbō tā."
    }
  },
  {
    "id": 1255,
    "choice": 0,
    "text": "The wrong appointment date: Contact the office to confirm.",
    "english": "I was preparing to attend a routine appointment when I noticed that the date I had written down was different from the confirmation message. I confirmed the appointment rather than guessing.",
    "outcome": {
      "english": "I confirmed the appointment rather than guessing.",
      "hanzi": "我确认了预约，没有靠猜测。",
      "pinyin": "Wǒ quèrèn le yùyuē, méiyǒu kào cāicè."
    }
  },
  {
    "id": 1255,
    "choice": 1,
    "text": "The wrong appointment date: Ask to verify the booking.",
    "english": "I was preparing to attend a routine appointment when I noticed that the date I had written down was different from the confirmation message. I asked the office to verify the booking details.",
    "outcome": {
      "english": "I asked the office to verify the booking details.",
      "hanzi": "我请办事处核实预约细节。",
      "pinyin": "Wǒ qǐng bànshìchù héshí yùyuē xìjié."
    }
  },
  {
    "id": 1255,
    "choice": 2,
    "text": "The wrong appointment date: Arrange a different time if needed.",
    "english": "I was preparing to attend a routine appointment when I noticed that the date I had written down was different from the confirmation message. I asked about arranging another appointment time if needed.",
    "outcome": {
      "english": "I asked about arranging another appointment time if needed.",
      "hanzi": "我询问了必要时另约时间的办法。",
      "pinyin": "Wǒ xúnwèn le bìyào shí lìng yuē shíjiān de bànfǎ."
    }
  },
  {
    "id": 1256,
    "choice": 0,
    "text": "A calendar reminder: Set a reliable reminder.",
    "english": "I am arranging another appointment and remember the confusion over the date. I set a reminder.",
    "outcome": {
      "english": "I set a reminder.",
      "hanzi": "我设置了提醒。",
      "pinyin": "Wǒ shèzhì le tíxǐng."
    }
  },
  {
    "id": 1256,
    "choice": 1,
    "text": "A calendar reminder: Check the confirmation manually.",
    "english": "I am arranging another appointment and remember the confusion over the date. I checked the confirmation myself.",
    "outcome": {
      "english": "I checked the confirmation myself.",
      "hanzi": "我亲自核对了确认信息。",
      "pinyin": "Wǒ qīnzì héduì le quèrèn xìnxī."
    }
  },
  {
    "id": 1257,
    "choice": 0,
    "text": "Organizing important messages: Organize my confirmations.",
    "english": "I notice that my important confirmations are becoming hard to find. I organized my confirmation messages.",
    "outcome": {
      "english": "I organized my confirmation messages.",
      "hanzi": "我整理了确认消息。",
      "pinyin": "Wǒ zhěnglǐ le quèrèn xiāoxi."
    }
  },
  {
    "id": 1257,
    "choice": 1,
    "text": "Organizing important messages: Keep a short written list.",
    "english": "I notice that my important confirmations are becoming hard to find. I kept a short list.",
    "outcome": {
      "english": "I kept a short list.",
      "hanzi": "我保留了一份简短的清单。",
      "pinyin": "Wǒ bǎoliú le yí fèn jiǎnduǎn de qīngdān."
    }
  },
  {
    "id": 1258,
    "choice": 0,
    "text": "A less crowded schedule: Leave more time between plans.",
    "english": "I remember the appointment confusion while reviewing my schedule. I left more space in my schedule.",
    "outcome": {
      "english": "I left more space in my schedule.",
      "hanzi": "我在日程中留出了更多空间。",
      "pinyin": "Wǒ zài rìchéng zhōng liúchū le gèng duō kōngjiān."
    }
  },
  {
    "id": 1258,
    "choice": 1,
    "text": "A less crowded schedule: Keep my current routine.",
    "english": "I remember the appointment confusion while reviewing my schedule. I kept my routine.",
    "outcome": {
      "english": "I kept my routine.",
      "hanzi": "我保持了原来的日常安排。",
      "pinyin": "Wǒ bǎochí le yuánlái de rìcháng ānpái."
    }
  },
  {
    "id": 1259,
    "choice": 0,
    "text": "The note in the library book: Try the recommendation.",
    "english": "I found a handwritten reading recommendation tucked into a library book. It was not addressed to anyone in particular. I made a note of the recommendation.",
    "outcome": {
      "english": "I made a note of the recommendation.",
      "hanzi": "我记下了推荐的书。",
      "pinyin": "Wǒ jì xià le tuījiàn de shū."
    }
  },
  {
    "id": 1259,
    "choice": 1,
    "text": "The note in the library book: Hand the note to the librarian.",
    "english": "I found a handwritten reading recommendation tucked into a library book. It was not addressed to anyone in particular. I handed the note to the librarian.",
    "outcome": {
      "english": "I handed the note to the librarian.",
      "hanzi": "我把纸条交给了图书管理员。",
      "pinyin": "Wǒ bǎ zhǐtiáo jiāo gěi le túshū guǎnlǐyuán."
    }
  },
  {
    "id": 1259,
    "choice": 2,
    "text": "The note in the library book: Leave it for the next reader.",
    "english": "I found a handwritten reading recommendation tucked into a library book. It was not addressed to anyone in particular. I left the note tucked in the book.",
    "outcome": {
      "english": "I left the note tucked in the book.",
      "hanzi": "我把纸条留在了书里。",
      "pinyin": "Wǒ bǎ zhǐtiáo liú zài le shū li."
    }
  },
  {
    "id": 1260,
    "choice": 0,
    "text": "A different reading list: Share my own recommendation.",
    "english": "A reading group is sharing books that unexpectedly shaped its members’ interests. I shared a book recommendation.",
    "outcome": {
      "english": "I shared a book recommendation.",
      "hanzi": "我分享了一本书的推荐。",
      "pinyin": "Wǒ fēnxiǎng le yì běn shū de tuījiàn."
    }
  },
  {
    "id": 1260,
    "choice": 1,
    "text": "A different reading list: Read on my own.",
    "english": "A reading group is sharing books that unexpectedly shaped its members’ interests. I chose to read independently.",
    "outcome": {
      "english": "I chose to read independently.",
      "hanzi": "我选择独自阅读。",
      "pinyin": "Wǒ xuǎnzé dúzì yuèdú."
    }
  },
  {
    "id": 1261,
    "choice": 0,
    "text": "The community bookshelf: Suggest a shared board.",
    "english": "A library asks for ideas for a community recommendation board. I suggested a shared recommendation board.",
    "outcome": {
      "english": "I suggested a shared recommendation board.",
      "hanzi": "我建议设立共享推荐栏。",
      "pinyin": "Wǒ jiànyì shèlì gòngxiǎng tuījiànlán."
    }
  },
  {
    "id": 1261,
    "choice": 1,
    "text": "The community bookshelf: Browse the shelves.",
    "english": "A library asks for ideas for a community recommendation board. I browsed the shelves instead.",
    "outcome": {
      "english": "I browsed the shelves instead.",
      "hanzi": "我改为浏览书架。",
      "pinyin": "Wǒ gǎi wéi liúlǎn shūjià."
    }
  },
  {
    "id": 1262,
    "choice": 0,
    "text": "A small literary surprise: Write a recommendation for the library board.",
    "english": "I remember the old note while browsing another book. I wrote a recommendation for the board.",
    "outcome": {
      "english": "I wrote a recommendation for the board.",
      "hanzi": "我为推荐栏写了一条推荐。",
      "pinyin": "Wǒ wèi tuījiànlán xiě le yì tiáo tuījiàn."
    }
  },
  {
    "id": 1262,
    "choice": 1,
    "text": "A small literary surprise: Enjoy the quiet afternoon.",
    "english": "I remember the old note while browsing another book. I enjoyed a quiet afternoon of reading.",
    "outcome": {
      "english": "I enjoyed a quiet afternoon of reading.",
      "hanzi": "我享受了一个安静的阅读下午。",
      "pinyin": "Wǒ xiǎngshòu le yí ge ānjìng de yuèdú xiàwǔ."
    }
  }
  ,...entertainmentOutcomes,...unexpectedOutcomes
]);
const byText=new Map(autobiographyOutcomes.map(e=>[e.text,e]));
const byId=new Map(authoredLessons.map(c=>[c.id,c]));
export function journalLearning(entry){
 if(entry?.kind!=='decision'||entry.presentation==='redundant'||typeof entry.narrative!=='string')return null;
 const row=byText.get(entry.text);if(!row||entry.narrative!==row.english)return null;
 const card=byId.get(row.id),choice=card?.choices[row.choice];if(!card?.story||!choice||row.english!==card.story.english+' '+row.outcome.english||row.text!==card.title+': '+choice.english+'.')return null;
 return {english:row.english,hanzi:card.story.hanzi+' '+row.outcome.hanzi,pinyin:card.story.pinyin+' '+row.outcome.pinyin,choice,scenarioId:row.id};
}


const choiceByText=new Map();
for(const lesson of authoredLessons)for(const choice of lesson.choices||[]){
 const key=lesson.title+': '+choice.english+'.';
 if(choiceByText.has(key))choiceByText.set(key,null);
 else choiceByText.set(key,choice);
}
export function journalChoiceLearning(entry){
 if(entry?.kind!=='decision'||entry.presentation==='redundant')return null;
 return choiceByText.get(entry.text)||null;
}

export function journalMilestoneLearning(entry){
 if(entry?.presentation==='redundant'||typeof entry?.text!=='string')return null;
 if(entry.kind==='milestone'&&entry.age===0&&/^Born into a .+ family in .+\.$/.test(entry.text))return {hanzi:'我出生了。',pinyin:'Wǒ chūshēng le.',english:'I was born.'};
 if(entry.kind==='milestone'&&entry.text==='You started primary school.')return {hanzi:'我开始上小学了。',pinyin:'Wǒ kāishǐ shàng xiǎoxué le.',english:'I started primary school.'};
 if(entry.kind==='milestone'&&entry.text==='Started secondary school.')return {hanzi:'我开始上中学了。',pinyin:'Wǒ kāishǐ shàng zhōngxué le.',english:'I started secondary school.'};
 if(entry.kind==='story'&&entry.text==='Celebrated age '+entry.age+'.'&&Number.isInteger(entry.age)&&entry.age>0)return {hanzi:'我过生日了。',pinyin:'Wǒ guò shēngrì le.',english:'I celebrated my birthday.'};
 return null;
}
