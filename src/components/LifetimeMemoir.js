import React,{useMemo,useState} from 'react';
import {View,Text,Pressable} from 'react-native';
import {lifetimeMemoir} from '../content/lifetime-memoir.mjs';
export default function LifetimeMemoir({game,dark=false,final=false}){
 const view=useMemo(()=>lifetimeMemoir(game),[game]),[open,setOpen]=useState(final),[expanded,setExpanded]=useState(null);
 const c=dark?{paper:'#243630',text:'#F0F4ED',muted:'#C1D3C7',accent:'#B6E6AE',line:'#50675B'}:{paper:'#F4F8F1',text:'#243C31',muted:'#536A5E',accent:'#216047',line:'#CBD9CC'};
 const title={fontSize:18,fontWeight:'800',color:c.text},body={fontSize:14,lineHeight:21,color:c.text},meta={fontSize:12,lineHeight:17,color:c.muted},link={fontSize:13,fontWeight:'800',color:c.accent};
 return <View testID={final?'final-lifetime-memoir':'lifetime-memoir'} style={{padding:14,borderRadius:12,borderWidth:1,borderColor:c.line,backgroundColor:c.paper,gap:10}}>
 <Text style={link}>{final?'MY AUTOBIOGRAPHY':'MY LIFE IN CHAPTERS'}</Text><Text accessibilityRole="header" style={title}>{view.name} · {view.age} years</Text>
 <Text style={meta}>Selected memories from the records still retained in this life. Earlier details may no longer be available.</Text>
 <Pressable accessibilityRole="button" accessibilityState={{expanded:open}} accessibilityLabel={open?'Close autobiography':'Read autobiography'} onPress={()=>setOpen(v=>!v)} style={{minHeight:44,justifyContent:'center'}}><Text style={link}>{open?'Close autobiography −':'Read autobiography +'}</Text></Pressable>
 {open?<View style={{gap:12}}>
 {view.chapters.map(ch=><View key={ch.id} style={{borderTopWidth:1,borderColor:c.line,paddingTop:10,gap:5}}><Pressable accessibilityRole="button" accessibilityState={{expanded:expanded===ch.id}} accessibilityLabel={ch.label} onPress={()=>setExpanded(v=>v===ch.id?null:ch.id)} style={{minHeight:44,justifyContent:'center',gap:3}}><Text style={title}>{ch.label} {expanded===ch.id?'−':'+'}</Text><Text style={meta}>Ages {ch.min}–{ch.end} · {ch.recordCount} retained records</Text></Pressable>{expanded===ch.id?(ch.memories.length?ch.memories.map(m=><View key={m.id} style={{gap:3,paddingVertical:5}}><Text style={link}>AGE {m.age} · {m.kind.toUpperCase()}</Text><Text style={body}>{m.text}</Text></View>):<Text style={meta}>No retained memories for this chapter.</Text>):null}</View>)}
 {view.threads.length?<View style={{borderTopWidth:1,borderColor:c.line,paddingTop:10,gap:9}}><Text style={title}>Stories that stayed with me</Text>{view.threads.map(t=><View key={t.id} style={{gap:4}}><Text style={link}>AGE {t.age} · {t.title}</Text><Text style={meta}>{t.people.join(' & ')}</Text><Text style={body}>{t.memory}</Text>{t.choice?<Text style={meta}>My final choice: {t.choice}</Text>:null}{t.echo?<View style={{borderLeftWidth:2,borderColor:c.accent,paddingLeft:10,gap:3}}><Text style={link}>AGE {t.echo.age} · THE MEMORY RETURNS</Text><Text style={body}>{t.echo.text}</Text></View>:null}</View>)}</View>:null}
 {view.recurring.length?<View style={{borderTopWidth:1,borderColor:c.line,paddingTop:10,gap:6}}><Text style={title}>Familiar faces</Text>{view.recurring.map(p=><View key={p.id} style={{gap:3}}><Text style={link}>{p.name}</Text>{p.stories.map(e=><Text key={e.id} style={meta}>Age {e.age} · {e.title}</Text>)}</View>)}</View>:null}
 </View>:null}
 </View>;
}
