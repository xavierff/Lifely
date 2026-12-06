// One original campus decision per academic year. Reuse the degree's activity and grade budget.
const cap=n=>Math.max(0,Math.min(100,Math.round(n)));
const option=(label,hanzi,pinyin,effort,trust,stats,outcome)=>({label,hanzi,pinyin,effort,trust,stats,outcome});
export const campusStories=[
 {title:'The first group project',prompt:'After a lecture, a classmate named {peer} asks me to join a group project. I could share the workload, take responsibility for the technical part, or protect my own study time.',hanzi:'下课后，一位叫 {peer} 的同学邀请我参加小组项目。我可以分担工作、负责技术部分，或者留出自己的学习时间。',pinyin:'Xiàkè hòu, yí wèi jiào {peer} de tóngxué yāoqǐng wǒ cānjiā xiǎozǔ xiàngmù. Wǒ kěyǐ fēndān gōngzuò, fùzé jìshù bùfen, huòzhě liúchū zìjǐ de xuéxí shíjiān.',options:[
 option('Share the work and organize the group','分担工作，组织小组','Fēndān gōngzuò, zǔzhī xiǎozǔ',6,9,{social:3,stress:2},'I organized the group with {peer} and helped everyone divide the work.'),
 option('Take the difficult part of the project','负责项目中困难的部分','Fùzé xiàngmù zhōng kùnnan de bùfen',12,3,{knowledge:3,stress:5},'I took responsibility for the difficult part of our project.'),
 option('Keep time for my own studies','留出时间自己学习','Liúchū shíjiān zìjǐ xuéxí',4,-2,{stress:-3,confidence:1},'I chose to protect my own study time and turned down the invitation.')]},
 {title:'The campus competition',prompt:'A campus competition needs a team. {peer} asks if I want to enter. Preparing will take time away from my regular classes.',hanzi:'校园比赛需要组队。{peer} 问我要不要参加。准备比赛会占用平时上课的时间。',pinyin:'Xiàoyuán bǐsài xūyào zǔduì. {peer} wèn wǒ yào bu yào cānjiā. Zhǔnbèi bǐsài huì zhànyòng píngshí shàngkè de shíjiān.',options:[
 option('Enter together and divide preparation','一起参赛，分工准备','Yìqǐ cānsài, fēngōng zhǔnbèi',7,8,{confidence:4,stress:4},'I entered the competition with {peer} and shared the preparation.'),
 option('Focus on the academic challenge','专注于学术挑战','Zhuānzhù yú xuéshù tiǎozhàn',12,2,{knowledge:3,stress:4},'I concentrated on preparing the academic part of the challenge.'),
 option('Support my classmate without entering','不参赛，但支持同学','Bù cānsài, dàn zhīchí tóngxué',3,4,{happiness:3,stress:-2},'I encouraged {peer} without taking on the competition myself.')]},
 {title:'Two deadlines',prompt:'An important assignment and a campus event fall in the same week. {peer} is organizing the event and asks for help. I have to decide how to use my limited time.',hanzi:'一项重要作业和校园活动安排在同一周。{peer} 正在组织活动，并请我帮忙。我必须决定如何利用有限的时间。',pinyin:'Yí xiàng zhòngyào zuòyè hé xiàoyuán huódòng ānpái zài tóng yì zhōu. {peer} zhèngzài zǔzhī huódòng, bìng qǐng wǒ bāngmáng. Wǒ bìxū juédìng rúhé lìyòng yǒuxiàn de shíjiān.',options:[
 option('Offer a smaller amount of help','提供有限的帮助','Tígōng yǒuxiàn de bāngzhù',7,5,{confidence:2,stress:1},'I agreed to help {peer} with a smaller part of the event.'),
 option('Prioritize the assignment','优先完成作业','Yōuxiān wánchéng zuòyè',12,-2,{knowledge:4,stress:3},'I prioritized the assignment and explained that I could not help this time.'),
 option('Make the campus event my priority','优先参加校园活动','Yōuxiān cānjiā xiàoyuán huódòng',0,11,{social:5,happiness:4,stress:2},'I gave my time to the campus event with {peer}, leaving less time for coursework.')]},
 {title:'The final semester',prompt:'Graduation is approaching. {peer} suggests that we prepare for our final assessment together and talk about what comes next. I want to finish well without forgetting the people I met here.',hanzi:'毕业临近了。{peer} 建议我们一起准备最后的考核，并谈谈未来的计划。我想顺利完成学业，也不想忘记在这里认识的人。',pinyin:'Bìyè línjìn le. {peer} jiànyì wǒmen yìqǐ zhǔnbèi zuìhòu de kǎohé, bìng tántan wèilái de jìhuà. Wǒ xiǎng shùnlì wánchéng xuéyè, yě bù xiǎng wàngjì zài zhèlǐ rènshi de rén.',options:[
 option('Prepare together and discuss the future','一起准备，讨论未来','Yìqǐ zhǔnbèi, tǎolùn wèilái',8,10,{confidence:3,social:3},'I prepared with {peer} and talked about our plans after graduation.'),
 option('Concentrate on earning the best grade','专心争取最好的成绩','Zhuānxīn zhēngqǔ zuì hǎo de chéngjì',12,1,{knowledge:4,stress:5},'I concentrated on the final assessment and gave it my full attention.'),
 option('Make time to say goodbye properly','抽时间好好道别','Chōu shíjiān hǎohāo dàobié',2,12,{happiness:5,stress:-3},'I made time for a proper goodbye with {peer} before graduation.')]}
];
const names=['Avery','Riley','Jordan','Noor','Kai','Morgan','Sam','Jamie'];
const peerName=s=>{let h=0;for(const c of String(s.lifeId||s.name))h=(Math.imul(h,31)+c.charCodeAt(0))>>>0;return names[h%names.length];};
const fill=(str,name)=>str.replaceAll('{peer}',name);
export function campusView(s){
 const q=s.universityLife;if(!q)return null;const year=q.grades.length,peer=q.campus?.peer||peerName(s),d=q.status==='studying'?campusStories[year]:null;
 const memories=q.campus?.records||[];
 return {peer,trust:q.campus?.trust??50,memories,scene:d&&!memories.some(r=>r.year===year)?{year,title:d.title,prompt:fill(d.prompt,peer),hanzi:fill(d.hanzi,peer),pinyin:fill(d.pinyin,peer),options:d.options.map((o,i)=>({id:'university:story:'+year+':'+i,label:o.label,hanzi:o.hanzi,pinyin:o.pinyin}))}:null};
}
export function campusCommands(s){const q=s.universityLife,v=campusView(s);return v?.scene?v.scene.options.map(o=>({id:o.id,label:o.label,detail:v.scene.title+' · one academic activity',enabled:s.actions>0&&q.lastActionAge!==s.age})):[];}
export function campusAct(s,id,ctx){
 const q=s.universityLife,v=campusView(s),[, ,year,index]=id.split(':'),i=Number(index),d=campusStories[Number(year)];
 if(!v?.scene?.options.some(o=>o.id===id)||!d||!Number.isInteger(i)||q.lastActionAge===s.age)throw Error('Campus story unavailable.');
 const o=d.options[i],c=q.campus??={peer:v.peer,trust:50,records:[]},before=c.trust;
 c.trust=cap(c.trust+o.trust);q.lastActionAge=s.age;q.effort=12===o.effort?12:0;
 // Partial preparation contributes to the grade separately from the legacy focus effort.
 for(const [stat,value] of Object.entries(o.stats))ctx.change(s,stat,value);
 const narrative=fill(o.outcome,c.peer);c.records.push({year:Number(year),age:s.age,choice:i,effort:o.effort,trustChange:c.trust-before});
 ctx.add(s,d.title+': '+o.label+'.','decision',narrative);
}
export function campusGradeEffort(q){const r=q.campus?.records.find(x=>x.year===q.grades.length);return r?r.effort:q.effort;}
export function validateCampus(q){
 const c=q.campus;if(c===undefined)return true;const int=(n,a,b)=>Number.isInteger(n)&&n>=a&&n<=b;
 return !!c&&names.includes(c.peer)&&int(c.trust,0,100)&&Array.isArray(c.records)&&c.records.length<=4&&new Set(c.records.map(r=>r.year)).size===c.records.length&&c.records.every(r=>int(r.year,0,Math.min(3,q.grades.length))&&r.age===q.startAge+r.year&&int(r.choice,0,2)&&r.effort===campusStories[r.year].options[r.choice].effort&&int(r.trustChange,-100,100));
}
