// Authored bilingual NPC role-play; never modifies simulation state.
const p=(english,hanzi,pinyin)=>({english,hanzi,pinyin});
const option=(reply,followup)=>({reply,followup});
export const npcTopics=Object.freeze([
{id:'family',title:'Talk about your day',roles:['parent','child','relative','sibling','grandparent'],opening:p('How was your day?','你今天过得怎么样？','Nǐ jīntiān guò de zěnmeyàng?'),branches:[
option(p('I had a good day.','我今天过得很好。','Wǒ jīntiān guò de hěn hǎo.'),p('That is good to hear. What would you like to do now?','听到这个我很高兴。你现在想做什么？','Tīng dào zhè ge wǒ hěn gāoxìng. Nǐ xiànzài xiǎng zuò shénme?')),
option(p('I feel a little tired.','我有点累。','Wǒ yǒudiǎn lèi.'),p('I understand. What would help you relax?','我明白。你想怎么放松一下？','Wǒ míngbai. Nǐ xiǎng zěnme fàngsōng yíxià?'))],choices:[
option(p('I want to rest for a while.','我想休息一会儿。','Wǒ xiǎng xiūxi yíhuìr.'),p('Okay, take your time.','好，慢慢来。','Hǎo, mànmàn lái.')),
option(p('I would like to talk with you.','我想跟你聊聊天。','Wǒ xiǎng gēn nǐ liáoliao tiān.'),p('Of course. I have time to listen.','当然，我有时间听你说。','Dāngrán, wǒ yǒu shíjiān tīng nǐ shuō.'))]},
{id:'friends',title:'Make plans together',roles:['friend','classmate','colleague'],opening:p('What would you like to do together?','你想和我一起做什么？','Nǐ xiǎng hé wǒ yìqǐ zuò shénme?'),branches:[
option(p('Let’s go for a walk.','我们去散步吧。','Wǒmen qù sànbù ba.'),p('Sounds good. When are you free?','听起来不错。你什么时候有空？','Tīng qǐlai búcuò. Nǐ shénme shíhou yǒu kòng?')),
option(p('Let’s play a game.','我们一起玩游戏吧。','Wǒmen yìqǐ wán yóuxì ba.'),p('That could be fun. When shall we meet?','应该很有趣。我们什么时候见面？','Yīnggāi hěn yǒuqù. Wǒmen shénme shíhou jiànmiàn?'))],choices:[
option(p('Is tomorrow okay?','明天可以吗？','Míngtiān kěyǐ ma?'),p('Tomorrow works in this practice plan.','那就先说明天吧。','Nà jiù xiān shuō míngtiān ba.')),
option(p('Let’s decide another time.','我们改天再决定吧。','Wǒmen gǎitiān zài juédìng ba.'),p('No problem. We can talk later.','没问题，我们以后再聊。','Méi wèntí, wǒmen yǐhòu zài liáo.'))]},
{id:'partner',title:'Talk about the weekend',roles:['partner','spouse'],opening:p('How would you like to spend the weekend?','你想怎么过周末？','Nǐ xiǎng zěnme guò zhōumò?'),branches:[
option(p('I want to eat together.','我想一起吃饭。','Wǒ xiǎng yìqǐ chīfàn.'),p('What kind of food do you like?','你喜欢吃什么？','Nǐ xǐhuan chī shénme?')),
option(p('I want a quiet day at home.','我想在家安静地过一天。','Wǒ xiǎng zài jiā ānjìng de guò yì tiān.'),p('That sounds relaxing. What would you like to eat?','听起来很放松。你想吃什么？','Tīng qǐlai hěn fàngsōng. Nǐ xiǎng chī shénme?'))],choices:[
option(p('How about noodles?','吃面条怎么样？','Chī miàntiáo zěnmeyàng?'),p('Noodles sound good.','面条不错。','Miàntiáo búcuò.')),
option(p('You can choose.','你来选吧。','Nǐ lái xuǎn ba.'),p('Okay, let’s think about it together.','好，我们一起想想吧。','Hǎo, wǒmen yìqǐ xiǎngxiang ba.'))]},
{id:'school',title:'Practice studying together',roles:['classmate','friend'],opening:p('What would you like to study?','你想学习什么？','Nǐ xiǎng xuéxí shénme?'),branches:[
option(p('I want to practice Mandarin.','我想练习中文。','Wǒ xiǎng liànxí Zhōngwén.'),p('Great. How would you like to practice?','太好了。你想怎么练习？','Tài hǎo le. Nǐ xiǎng zěnme liànxí?')),
option(p('I want to review math.','我想复习数学。','Wǒ xiǎng fùxí shùxué.'),p('Okay. How shall we study?','好，我们怎么学呢？','Hǎo, wǒmen zěnme xué ne?'))],choices:[
option(p('Let’s read a book.','我们看书吧。','Wǒmen kàn shū ba.'),p('Good idea.','好主意。','Hǎo zhǔyi.')),
option(p('Let’s ask each other questions.','我们互相提问吧。','Wǒmen hùxiāng tíwèn ba.'),p('Okay, you can go first.','好，你先来。','Hǎo, nǐ xiān lái.'))]},
{id:'work',title:'Discuss a task',roles:['colleague','friend'],opening:p('How should we organize this task?','我们怎么安排这个任务？','Wǒmen zěnme ānpái zhè ge rènwu?'),branches:[
option(p('Let’s make a plan first.','我们先制定计划吧。','Wǒmen xiān zhìdìng jìhuà ba.'),p('Okay. What is the next step?','好，下一步是什么？','Hǎo, xià yí bù shì shénme?')),
option(p('Let’s check the details first.','我们先核对细节吧。','Wǒmen xiān héduì xìjié ba.'),p('Good. How should we divide the work?','好。我们怎么分工？','Hǎo. Wǒmen zěnme fēngōng?'))],choices:[
option(p('I can write a list.','我可以写一份清单。','Wǒ kěyǐ xiě yí fèn qīngdān.'),p('Thank you. That will be useful.','谢谢，这会很有用。','Xièxie, zhè huì hěn yǒuyòng.')),
option(p('Let’s discuss it together.','我们一起讨论吧。','Wǒmen yìqǐ tǎolùn ba.'),p('Okay, I will listen to your ideas.','好，我听听你的想法。','Hǎo, wǒ tīngting nǐ de xiǎngfǎ.'))]},
{id:'trust',title:'Listen and reconnect',roles:['parent','child','relative','sibling','grandparent','friend','partner','spouse','classmate','colleague','ex'],opening:p('Can we talk for a moment?','我们可以聊一会儿吗？','Wǒmen kěyǐ liáo yíhuìr ma?'),branches:[
option(p('Of course. I would like to listen.','当然，我愿意听。','Dāngrán, wǒ yuànyì tīng.'),p('Thank you. Can we speak calmly?','谢谢，我们可以慢慢说吗？','Xièxie, wǒmen kěyǐ mànmàn shuō ma?')),
option(p('I need a little time.','我需要一点时间。','Wǒ xūyào yìdiǎn shíjiān.'),p('I understand. How would you like to continue?','我明白。你想怎么继续？','Wǒ míngbai. Nǐ xiǎng zěnme jìxù?'))],choices:[
option(p('Let’s listen to each other.','我们互相听听对方的想法吧。','Wǒmen hùxiāng tīngting duìfāng de xiǎngfǎ ba.'),p('Okay, let’s try.','好，我们试试吧。','Hǎo, wǒmen shìshi ba.')),
option(p('Let’s talk another day.','我们改天再聊吧。','Wǒmen gǎitiān zài liáo ba.'),p('Okay, I respect your choice.','好，我尊重你的选择。','Hǎo, wǒ zūnzhòng nǐ de xuǎnzé.'))]}
]);
const tone={
 supportive:p('Take your time.','慢慢来。','Mànmàn lái.'),
 cautious:p('Let’s think about it carefully.','我们仔细想想吧。','Wǒmen zǐxì xiǎngxiang ba.'),
 independent:p('You can decide for yourself.','你可以自己决定。','Nǐ kěyǐ zìjǐ juédìng.'),
 driven:p('Let’s take it one step at a time.','我们一步一步来吧。','Wǒmen yí bù yí bù lái ba.'),
 competitive:p('Let’s do our best.','我们尽力吧。','Wǒmen jìnlì ba.'),
 creative:p('Maybe we can try something different.','也许我们可以试试别的方法。','Yěxǔ wǒmen kěyǐ shìshi bié de fāngfǎ.')
};
const tension=p('Let’s keep this conversation respectful.','我们互相尊重，好好说吧。','Wǒmen hùxiāng zūnzhòng, hǎohǎo shuō ba.');
const recall=p('We practiced this conversation before. Let’s try again.','我们以前练习过这段对话。再试试吧。','Wǒmen yǐqián liànxí guo zhè duàn duìhuà. Zài shìshi ba.');
const repeat={
 '0:0':p('Last time you chose the first reply in both steps. You can try another reply today.','上次你两次都选了第一个回答。今天可以试试别的回答。','Shàng cì nǐ liǎng cì dōu xuǎn le dì yí ge huídá. Jīntiān kěyǐ shìshi bié de huídá.'),
 '0:1':p('Last time you chose the first reply, then the second. Try a different reply if you like.','上次你先选了第一个回答，然后选了第二个。你也可以试试别的回答。','Shàng cì nǐ xiān xuǎn le dì yí ge huídá, ránhòu xuǎn le dì èr ge. Nǐ yě kěyǐ shìshi bié de huídá.'),
 '1:0':p('Last time you chose the second reply, then the first. Try a different reply if you like.','上次你先选了第二个回答，然后选了第一个。你也可以试试别的回答。','Shàng cì nǐ xiān xuǎn le dì èr ge huídá, ránhòu xuǎn le dì yí ge. Nǐ yě kěyǐ shìshi bié de huídá.'),
 '1:1':p('Last time you chose the second reply in both steps. You can try another reply today.','上次你两次都选了第二个回答。今天可以试试别的回答。','Shàng cì nǐ liǎng cì dōu xuǎn le dì èr ge huídá. Jīntiān kěyǐ shìshi bié de huídá.')
};
const roleSet=new Set(npcTopics.flatMap(t=>t.roles));
const byTopic=id=>npcTopics.find(t=>t.id===id);
const key=(life,id,topic)=>JSON.stringify([life,id,topic]);
export function npcContext(game){
 if(!game?.alive||typeof game.lifeId!=='string'||!game.lifeId.trim()||!Array.isArray(game.people))return {lifeId:null,contacts:[]};
 const contacts=game.people.filter(x=>x?.alive===true&&Number.isSafeInteger(x.id)&&typeof x.name==='string'&&x.name.trim()&&roleSet.has(x.role)&&Number.isFinite(x.age)&&x.age>=6).map(x=>({id:x.id,name:x.name,role:x.role,age:x.age,personality:String(x.world?.personality||'').toLowerCase(),trust:Number.isFinite(x.world?.trust)?x.world.trust:Number.isFinite(x.bond)?x.bond:65,rivalry:Number.isFinite(x.world?.rivalry)?x.world.rivalry:0}));
 return {lifeId:game.lifeId,age:game.age,working:!!(game.job||game.business||game.profession),contacts};
}
export function topicsFor(context,contact){
 if(!context?.lifeId||!contact)return [];
 return npcTopics.filter(t=>t.roles.includes(contact.role)&&(t.id!=='school'||(context.age>=6&&context.age<18&&contact.age<18))&&(t.id!=='work'||(context.age>=18&&context.working&&contact.age>=18))&&(t.id!=='partner'||context.age>=18)).sort((a,b)=>((contact.trust<=30||contact.rivalry>=60)&&b.id==='trust'?1:0)-((contact.trust<=30||contact.rivalry>=60)&&a.id==='trust'?1:0));
}
export function sanitizeNpcPractice(raw){
 const result={};if(!raw||typeof raw!=='object'||Array.isArray(raw))return result;
 for(const [k,v] of Object.entries(raw).slice(-300)){try{const x=JSON.parse(k);if(!Array.isArray(x)||x.length!==3||typeof x[0]!=='string'||!x[0].trim()||x[0].length>240||!Number.isSafeInteger(x[1])||!byTopic(x[2])||!v||!Number.isInteger(v.count)||v.count<1||v.count>9999||![0,1].includes(v.branch)||![0,1].includes(v.choice))continue;result[key(...x)]={count:v.count,branch:v.branch,choice:v.choice};}catch{}}
 return result;
}
export function startNpcPractice(context,id,topic,memories={}){
 const contact=context?.contacts?.find(x=>x.id===id),t=topicsFor(context,contact).find(x=>x.id===topic);if(!t)return null;
 const record=sanitizeNpcPractice(memories)[key(context.lifeId,id,topic)];
 return {lifeId:context.lifeId,contact:{...contact},topic,branch:null,choice:null,record:record||null};
}
export function npcPracticeView(s){
 const t=byTopic(s?.topic);if(!t||!s.contact||!t.roles.includes(s.contact.role))return null;
 const speaker=s.contact.name,lines=[],b=t.branches[s.branch],end=t.choices[s.choice];
 const add=(phrase,player=false)=>lines.push({...phrase,speaker:player?'You':speaker,player});
 if(s.record){add(recall);add(repeat[s.record.branch+':'+s.record.choice]);}
 if(s.contact.trust<=30||s.contact.rivalry>=60)add(tension);else if(Object.hasOwn(tone,s.contact.personality))add(tone[s.contact.personality]);
 add(t.opening);if(b){add(b.reply,true);add(b.followup);}if(b&&end){add(end.reply,true);add(end.followup);}
 return {title:t.title,transcript:lines,options:b&&end?[]:(b?t.choices:t.branches).map(x=>x.reply),complete:!!(b&&end)};
}
export function replyNpcPractice(s,i){const v=npcPracticeView(s);if(!v||v.complete||![0,1].includes(i))return s;return s.branch===null?{...s,branch:i}:{...s,choice:i};}
export function recordNpcPractice(raw,s,context){
 const clean=sanitizeNpcPractice(raw),contact=context?.contacts?.find(x=>x.id===s?.contact?.id);if(!s||context?.lifeId!==s.lifeId||!contact||contact.name!==s.contact.name||!topicsFor(context,contact).some(t=>t.id===s.topic)||!npcPracticeView(s)?.complete)return clean;
 const k=key(s.lifeId,contact.id,s.topic),count=Math.min(9999,(clean[k]?.count||0)+1);delete clean[k];clean[k]={count,branch:s.branch,choice:s.choice};return sanitizeNpcPractice(clean);
}
