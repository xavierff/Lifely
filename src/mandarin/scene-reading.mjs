// One language policy for authored profile scenes. Partial translations never hide necessary English.
export function sceneReading(level,{hanzi,pinyin,partial=false}={},help={}){
 const translated=typeof hanzi==='string'&&hanzi.trim().length>0;
 const advanced=['intermediate','advanced','immersion'].includes(level);
 const mandarin=!!level&&translated;
 return {mandarin,hanziFirst:mandarin&&level!=='beginner',english:!mandarin||level==='beginner'||partial||!!help.english,pinyin:mandarin&&!!pinyin&&(!advanced||!!help.pinyin),englishControl:mandarin&&level!=='beginner',pinyinControl:mandarin&&advanced&&!!pinyin};
}
