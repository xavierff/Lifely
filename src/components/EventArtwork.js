import React from 'react';
import {View,Text,StyleSheet} from 'react-native';
import {eventArt} from '../content/event-art.mjs';
export function EventArtwork({event,category}){
 const t=eventArt(event,category);
 const block=(x,y,w,h,color,r=3,rotate)=> <View key={x+':'+y+':'+w} style={{position:'absolute',left:x,top:y,width:w,height:h,backgroundColor:color,borderRadius:r,transform:rotate?[{rotate}]:[]}}/>;
 const person=(x,color)=>[block(x,35,20,20,'#D6A27D',10),block(x-5,54,30,34,color,9)];
 const art={
 birthday:()=>[block(49,46,62,27,t.ink,7),block(45,40,70,12,t.accent,5),...[54,77,100].flatMap(x=>[block(x,25,4,17,t.ink,2),block(x-1,19,6,7,'#F7D166',3)])],
 graduation:()=>[block(44,35,72,36,t.ink,2,'-12deg'),block(65,64,36,11,t.ink,3),block(107,54,3,23,t.accent),block(103,74,10,9,t.accent)],
 wedding:()=>[block(43,23,74,67,t.ink,36),block(49,29,62,62,t.sky,30),...person(57,t.accent),...person(87,t.ink),block(49,77,62,14,t.ground,0)],
 career:()=>[block(35,39,37,48,t.ink,4),block(78,25,45,62,t.ink,4),...[44,58,87,103].flatMap(x=>[block(x,48,7,9,t.sky,1),block(x,62,7,9,t.sky,1)]),block(92,35,14,7,t.accent,1)],
 family:()=>[block(32,29,96,62,t.ink,7),block(38,35,84,56,t.sky,3),...person(53,t.accent),...person(83,t.ink)],
 health:()=>[block(35,35,90,54,'#FFFFFF',10),block(68,45,24,34,t.ink,4),block(61,55,38,14,t.ink,4)],
 justice:()=>[block(35,44,90,8,t.ink,2),block(77,30,6,55,t.ink,2),block(45,52,4,16,t.ink),block(111,52,4,16,t.ink),block(35,66,24,10,t.accent,5),block(101,66,24,10,t.accent,5),block(57,83,46,6,t.ink)],
 everyday:()=>[block(31,49,31,36,t.ink,4),block(26,45,41,16,t.accent,4,'-15deg'),...person(89,t.ink),block(115,40,18,45,t.ground,9)]
 };
 return <View testID="event-artwork" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[S.frame,{backgroundColor:t.sky}]}><View style={[S.sun,{backgroundColor:t.accent}]}/><View style={[S.ground,{backgroundColor:t.ground}]}/><View style={S.canvas}>{art[t.id]()}</View><Text style={[S.symbol,{color:t.ink}]}>{t.symbol}</Text></View>;
}
const S=StyleSheet.create({frame:{height:92,borderRadius:12,overflow:'hidden',alignItems:'center',justifyContent:'center'},canvas:{width:160,height:92,position:'relative'},sun:{position:'absolute',right:20,top:10,width:32,height:32,borderRadius:16,opacity:.65},ground:{position:'absolute',bottom:0,left:0,right:0,height:19},symbol:{position:'absolute',left:15,top:10,fontSize:22,fontWeight:'900'}});
