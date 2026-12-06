const clamp=n=>Math.max(0,Math.min(100,Math.round(n)));
const option=(label,hanzi,pinyin,trust,rivalry,visibility,respect,stat,delta,outcome,callback)=>({label,hanzi,pinyin,trust,rivalry,visibility,respect,stat,delta,outcome,callback});
export const schoolDilemmas=[
 {id:'playground',min:6,max:9,delay:3,title:'The last player picked',prompt:'At lunchtime, the teams are nearly full. {name} is the last classmate waiting to play. My team is already strong, but there is room for one more person.',hanzi:'午休时，各队差不多都满了。{name} 是最后一个还在等着参加游戏的同学。我的队伍已经很强，但还能加一个人。',pinyin:'Wǔxiū shí, gè duì chàbuduō dōu mǎn le. {name} shì zuìhòu yí ge hái zài děngzhe cānjiā yóuxì de tóngxué. Wǒ de duìwu yǐjīng hěn qiáng, dàn hái néng jiā yí ge rén.',options:[
 option('Invite them onto my team','邀请对方加入我的队伍','Yāoqǐng duìfāng jiārù wǒ de duìwu',12,-6,1,4,'kindness',4,'I invited {name} to join our team.','{name} remembers being invited when they were the last one waiting.'),
 option('Suggest changing the teams','建议重新分队','Jiànyì chóngxīn fēnduì',5,-2,3,3,'confidence',3,'I suggested rearranging the teams so everyone had a chance.','{name} remembers that I suggested changing the teams.'),
 option('Keep my team as it is','保持原来的队伍','Bǎochí yuánlái de duìwu',-5,5,2,-3,'stress',-1,'I kept my team unchanged. {name} was still waiting when we started.','{name} remembers being left waiting at the playground.')]},
 {id:'project-credit',min:10,max:12,delay:3,title:'Whose idea was it?',prompt:'During a classroom project, {name} suggests a clever solution. The teacher praises me for our work and asks how I came up with the idea.',hanzi:'课堂项目中，{name} 想出了一个巧妙的办法。老师表扬了我，并问我是怎么想到这个办法的。',pinyin:'Kètáng xiàngmù zhōng, {name} xiǎng chū le yí ge qiǎomiào de bànfǎ. Lǎoshī biǎoyáng le wǒ, bìng wèn wǒ shì zěnme xiǎng dào zhè ge bànfǎ de.',options:[
 option('Give my classmate the credit','说明是同学的主意','Shuōmíng shì tóngxué de zhǔyi',13,-5,0,6,'kindness',4,'I told the teacher that {name} came up with the idea.','{name} remembers that I gave them credit for the project.'),
 option('Explain how we worked together','解释我们是怎样合作的','Jiěshì wǒmen shì zěnyàng hézuò de',7,-2,2,4,'knowledge',3,'I explained how we worked together and acknowledged their idea.','{name} remembers our shared classroom project.'),
 option('Accept the praise without explaining','接受表扬，不作解释','Jiēshòu biǎoyáng, bú zuò jiěshì',-12,9,6,-5,'confidence',2,'I accepted the praise without mentioning {name}.','{name} remembers that their contribution went unmentioned.')]},
 {id:'group-message',min:13,max:15,delay:3,title:'The group chat rumor',prompt:'After school, someone shares an embarrassing rumor about {name} in a group chat. I have no idea whether it is true, but people are waiting for my reaction.',hanzi:'放学后，有人在群聊里传播关于 {name} 的尴尬传闻。我不知道是不是真的，但大家都在等我的反应。',pinyin:'Fàngxué hòu, yǒurén zài qúnliáo li chuánbō guānyú {name} de gāngà chuánwén. Wǒ bù zhīdào shì bu shì zhēn de, dàn dàjiā dōu zài děng wǒ de fǎnyìng.',options:[
 option('Ask everyone to stop spreading it','请大家不要再传播','Qǐng dàjiā bú yào zài chuánbō',10,-5,-2,6,'stress',3,'I asked the group to stop sharing the rumor.','{name} remembers that I spoke up in the group chat.'),
 option('Check on my classmate privately','私下关心那位同学','Sīxià guānxīn nà wèi tóngxué',12,-4,0,3,'kindness',3,'I checked in with {name} privately instead of replying to the group.','{name} remembers that I checked on them privately.'),
 option('Stay out of the conversation','不参与讨论','Bù cānyù tǎolùn',0,0,0,0,'stress',-2,'I stayed out of the conversation and did not pass the rumor on.','{name} remembers the rumor that circulated at school.')]},
 {id:'graduation-promise',min:16,max:18,delay:3,title:'A promise after school',prompt:'As our school years draw toward an end, {name} asks if we will keep in touch when our schedules and plans change. I know that making a promise is easier than keeping one.',hanzi:'校园时光快要结束了。{name} 问我，以后大家的时间和计划变了，我们还会不会保持联系。我知道，许下承诺比遵守承诺容易。',pinyin:'Xiàoyuán shíguāng kuài yào jiéshù le. {name} wèn wǒ, yǐhòu dàjiā de shíjiān hé jìhuà biàn le, wǒmen hái huì bu huì bǎochí liánxì. Wǒ zhīdào, xǔ xià chéngnuò bǐ zūnshǒu chéngnuò róngyì.',options:[
 option('Promise to make time for each other','承诺抽时间见面','Chéngnuò chōu shíjiān jiànmiàn',9,-4,0,3,'happiness',3,'I promised {name} that I would make time to stay in touch.','{name} remembers my promise to make time for our friendship.'),
 option('Be honest that life may get busy','坦诚地说以后可能很忙','Tǎnchéng de shuō yǐhòu kěnéng hěn máng',4,-2,0,3,'confidence',2,'I told {name} that I wanted to stay in touch, but could not promise how often.','{name} remembers our honest conversation about the future.'),
 option('Avoid making a promise','不作承诺','Bú zuò chéngnuò',-5,3,0,0,'stress',-2,'I avoided making a promise about the future.','{name} remembers that we never made plans to stay in touch.')]}
];
const defs=new Map(schoolDilemmas.map(d=>[d.id,d]));
const fill=(str,p)=>str.replaceAll('{name}',p.name);
const prefix='scene:start:school-social:';
const records=q=>q.dilemmas||[];
const responses=[
 {label:'Make time to talk',hanzi:'抽时间聊一聊',pinyin:'Chōu shíjiān liáo yi liáo',trust:10,rivalry:-7,respect:3,outcome:'I made time to talk with {name} about the old memory.'},
 {label:'Keep the conversation brief',hanzi:'简单聊几句',pinyin:'Jiǎndān liáo jǐ jù',trust:2,rivalry:-1,respect:0,outcome:'I exchanged a few words with {name}, without revisiting the whole story.'},
 {label:'Leave the past alone',hanzi:'不再提起过去',pinyin:'Bú zài tíqǐ guòqù',trust:-4,rivalry:3,respect:0,outcome:'I decided not to revisit that part of my school life with {name}.'}
];
export function peerDilemmaView(s,q,p){
 const rows=records(q),active=rows.filter(r=>r.peerId===p.id&&r.status==='waiting'&&r.dueAge<=s.age&&s.age<=r.dueAge+6).sort((a,b)=>a.dueAge-b.dueAge)[0];
 const d=active?defs.get(active.id):schoolDilemmas.find(x=>s.age>=x.min&&s.age<=x.max&&!rows.some(r=>r.id===x.id));
 if(!d)return null;
 const options=active?responses:d.options,kind=active?'memory':'dilemma';
 return {id:d.id,title:active?'An old school memory returns':d.title,prompt:active?fill(d.options[active.choice].callback,p):fill(d.prompt,p),hanzi:active?'以前的校园回忆又浮现了。':fill(d.hanzi,p),pinyin:active?'Yǐqián de xiàoyuán huíyì yòu fúxiàn le.':fill(d.pinyin,p),followup:!!active,options:options.map((o,i)=>({id:prefix+kind+':'+d.id+':'+i+':'+p.id,label:o.label,hanzi:o.hanzi,pinyin:o.pinyin})),originAge:active?.age??null};
}
export function dilemmaCommands(s,q,peers){
 return peers.flatMap(p=>{const v=peerDilemmaView(s,q,p);return v?v.options.map(o=>({id:o.id,label:o.label,detail:v.title+' · one activity',enabled:s.actions>0&&q.last[p.id]!==s.age})):[];});
}
export function applySchoolDilemma(s,q,peers,id,ctx){
 const [, , ,kind,scene,index,peerId]=id.split(':'),p=peers.find(x=>x.id===peerId),i=Number(index),v=p&&peerDilemmaView(s,q,p);
 if(!p||!v||!v.options.some(x=>x.id===id)||!Number.isInteger(i)||q.last[p.id]===s.age)throw Error('School story unavailable.');
 const d=defs.get(scene),o=kind==='memory'?responses[i]:d.options[i],beforeTrust=p.trust,beforeRivalry=p.rivalry;
 q.dilemmas??=[];p.trust=clamp(p.trust+o.trust);p.rivalry=clamp(p.rivalry+o.rivalry);q.respect=clamp(q.respect+o.respect);q.visibility=clamp(q.visibility+(o.visibility||0));q.last[p.id]=s.age;
 if(o.stat)ctx.change(s,o.stat,o.delta);
 const narrative=fill(o.outcome,p);
 if(kind==='dilemma')q.dilemmas.push({id:scene,peerId,age:s.age,choice:i,dueAge:s.age+d.delay,status:'waiting',announced:false,trustChange:p.trust-beforeTrust,rivalryChange:p.rivalry-beforeRivalry});
 else {const row=q.dilemmas.find(r=>r.id===scene&&r.peerId===peerId&&r.status==='waiting');row.status='resolved';row.returnAge=s.age;row.response=i;row.returnTrustChange=p.trust-beforeTrust;row.returnRivalryChange=p.rivalry-beforeRivalry;}
 const text=d.title+': '+o.label+'.';q.history=[...q.history,{age:s.age,text}].slice(-24);
 ctx.add(s,text,'decision',narrative);
}
export function schoolDilemmaYear(s,q,peers,ctx){
 for(const r of records(q)){if(r.status!=='waiting')continue;if(s.age>r.dueAge+6){r.status='expired';continue;}if(s.age>=r.dueAge&&!r.announced){r.announced=true;const p=peers.find(p=>p.id===r.peerId),d=defs.get(r.id);if(p&&d){const text='I remembered my school experience with '+p.name+'. I could revisit it through my school memories.';ctx.add(s,'A school memory is ready to revisit.','story',text);}}}
}
export function validSchoolDilemmas(s,q,ids){
 if(q.dilemmas===undefined)return true;const r=q.dilemmas,integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
 return Array.isArray(r)&&r.length<=schoolDilemmas.length&&new Set(r.map(x=>x.id)).size===r.length&&r.every(x=>{
 const d=defs.get(x.id);if(!d||!ids.has(x.peerId)||!integer(x.age,d.min,Math.min(d.max,s.age))||!integer(x.choice,0,2)||x.dueAge!==x.age+d.delay||typeof x.announced!=='boolean'||!['waiting','resolved','expired'].includes(x.status)||!integer(x.trustChange,-100,100)||!integer(x.rivalryChange,-100,100))return false;
 return x.status!=='resolved'||integer(x.returnAge,x.dueAge,Math.min(s.age,x.dueAge+6))&&integer(x.response,0,2)&&integer(x.returnTrustChange,-100,100)&&integer(x.returnRivalryChange,-100,100);
 });
}
