import React,{useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import {useMandarin} from '../mandarin/MandarinLearning';
import {sceneReading} from '../mandarin/scene-reading.mjs';
import {shellPalette} from './StoryShell';
export default function SceneLanguageChoices({scene,commands,blocked,dark,onAction,partial=false,optionPrefix='scene-option-'}){
 const learn=useMandarin(),level=learn?.prefs.level,c=shellPalette(dark);
 const key=JSON.stringify([level,scene.title,scene.prompt,scene.options.map(o=>o.id)]);
 const [englishKey,setEnglish]=useState(null),[pinyinKey,setPinyin]=useState(null);
 const help={english:englishKey===key,pinyin:pinyinKey===key},r=sceneReading(level,{...scene,partial},help);
 const optionRows=scene.options.map(o=>({o,reading:sceneReading(level,o,help)}));
 const englishControl=r.englishControl&&!partial||optionRows.some(x=>x.reading.englishControl);
 const pinyinControl=r.pinyinControl||optionRows.some(x=>x.reading.pinyinControl);
 const toggle=(label,access,selected,fn)=><Pressable accessibilityRole="button" accessibilityLabel={access} accessibilityState={{selected}} onPress={fn} style={{minHeight:44,paddingHorizontal:8,justifyContent:'center'}}><Text style={{fontSize:12,color:c.green,fontWeight:'700'}}>{label} {selected?'✓':'＋'}</Text></Pressable>;
 const en=<Text testID="scene-english" style={{fontSize:14,lineHeight:21,color:c.text}}>{scene.prompt}</Text>;
 return <View style={{gap:7}} testID="scene-language-content">
 {!r.hanziFirst&&r.english?en:null}{r.mandarin?<Text testID="scene-hanzi" style={{fontSize:15,lineHeight:22,color:c.green}}>{scene.hanzi}</Text>:null}
 {r.pinyin?<Text testID="scene-pinyin" style={{fontSize:12,lineHeight:18,color:c.muted}}>{scene.pinyin}</Text>:null}
 {r.hanziFirst&&r.english?<>{partial?<Text style={{fontSize:11,color:c.muted}}>Additional context · English</Text>:null}{en}</>:null}
 {englishControl||pinyinControl?<View testID="scene-language-controls" style={{flexDirection:'row',flexWrap:'wrap',gap:5}}>{pinyinControl?toggle('Pinyin',help.pinyin?'Hide scene Pinyin':'Show scene Pinyin',help.pinyin,()=>setPinyin(help.pinyin?null:key)):null}{englishControl?toggle('English',help.english?'Hide scene English':'Show scene English',help.english,()=>setEnglish(help.english?null:key)):null}</View>:null}
 {optionRows.map(({o,reading:a})=>{const cmd=commands.find(x=>x.id===o.id),disabled=!!blocked||!cmd?.enabled;const label=<Text style={{fontSize:14,fontWeight:'700',color:c.text}}>{o.label}</Text>;return <Pressable key={o.id} testID={optionPrefix+o.id} accessibilityRole="button" accessibilityLabel={a.english?o.label:o.hanzi} accessibilityState={{disabled}} disabled={disabled} onPress={()=>onAction(o.id)} style={{minHeight:44,padding:9,borderRadius:8,borderWidth:1,borderColor:c.line,backgroundColor:c.paper,opacity:disabled?0.5:1,gap:3}}>{!a.hanziFirst&&a.english?label:null}{a.mandarin?<Text style={{fontSize:14,fontWeight:'700',color:c.green}}>{o.hanzi}</Text>:null}{a.pinyin?<Text style={{fontSize:12,color:c.muted}}>{o.pinyin}</Text>:null}{a.hanziFirst&&a.english?label:null}</Pressable>})}
 </View>;
}
