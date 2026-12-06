import React from 'react';
import {View,Text,Pressable} from 'react-native';
import {relationshipMomentView} from '../content/relationship-moments.mjs';
import {shellPalette} from './StoryShell';
export default function RelationshipMoment({game,person,commands,blocked,dark,mandarin,onAction}){
 const v=relationshipMomentView(game,person),c=shellPalette(dark);
 if(!v||!v.options.some(o=>commands.some(x=>x.id===o.id)))return null;
 return <View testID={'relationship-moment-'+person.id} style={{padding:10,gap:7,backgroundColor:c.strip,borderRadius:9}}>
 <Text style={{fontSize:11,fontWeight:'800',color:c.green}}>{v.priorAge===null?'A MOMENT TOGETHER':'A SHARED MEMORY · AGE '+v.priorAge}</Text>
 <Text style={{fontSize:16,fontWeight:'800',color:c.text}}>{v.title}</Text><Text style={{fontSize:14,lineHeight:21,color:c.text}}>{v.prompt}</Text>
 {mandarin?<><Text style={{fontSize:15,color:c.green}}>{v.hanzi}</Text><Text style={{fontSize:12,lineHeight:17,color:c.muted}}>{v.pinyin}</Text></>:null}
 {v.options.map(o=>{const x=commands.find(x=>x.id===o.id),disabled=blocked||!x?.enabled;return <Pressable key={o.id} accessibilityRole="button" accessibilityLabel={o.label} accessibilityState={{disabled:!!disabled}} disabled={!!disabled} onPress={()=>onAction(o.id)} style={{minHeight:44,padding:9,borderRadius:8,borderWidth:1,borderColor:c.line,backgroundColor:c.paper,opacity:disabled?0.5:1}}><Text style={{fontSize:14,fontWeight:'700',color:c.text}}>{o.label}</Text>{mandarin?<><Text style={{fontSize:14,color:c.green}}>{o.hanzi}</Text><Text style={{fontSize:12,color:c.muted}}>{o.pinyin}</Text></>:null}</Pressable>})}
 </View>;
}
