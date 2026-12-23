import React,{useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import {useMandarin} from './MandarinLearning';
import {journalLearning,journalChoiceLearning,journalMilestoneLearning} from './journal.mjs';
export function MandarinJournalMemory({entry,dark=false}){
 const learn=useMandarin(),[pinyin,setPinyin]=useState(false),[english,setEnglish]=useState(false);if(!learn)return null;
 const full=journalLearning(entry),choice=journalChoiceLearning(entry),memory=full||choice||journalMilestoneLearning(entry);if(!memory)return null;
 const beginner=learn.prefs.level==='beginner',elementary=learn.prefs.level==='elementary',accent=dark?'#D0F3A1':'#176346',muted=dark?'#B9CBCA':'#53645D';
 const toggle=(label,access,onPress,selected)=><Pressable accessibilityRole="button" accessibilityLabel={access} accessibilityState={{selected}} onPress={onPress} style={{minHeight:44,justifyContent:'center',paddingHorizontal:6}}><Text style={{color:accent,fontSize:12,fontWeight:'700'}}>{label}</Text></Pressable>;
 return <View testID="mandarin-journal-memory" style={{gap:2,paddingVertical:3}}>{!full?<Text style={{fontSize:11,color:muted}}>{choice?'Your recorded choice · 你的选择':'From this milestone · 人生记忆'}</Text>:null}<Text style={{fontSize:15,lineHeight:22,color:accent}}>{memory.hanzi}</Text>{beginner||elementary||pinyin?<Text testID="memory-pinyin" style={{fontSize:12,lineHeight:18,color:muted}}>{memory.pinyin}</Text>:null}{!beginner&&(elementary||english)?<Text testID="memory-english" style={{fontSize:14,lineHeight:20,color:muted}}>{memory.english}</Text>:null}<View style={{flexDirection:'row',alignItems:'center',flexWrap:'wrap',gap:5}}>{!beginner&&!elementary?toggle(pinyin?'Pinyin ✓':'Pinyin ＋',pinyin?'Hide memory Pinyin':'Show memory Pinyin',()=>setPinyin(v=>!v),pinyin):null}{!beginner&&!elementary?toggle(english?'English ✓':'English ＋',english?'Hide memory English':'Show memory English',()=>setEnglish(v=>!v),english):null}{toggle('Listen','Listen to Mandarin memory',()=>learn.listenChoices([{phrase:memory}],dark,'memory'),false)}</View></View>;
}

