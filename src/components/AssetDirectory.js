import React,{useState} from 'react';
import {View,Text,Pressable,StyleSheet} from 'react-native';
import {shellPalette} from './StoryShell';
import {shoppingGroups} from '../content/asset-directory.mjs';
const fmt=n=>(n<0?'−$':'$')+Math.abs(Math.round(n)).toLocaleString('en-US');
export default function AssetDirectory({model,mode,dark,blocked,onAction,onEquip,onOpen}){
 const [category,setCategory]=useState(null),[selected,setSelected]=useState(null),[confirm,setConfirm]=useState(null),c=shellPalette(dark),owned=mode==='owned',items=owned?model.owned:model.shop,p=items.find(x=>x.key===selected),group=shoppingGroups.find(g=>g.id===category),rows=items.filter(x=>x.group===category);
 const row=(key,label,detail,press,disabled=false)=><Pressable key={key} testID={'asset-'+key} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled} onPress={press} style={[S.row,{borderColor:c.line,opacity:disabled?0.5:1}]}><View style={{flex:1,minWidth:0}}><Text style={[S.name,{color:c.text}]}>{label}</Text>{detail?<Text style={[S.small,{color:c.muted}]}>{detail}</Text>:null}</View><Text style={{fontSize:21,color:c.green}}>›</Text></Pressable>;
 const heading=(title,subtitle)=><View style={{backgroundColor:c.strip,padding:12,gap:4}}><Text style={[S.title,{color:c.text}]}>{title}</Text><Text style={[S.small,{color:c.muted}]}>{subtitle}</Text></View>;
 const command=p?.commands.find(x=>x.id===confirm);
 const run=x=>{onAction(x.id);setConfirm(null);if(/^(buy:|sell:|luxury:(buy|sell):|lifestyle:(outfit|refund):|propertymarket:sell:)/.test(x.id))setSelected(null);};
 return <View testID={owned?'owned-asset-directory':'shopping-directory'} style={[S.root,{backgroundColor:c.paper,borderColor:c.line}]}>
 {p?<>{heading(p.name,owned?p.source:'Purchase details')}{row('back','Back to '+group?.name,'Return to list',()=>{setSelected(null);setConfirm(null)})}
 <View style={{padding:12,gap:5}}><Text style={[S.name,{color:c.text}]}>{owned?p.value===null?'Wardrobe item':'Current value: '+fmt(p.value):'Price: '+fmt(p.price)}</Text>
 {p.upkeep!==undefined?<Text style={[S.small,{color:c.muted}]}>Baseline annual upkeep: {fmt(p.upkeep)}</Text>:null}
 {p.mortgage!==undefined?<Text style={[S.small,{color:c.muted}]}>Mortgage: {fmt(p.mortgage)} · Equity: {fmt(p.equity)}</Text>:null}
 {p.condition!==null&&p.condition!==undefined?<Text style={[S.small,{color:c.muted}]}>Condition: {p.condition}%</Text>:null}
 {p.note?<Text style={[S.small,{color:c.muted}]}>{p.note}</Text>:null}
 {p.resale!==undefined?<Text style={[S.small,{color:c.muted}]}>Estimated sale proceeds: {fmt(p.resale)}</Text>:null}
 <Text style={[S.small,{color:c.muted}]}>Available cash: {fmt(model.cash)}</Text>
 {!owned&&model.cash<p.price?<Text style={[S.small,{color:c.muted}]}>Not enough cash to purchase.</Text>:null}</View>
 {p.equip?row('equip','Wear this outfit','Change appearance',()=>onEquip(p.equip),blocked):null}
 {p.commands.map(x=>row(x.id,x.label,x.detail,()=>setConfirm(x.id),blocked||!x.enabled))}
 {command?<View style={{padding:12,gap:8,backgroundColor:c.strip}}><Text style={[S.name,{color:c.text}]}>Confirm: {command.label}</Text><Text style={[S.small,{color:c.muted}]}>{command.detail}</Text>{row('confirm','Confirm transaction','Use one available action',()=>run(command),blocked||!command.enabled)}{row('cancel','Cancel','Keep your current possessions and money',()=>setConfirm(null))}</View>:null}
 {!p.commands.length&&!p.equip?<Text style={[S.small,{color:c.muted,padding:12}]}>No available actions right now.</Text>:null}</>:group?<>{heading(group.name,owned?rows.length+' owned':'Cash: '+fmt(model.cash))}{row('back','All categories','Return to '+(owned?'possessions':'shopping'),()=>{setCategory(null);setConfirm(null)})}
 {rows.map(x=>row(x.key,x.name,owned?x.value===null?x.note:fmt(x.value)+(x.condition!=null?' · '+x.condition+'% condition':''):fmt(x.price)+(model.cash<x.price?' · Not affordable':''),()=>{setSelected(x.key);setConfirm(null)}))}
 {!rows.length?<Text style={[S.small,{color:c.muted,padding:12}]}>{owned?'Nothing owned in this category yet.':'All items in this category are owned.'}</Text>:null}
 {!owned&&group.id==='homes'?row('market','Browse dynamic real estate','Market listings, mortgages and negotiations',()=>onOpen('money-property')):null}</>:<>{heading(owned?'My possessions':'Go shopping',owned?'Asset equity: '+fmt(model.equity)+' · '+model.owned.length+' possessions':'Cash: '+fmt(model.cash))}
 {shoppingGroups.map(g=>row(g.id,g.icon+' '+g.name,(owned?model.owned:model.shop).filter(x=>x.group===g.id).length+(owned?' owned':' available to browse'),()=>setCategory(g.id)))}
 {owned?row('shopping','Go shopping','Browse new purchases',()=>onOpen('money-shopping'),model.age<18):null}
 {!owned?row('possessions','My possessions','Manage assets you already own',()=>onOpen('money-owned')):null}</>}
 </View>;
}
const S=StyleSheet.create({root:{borderWidth:1,borderRadius:10,overflow:'hidden'},row:{minHeight:49,borderTopWidth:1,paddingHorizontal:12,paddingVertical:9,flexDirection:'row',alignItems:'center',gap:8},title:{fontSize:17,fontWeight:'800'},name:{fontSize:14,fontWeight:'700'},small:{fontSize:12,lineHeight:17}});
