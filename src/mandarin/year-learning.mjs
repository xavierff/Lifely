// Original, age-appropriate practice examples. These are not claims about simulated events.
const topics=[
 ['Family','家人',['family','mother','father'],'I love my family.','我|爱|我的|家人','Wǒ|ài|wǒ de|jiārén'],
 ['Play','玩耍',['toy','play','friend'],'I like playing.','我|喜欢|玩','Wǒ|xǐhuan|wán'],
 ['Food','食物',['food','water','meal'],'I want to drink water.','我|想|喝|水','Wǒ|xiǎng|hē|shuǐ'],
 ['Home','家',['home','family','rest'],'I am at home.','我|在|家','Wǒ|zài|jiā'],
 ['Books','读书',['book','study','teacher'],'I like reading books.','我|喜欢|看书','Wǒ|xǐhuan|kàn shū'],
 ['Friends','朋友',['friend','play','toy'],'I want to play with friends.','我|想|跟|朋友|一起|玩','Wǒ|xiǎng|gēn|péngyou|yìqǐ|wán'],
 ['School','学校',['school','teacher','student'],'I go to school.','我|去|上学','Wǒ|qù|shàngxué'],
 ['Homework','作业',['homework','study','book'],'I do homework at home.','我|在家|做|作业','Wǒ|zài jiā|zuò|zuòyè'],
 ['Classmates','同学',['friend','student','school'],'I study with my friends.','我|跟|朋友|一起|学习','Wǒ|gēn|péngyou|yìqǐ|xuéxí'],
 ['Exams','考试',['exam','study','teacher'],'I need to prepare for the exam.','我|需要|准备|考试','Wǒ|xūyào|zhǔnbèi|kǎoshì'],
 ['Future studies','升学',['university','study','exam'],'I want to go to university.','我|想|上|大学','Wǒ|xiǎng|shàng|dàxué'],
 ['Work','工作',['work','salary','colleague'],'I want to find a job.','我|想|找|一份|工作','Wǒ|xiǎng|zhǎo|yí fèn|gōngzuò'],
 ['Money','理财',['money','savings','salary'],'I want to save some money.','我|想|存|一点儿|钱','Wǒ|xiǎng|cún|yìdiǎnr|qián'],
 ['Travel','旅行',['travel','ticket','friend'],'I want to travel with friends.','我|想|和|朋友|一起|旅行','Wǒ|xiǎng|hé|péngyou|yìqǐ|lǚxíng'],
 ['Health','健康',['health','exercise','doctor'],'Exercise is good for health.','锻炼|对|健康|有好处','Duànliàn|duì|jiànkāng|yǒu hǎochu'],
 ['Family time','家庭生活',['family','home','meal'],'I want to eat with my family.','我|想|和|家人|一起|吃饭','Wǒ|xiǎng|hé|jiārén|yìqǐ|chīfàn'],
 ['Retirement','退休',['retire','rest','garden'],'After retirement, I want to rest more.','退休|以后|我|想|多|休息','Tuìxiū|yǐhòu|wǒ|xiǎng|duō|xiūxi']
];
export const yearSentences=Object.freeze(topics.map(([label,zh,ids,english,h,p],i)=>{
 const hanzi=h.split('|'),pinyin=p.split('|');
 return {id:'life-year-'+i,label,zh,wordIds:ids,english,hanzi:hanzi.join('')+'。',pinyin:pinyin.join(' ')+'.',parts:hanzi.map((x,j)=>({hanzi:x,pinyin:pinyin[j]})),level:'beginner',tip:'Practice this age-appropriate example; it is not a recorded life event.'};
}));
export function yearTopic(age=0){
 const a=Number.isFinite(age)?Math.max(0,Math.floor(age)):0;
 const index=a<6?a:a<12?6+(a-6)%3:a<18?8+(a-11)%3:a<65?11+(a-18)%5:14+(a-65)%3;
 return yearSentences[index];
}
export function currentYearEntries(history=[],age){
 return (Array.isArray(history)?history:[]).filter(h=>h?.age===age&&h.presentation!=='redundant').slice().reverse();
}
export function yearAgePhrase(age){
 if(!Number.isInteger(age)||age<0||age>110)return null;
 const digits=['líng','yī','èr','sān','sì','wǔ','liù','qī','bā','jiǔ'];
 const number=age<10?digits[age]:age<100?(age<20?'':digits[Math.floor(age/10)]+' ')+'shí'+(age%10?' '+digits[age%10]:''):age===100?'yì bǎi':age<110?'yì bǎi líng '+digits[age%10]:'yì bǎi yī shí';
 const hanzi=age===0?'我出生了。':'我今年'+age+'岁。';
 return {hanzi,english:age===0?'I was born.':'I am '+age+' years old.',pinyin:age===0?'Wǒ chūshēng le.':'Wǒ jīnnián '+number+' suì.'};
}
