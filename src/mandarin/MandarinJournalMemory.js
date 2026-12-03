import React from 'react';
import {View,Text,Pressable} from 'react-native';
import {useMandarin} from './MandarinLearning';
import {journalLearning} from './journal.mjs';
export function MandarinJournalMemory({entry,dark=false}){
 const learn=useMandarin();if(!learn)return null;
 const memory=journalLearning(entry);if(!memory)return null;
 const accent=dark?'#D0F3A1':'#176346',muted=dark?'#B9CBCA':'#53645D';
 return <View testID="mandarin-journal-memory" style={{gap:4,paddingVertical:6}}><Text style={{fontSize:11,fontWeight:'800',color:accent}}>我的回忆 · Mandarin memory</Text><Text style={{fontSize:15,lineHeight:23,color:accent}}>{memory.hanzi}</Text><Text style={{fontSize:12,lineHeight:18,color:muted}}>{memory.pinyin}</Text><Pressable accessibilityRole="button" accessibilityLabel="Listen to Mandarin memory" onPress={()=>learn.listenChoices([{phrase:memory}],dark,'memory')} style={{minHeight:44,justifyContent:'center',alignSelf:'flex-start'}}><Text style={{color:accent,fontWeight:'700'}}>Listen to memory ›</Text></Pressable></View>;
}
