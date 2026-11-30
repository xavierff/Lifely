import React,{useState} from 'react';
import {View,Text,Pressable,StyleSheet} from 'react-native';
import {palette as C} from '../content/visual-system.mjs';
export default function SectionJumpBar({items,onJump,light=false}){
 const [open,setOpen]=useState(true);
 if(!items.length)return null;
 return <View testID="section-jump-bar" style={[S.board,light&&{marginHorizontal:16,marginBottom:12,backgroundColor:'#FFFFFF',borderColor:'#D3DED0'}]}><Pressable testID="section-jump-toggle" accessibilityRole="button" accessibilityState={{expanded:open}} onPress={()=>setOpen(v=>!v)} style={{minHeight:44,flexDirection:"row",alignItems:"center",justifyContent:"space-between",gap:8}}><Text style={[S.title,light&&{color:"#53645D"}]}>{open?"Jump to a section":"Browse "+items.length+" sections"}</Text><Text style={[S.text,light&&{color:"#176346"}]}>{open?"−":"+"}</Text></Pressable>{open?<View style={S.wrap}>{items.map(x=><Pressable key={x.id} testID={'jump-'+x.id} accessibilityRole="button" accessibilityLabel={'Jump to '+x.label} onPress={()=>onJump(x.id)} style={({pressed})=>[S.chip,light&&{backgroundColor:'#EDF2E7',borderColor:'#D3DED0'},pressed&&S.pressed]}><Text style={[S.text,light&&{color:'#176346'}]}>Jump: {x.label}</Text></Pressable>)}</View>:null}</View>
}
const S=StyleSheet.create({board:{padding:10,borderWidth:1,borderColor:C.border,borderRadius:12,backgroundColor:C.surface,gap:7},title:{fontSize:12,fontWeight:'700',color:C.muted},wrap:{flexDirection:'row',flexWrap:'wrap',gap:6},chip:{borderWidth:1,borderColor:'#54736A',borderRadius:9,minHeight:44,paddingHorizontal:10,paddingVertical:7,justifyContent:'center',backgroundColor:C.raised},text:{color:C.text,fontWeight:'700',fontSize:13},pressed:{opacity:.65}});
