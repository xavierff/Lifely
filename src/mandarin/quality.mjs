// Structural language checks complement, not replace, native-speaker review.
const tokens=s=>[...String(s).matchAll(/\{([^}]+)\}/g)].map(m=>m[1]).sort().join(',');
const han=s=>String(s).replace(/[^\p{Script=Han}]/gu,'');
const pinyin=s=>String(s).normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}]/gu,'');
const complete=r=>typeof r?.english==='string'&&!!r.english.trim()&&!!han(r.hanzi)&&typeof r.pinyin==='string'&&!!r.pinyin.trim()&&!han(r.pinyin);
export function languageAudit(vocabulary,lessons,sentences){
 const issues=[],vocabIds=new Set(),lessonIds=new Set(),sentenceIds=new Set();let choices=0;
 for(const w of vocabulary){if(vocabIds.has(w.id))issues.push('duplicate vocabulary '+w.id);vocabIds.add(w.id);if(!complete({...w,english:w.meaning})||!Array.isArray(w.aliases)||!w.aliases.length||w.aliases.some(a=>typeof a!=='string'||!/[a-z0-9]/i.test(a)))issues.push('invalid vocabulary '+w.id);}
 for(const l of lessons){if(lessonIds.has(l.id))issues.push('duplicate lesson '+l.id);lessonIds.add(l.id);if(l.words.some(id=>!vocabIds.has(id)))issues.push('unknown vocabulary in '+l.id);choices+=l.choices.length;for(const [i,r] of [l.story,...l.choices].entries())if(!complete(r)||tokens(r.english)!==tokens(r.hanzi)||tokens(r.english)!==tokens(r.pinyin))issues.push('invalid translation '+l.id+':'+i);}
 for(const q of sentences){if(sentenceIds.has(q.id))issues.push('duplicate sentence '+q.id);sentenceIds.add(q.id);if(!complete(q)||!q.parts?.length||q.parts.some(p=>!han(p.hanzi)||!p.pinyin?.trim())||han(q.hanzi)!==han(q.parts.map(p=>p.hanzi).join(''))||pinyin(q.pinyin)!==pinyin(q.parts.map(p=>p.pinyin).join(' ')))issues.push('sentence tile mismatch '+q.id);}
 return {vocabulary:vocabulary.length,lessons:lessons.length,choices,sentences:sentences.length,issues};
}
// Resolve known English homonyms by meaning rather than catalog order.
export function preferredAlias(alias,source){
 if(alias==='cash')return 'cash';
 if(alias==='interest rate')return 'interest-rate';
 if(alias==='pay the bill')return 'checkout';
 if(alias==='phone call')return /\b(?:make|made|making|place|placed|placing)\s+(?:a\s+|the\s+)?phone call\b/.test(source)?'call-phone':'telephone';
 if(alias==='examination'){const medical=/\b(?:medical|doctor|hospital|clinic|health|physical|patient)\b/.test(source),school=/\b(?:school|student|teacher|study|class|academic|university)\b/.test(source);return medical===school?null:medical?'medical-test':'exam';}
 return undefined;
}
