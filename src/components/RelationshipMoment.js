import React from 'react';
import {View,Text} from 'react-native';
import SceneLanguageChoices from './SceneLanguageChoices';
import {relationshipMomentView} from '../content/relationship-moments.mjs';
import {shellPalette} from './StoryShell';
export default function RelationshipMoment({game,person,commands,blocked,dark,mandarin,onAction}){
 const v=relationshipMomentView(game,person),c=shellPalette(dark);
 if(!v||!v.options.some(o=>commands.some(x=>x.id===o.id)))return null;
 return <View testID={'relationship-moment-'+person.id} style={{padding:10,gap:7,backgroundColor:c.strip,borderRadius:9}}>
 <Text style={{fontSize:11,fontWeight:'800',color:c.green}}>{v.priorAge===null?'A MOMENT TOGETHER':'A SHARED MEMORY · AGE '+v.priorAge}</Text>
 <Text style={{fontSize:16,fontWeight:'800',color:c.text}}>{v.title}</Text><SceneLanguageChoices scene={v} commands={commands} blocked={blocked} dark={dark} onAction={onAction} partial={v.priorAge!==null} optionPrefix="relationship-choice-"/>
 </View>;
}
