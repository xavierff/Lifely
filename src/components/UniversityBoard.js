import React,{useState} from 'react';
import {View,Text,Pressable,StyleSheet} from 'react-native';
import {shellPalette} from './StoryShell';
const cash=n=>'$'+Math.round(n).toLocaleString('en-US');
export default function UniversityBoard({view:v,commands,blocked,dark,onAction}){
 const [selected,setSelected]=useState(null),c=shellPalette(dark),q=v.record,m=v.programs.find(p=>p.id===selected),list=commands.filter(x=>x.id.startsWith('university:')),avg=q?.grades.length?Math.round(q.grades.reduce((n,r)=>n+r.grade,0)/q.grades.length):null;
 const row=(key,label,detail,press,disabled=false)=><Pressable key={key} testID={'university-'+key} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled} onPress={press} style={[S.row,{borderColor:c.line,opacity:disabled?0.5:1}]}><View style={{flex:1,minWidth:0}}><Text style={[S.name,{color:c.text}]}>{label}</Text><Text style={[S.small,{color:c.muted}]}>{detail}</Text></View><Text style={{color:c.green,fontSize:22}}>›</Text></Pressable>;
 const heading=(t,sub)=><View style={{backgroundColor:c.strip,padding:12,gap:4}}><Text style={[S.title,{color:c.text}]}>{t}</Text><Text style={[S.small,{color:c.muted}]}>{sub}</Text></View>;
 return <View testID="university-board" style={[S.root,{backgroundColor:c.paper,borderColor:c.line}]}>
 {q?<>{heading(v.major.name,q.status==='graduated'?'Graduated at age '+q.graduationAge+(avg>=85?' · Honors':''):'Year '+(q.grades.length+1)+' of 4 · '+v.remaining+' years left')}
 <View style={{padding:12,gap:4}}><Text style={[S.name,{color:c.text}]}>Academic average: {avg===null?'Not graded':avg+'%'}</Text><Text style={[S.small,{color:c.muted}]}>Tuition {cash(q.total)} · Scholarship {cash(q.award)}</Text><Text style={[S.small,{color:c.muted}]}>Cash paid {cash(q.paid)} · Original student borrowing {cash(q.borrowed)}</Text><Text style={[S.small,{color:c.muted}]}>Current total debt: {cash(v.debt)}</Text></View>
 {list.map(x=>row(x.id,x.label,x.detail,()=>onAction(x.id),blocked||!x.enabled))}
 {q.grades.map((g,i)=><View key={g.age} style={[S.row,{borderColor:c.line}]}><Text style={[S.name,{color:c.text,flex:1}]}>Year {i+1} · Age {g.age}</Text><Text style={[S.name,{color:c.green}]}>{g.grade}%</Text></View>)}</>:m?<>{heading(m.name,'Four-year degree · admission knowledge '+m.minimum+'%')}{row('back','Choose another major','Return to university programs',()=>setSelected(null))}
 <View style={{padding:12,gap:4}}><Text style={[S.name,{color:c.text}]}>Total tuition: {cash(v.tuition)}</Text><Text style={[S.small,{color:c.muted}]}>Cash: {cash(v.cash)} · Knowledge: {v.knowledge}%</Text><Text style={[S.small,{color:c.muted}]}>Loans add to existing debt and use normal game interest.</Text></View>
 {list.filter(x=>x.id.startsWith('university:enroll:'+m.id+':')).map(x=>row(x.id,x.label,x.detail,()=>onAction(x.id),blocked||!x.enabled))}</>:<>{heading('Choose your degree','Four years · '+cash(v.tuition)+' total tuition')}{v.programs.map(p=>row(p.id,p.emoji+' '+p.name,'Knowledge '+p.minimum+'% required'+(p.eligible?' · Eligible':' · Not yet eligible'),()=>setSelected(p.id)))}</>}
 </View>;
}
const S=StyleSheet.create({root:{borderWidth:1,borderRadius:10,overflow:'hidden'},title:{fontSize:17,fontWeight:'800'},name:{fontSize:14,fontWeight:'700'},small:{fontSize:12,lineHeight:17},row:{minHeight:50,paddingHorizontal:12,paddingVertical:9,flexDirection:'row',alignItems:'center',gap:8,borderTopWidth:1}});
