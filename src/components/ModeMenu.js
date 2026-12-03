import React,{useEffect,useState} from 'react';
import {View,Text,Pressable,ScrollView,StyleSheet,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import E from '../engine.mjs';
import {lifeSlotKey,modeStorage} from '../mandarin/learning.mjs';
import {SLOT_KEYS,validLife,personName,ageOf} from '../destinies/engine.mjs';
import {readLifeSlot} from '../save-recovery.mjs';
import {modeCards,summarizeMode,menuSummaryText} from '../content/mode-menu.mjs';
import {interfaceTokens as UI,modeHeader} from '../content/interface-tokens.mjs';
async function readSummary(id){
 try{
  if(id==='destinies'){const rows=await Promise.all(SLOT_KEYS.map(key=>readLifeSlot(AsyncStorage,key,validLife)));return summarizeMode(rows,SLOT_KEYS.length,0,personName,ageOf,g=>g.state.alive);}
  const key=await AsyncStorage.getItem(modeStorage(id).slot),preferred=Math.max(0,Math.min(2,(Number(key)||1)-1));
  const rows=await Promise.all([1,2,3].map(i=>readLifeSlot(AsyncStorage,lifeSlotKey(id,i),E.validate)));
  return summarizeMode(rows,3,preferred);
 }catch{return {error:true};}
}
export default function ModeMenu({experience,onSelect,onBack}){
 const [summaries,setSummaries]=useState({});
 useEffect(()=>{let active=true;for(const m of modeCards)readSummary(m.id).then(r=>{if(active)setSummaries(old=>({...old,[m.id]:r}));});return()=>{active=false;};},[]);
 return <SafeAreaView testID="mode-menu" style={S.safe}><StatusBar barStyle="dark-content"/><ScrollView contentContainerStyle={S.content}>
 <View style={S.hero}><Text style={S.brand}>lifely<Text style={{color:'#B8E483'}}>.</Text></Text><Text style={S.heroTitle}>Choose your life</Text><Text style={S.heroBody}>Three worlds. Independent saves. Endless possibilities.</Text></View>
 {modeCards.map(m=>{const r=summaries[m.id],p=r?.preview,current=experience===m.id;return <Pressable key={m.id} testID={'mode-card-'+m.id} accessibilityRole="button" accessibilityLabel={m.label} accessibilityHint="Open this game mode; existing saves are preserved" accessibilityState={{selected:current}} onPress={()=>onSelect(m.id)} style={[S.card,{borderColor:current?m.accent:'#D9DED5'}]}>
 <View style={S.top}><View style={[S.glyph,{backgroundColor:m.tint}]}><Text style={[S.glyphText,{color:m.ink}]}>{m.glyph}</Text></View><View style={{flex:1,minWidth:0,gap:3}}><Text style={[S.tag,{color:m.ink}]}>{m.tag}</Text><Text style={[S.title,{color:m.ink}]}>{m.label}</Text></View>{current?<Text style={[S.current,{color:m.ink}]}>CURRENT</Text>:null}</View>
 <Text style={S.body}>{m.detail}</Text><View style={[S.preview,{backgroundColor:m.tint}]}><Text style={[S.status,{color:m.ink}]}>{menuSummaryText(r)}</Text>{p?<Text style={S.body}>{p.name} · Age {p.age}{p.alive===false?' · Life complete':''}{p.recovered?' · Recovery available':''}</Text>:r&&!r.error&&!r.invalid?<Text style={S.body}>No saved life yet. Start your first story.</Text>:null}</View>
 <Text style={[S.cta,{color:m.ink}]}>{current?'Return to this mode':r?.count?'Open saved lives':r?.invalid?'Review protected saves':'Explore this mode'}  ›</Text></Pressable>})}
 <Pressable accessibilityRole="button" onPress={onBack} style={S.back}><Text style={S.backText}>Back to my life</Text></Pressable><Text style={S.footer}>All progress stays on this device. Switching modes never replaces another life.</Text>
 </ScrollView></SafeAreaView>;
}
const S=StyleSheet.create({safe:{flex:1,backgroundColor:'#F9F8F3'},content:{width:'100%',maxWidth:620,alignSelf:'center',padding:14,paddingBottom:26,gap:12},hero:{padding:18,borderRadius:18,backgroundColor:modeHeader('classic').header,gap:6},brand:{fontSize:29,fontWeight:'900',color:'#FFFFFF'},heroTitle:{fontSize:25,lineHeight:30,fontWeight:'800',color:'#FFFFFF'},heroBody:{fontSize:13,lineHeight:19,color:'#E0EEE5'},card:{backgroundColor:'#FFFFFF',borderWidth:1,borderRadius:UI.cardRadius,padding:13,gap:9},top:{flexDirection:'row',alignItems:'center',gap:9,flexWrap:'wrap'},glyph:{width:40,height:40,borderRadius:11,alignItems:'center',justifyContent:'center'},glyphText:{fontSize:24,fontWeight:'800'},tag:{fontSize:10,fontWeight:'800',letterSpacing:.45},title:{fontSize:19,fontWeight:'800'},current:{fontSize:10,fontWeight:'800'},body:{color:'#465B50',fontSize:13,lineHeight:19},preview:{borderRadius:9,padding:9,gap:3},status:{fontSize:12,fontWeight:'800'},cta:{fontSize:14,fontWeight:'800'},back:{minHeight:UI.touch,justifyContent:'center',alignItems:'center'},backText:{color:'#174B3D',fontSize:14,fontWeight:'800'},footer:{fontSize:12,lineHeight:18,color:'#526258',textAlign:'center'}});
