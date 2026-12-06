// Original personal scenes. Person IDs refer to the existing living family/friend roster.
const option=(label,hanzi,pinyin,bond,stress,happiness,outcome,recall)=>({label,hanzi,pinyin,bond,stress,happiness,outcome,recall});
export const relationshipMoments=[
 {id:'different-weekends',role:'partner',min:18,title:'Two plans for one weekend',prompt:'{name} wants a quiet weekend together, but I have been looking forward to time for my own interests. We sit down to decide what would work for both of us.',hanzi:'{name} 想一起度过一个安静的周末，但我一直期待有时间做自己喜欢的事。我们坐下来商量怎样兼顾双方的需求。',pinyin:'{name} xiǎng yìqǐ dùguò yí ge ānjìng de zhōumò, dàn wǒ yìzhí qīdài yǒu shíjiān zuò zìjǐ xǐhuan de shì. Wǒmen zuò xiàlai shāngliang zěnyàng jiāngù shuāngfāng de xūqiú.',options:[
 option('Find time for both plans','为两个计划都留出时间','Wèi liǎng ge jìhuà dōu liúchū shíjiān',8,1,3,'We agreed to leave time for both plans.','We remembered how we had balanced our weekend plans.'),
 option('Choose a quiet weekend together','选择一起安静地过周末','Xuǎnzé yìqǐ ānjìng de guò zhōumò',5,-3,2,'I chose to spend a quiet weekend with {name}.','We remembered our quiet weekend together.'),
 option('Explain that I need time for myself','解释我需要独处的时间','Jiěshì wǒ xūyào dúchǔ de shíjiān',1,-5,1,'I explained that I needed some time for myself.','We remembered talking about the importance of personal time.')]},
 {id:'friend-setback',role:'friend',min:18,title:'A difficult afternoon',prompt:'{name} tells me that something they worked hard on did not turn out as they hoped. They are not asking me to fix it, but they want someone to talk to.',hanzi:'{name} 告诉我，他们努力做的一件事没有达到预期。他们不是请我解决问题，只是想找个人聊聊。',pinyin:'{name} gàosu wǒ, tāmen nǔlì zuò de yí jiàn shì méiyǒu dádào yùqī. Tāmen bú shì qǐng wǒ jiějué wèntí, zhǐshì xiǎng zhǎo ge rén liáoliao.',options:[
 option('Listen without trying to fix everything','认真倾听，不急着解决问题','Rènzhēn qīngtīng, bù jízhe jiějué wèntí',9,1,2,'I listened to {name} and let them explain how they felt.','{name} remembered that I had listened during a difficult afternoon.'),
 option('Ask if practical help would be welcome','问对方是否需要实际帮助','Wèn duìfāng shìfǒu xūyào shíjì bāngzhù',6,2,1,'I asked {name} what kind of help would actually be useful.','{name} remembered our conversation about practical help.'),
 option('Be honest that I cannot talk for long today','坦诚地说今天不能聊太久','Tǎnchéng de shuō jīntiān bù néng liáo tài jiǔ',-2,-2,0,'I told {name} I could not talk for long today.','{name} remembered that our conversation had been brief.')]},
 {id:'child-project',role:'child',min:3,max:17,title:'A project of their own',prompt:'{name} shows me a project they want to try. It looks ambitious for their age. I can encourage them, offer structure, or give them room to explore.',hanzi:'{name} 给我看了一个想尝试的项目。对他们这个年龄来说，这个项目似乎很有挑战。我可以鼓励他们、提供指导，或者让他们自己探索。',pinyin:'{name} gěi wǒ kàn le yí ge xiǎng chángshì de xiàngmù. Duì tāmen zhège niánlíng lái shuō, zhège xiàngmù sìhū hěn yǒu tiǎozhàn. Wǒ kěyǐ gǔlì tāmen, tígōng zhǐdǎo, huòzhě ràng tāmen zìjǐ tànsuǒ.',options:[
 option('Encourage their enthusiasm','鼓励他们的热情','Gǔlì tāmen de rèqíng',8,1,3,'I encouraged {name} to explore the project.','{name} remembered that I had encouraged their enthusiasm.'),
 option('Help them break it into small steps','帮助他们把项目分成小步骤','Bāngzhù tāmen bǎ xiàngmù fēn chéng xiǎo bùzhòu',6,2,2,'I helped {name} break the project into small steps.','{name} remembered planning the project in small steps together.'),
 option('Let them decide how to approach it','让他们自己决定怎样做','Ràng tāmen zìjǐ juédìng zěnyàng zuò',4,-1,1,'I gave {name} room to decide how to approach the project.','{name} remembered having room to explore their own ideas.')]},
 {id:'family-stories',role:'parent',min:18,title:'The story I never asked about',prompt:'During a visit, {name} mentions a time before I was born. I realize there are parts of their life I have never asked about.',hanzi:'探望时，{name} 提起了我出生以前的一段往事。我意识到，他们的人生中还有一些经历是我从未问过的。',pinyin:'Tànwàng shí, {name} tíqǐ le wǒ chūshēng yǐqián de yí duàn wǎngshì. Wǒ yìshí dào, tāmen de rénshēng zhōng hái yǒu yìxiē jīnglì shì wǒ cóngwèi wèn guo de.',options:[
 option('Ask if they would like to tell me more','问对方愿不愿意多讲一些','Wèn duìfāng yuàn bu yuànyì duō jiǎng yìxiē',9,0,3,'I asked {name} whether they wanted to share more about their earlier life.','{name} remembered our conversation about their earlier life.'),
 option('Share something about my own life too','也分享一些自己的经历','Yě fēnxiǎng yìxiē zìjǐ de jīnglì',6,0,2,'I shared an experience from my own life with {name}.','We remembered exchanging stories from our lives.'),
 option('Respect their privacy and enjoy the visit','尊重他们的隐私，享受这次探望','Zūnzhòng tāmen de yǐnsī, xiǎngshòu zhè cì tànwàng',3,-1,1,'I enjoyed the visit with {name} without asking about the past.','We remembered spending time together without needing to discuss the past.')]}
];
const byId=new Map(relationshipMoments.map(x=>[x.id,x])),fill=(s,p)=>s.replaceAll('{name}',p.name);
const follow=[
 {label:'Make time to talk about it',hanzi:'抽时间聊聊这件事',pinyin:'Chōu shíjiān liáoliao zhè jiàn shì',bond:7,stress:0,happiness:2,outcome:'I made time to talk with {name} about our shared memory.'},
 {label:'Acknowledge the memory and move on',hanzi:'回应这段回忆，然后继续生活',pinyin:'Huíyìng zhè duàn huíyì, ránhòu jìxù shēnghuó',bond:3,stress:-1,happiness:1,outcome:'I acknowledged the memory with {name} without dwelling on it.'},
 {label:'Leave the memory in the past',hanzi:'让这段回忆留在过去',pinyin:'Ràng zhè duàn huíyì liú zài guòqù',bond:0,stress:-2,happiness:0,outcome:'I chose not to revisit the memory with {name}.'}
];
export function relationshipMomentView(s,p){
 if(!s.alive||!p?.alive||s.age<18)return null;
 const rows=s.romance?.moments||[],d=relationshipMoments.find(x=>x.role===p.role);
 if(!d)return null;
 const r=rows.find(x=>x.scene===d.id&&x.personId===p.id);
 if(r){if(r.returnAge!==null||s.age<r.dueAge||s.age>r.dueAge+5)return null;
 return {title:'A shared memory returns',prompt:fill(d.options[r.choice].recall,p),hanzi:'我们又想起了以前共同经历的事情。',pinyin:'Wǒmen yòu xiǎngqǐ le yǐqián gòngtóng jīnglì de shìqing.',priorAge:r.age,options:follow.map((o,i)=>({...o,id:'romance:moment:'+p.id+':return:'+d.id+':'+i}))};}
 if(rows.length>=40||s.age>108||p.age<d.min||p.age>(d.max??110))return null;
 return {title:d.title,prompt:fill(d.prompt,p),hanzi:fill(d.hanzi,p),pinyin:fill(d.pinyin,p),priorAge:null,options:d.options.map((o,i)=>({...o,id:'romance:moment:'+p.id+':start:'+d.id+':'+i}))};
}
export function relationshipMomentReady(s,p){
 const m=s.romance,q=m?.profiles?.[p.id],h=m?.parenting?.[p.id];
 if(p.role==='partner'&&(q?.conflict||q?.proposal?.status==='engaged'||q?.lastAction===s.age))return false;
 if(p.role==='child'&&h?.lastAge===s.age)return false;
 return !(m?.moments||[]).some(r=>r.personId===p.id&&(r.age===s.age||r.returnAge===s.age));
}
export function applyRelationshipMoment(s,p,id,ctx){
 const v=relationshipMomentView(s,p),o=v?.options.find(x=>x.id===id);
 if(!o||!relationshipMomentReady(s,p))throw Error('Relationship moment unavailable.');
 const [, , ,phase,scene,idx]=id.split(':'),i=Number(idx),m=s.romance,rows=m.moments??=[],before=p.bond;
 ctx.bond(s,p,o.bond,fill(o.outcome,p));
 ctx.change(s,'stress',o.stress);ctx.change(s,'happiness',o.happiness);
 if(phase==='start')rows.push({scene,personId:p.id,age:s.age,choice:i,dueAge:s.age+2,returnAge:null,response:null,bondChange:p.bond-before});
 else{const r=rows.find(r=>r.personId===p.id&&r.scene===scene);r.returnAge=s.age;r.response=i;r.returnBondChange=p.bond-before;}
 return {description:fill(o.outcome,p),title:v.title,bondDelta:p.bond-before,phase};
}
export function validRelationshipMoments(rows){
 if(rows===undefined)return true;
 const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
 return Array.isArray(rows)&&rows.length<=40&&new Set(rows.map(r=>r.scene+':'+r.personId)).size===rows.length&&rows.every(r=>r&&byId.has(r.scene)&&int(r.personId,1,Number.MAX_SAFE_INTEGER)&&int(r.age,18,108)&&r.dueAge===r.age+2&&int(r.choice,0,2)&&int(r.bondChange,-100,100)&&(r.returnAge===null?r.response===null:int(r.returnAge,r.dueAge,Math.min(110,r.dueAge+5))&&int(r.response,0,2)&&int(r.returnBondChange,-100,100)));
}
