import React,{useState} from 'react';
import {View,Text,Pressable,ScrollView,TextInput,StyleSheet,StatusBar} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {shellPalette} from './StoryShell';
import {randomLifeOptions} from '../content/replayability.mjs';
const names=[
 ['Jordan Brooks','Maya Carter','Oliver Reed','Sofia Morgan','Alex Rivera','Harper James'],
 ['Nadia Putri','Rizky Pratama','Dewi Santoso','Arif Wijaya','Ayu Lestari','Dimas Saputra'],
 ['Haruto Sato','Yui Tanaka','Ren Suzuki','Hana Ito','Sora Nakamura','Aoi Mori'],
 ['Charlie Martin','Amelia Roy','Noah Wilson','Emma Chen','Lucas Tremblay','Avery Singh'],
 ['Oliver Bennett','Isla Clarke','Arthur Davies','Freya Wilson','Leo Patel','Mia Robinson'],
 ['Jack Taylor','Ruby Mitchell','Liam Kelly','Chloe Nguyen','Finn Walker','Grace Brown']
];
export function freshLifeDraft(seed,countryCount){
 const d=randomLifeOptions(seed,countryCount),pool=names[d.country]||names[0];
 const index=((Number(seed)>>>0)^0x5f356495)>>>0;
 return {...d,name:pool[index%pool.length],mode:'balanced'};
}
const flags=['🇺🇸','🇮🇩','🇯🇵','🇨🇦','🇬🇧','🇦🇺'];
const capital=s=>s.charAt(0).toUpperCase()+s.slice(1);
function Header({title,sub,onClose,onShuffle,onModes}){
 return <View style={s.header}><View style={s.headerRow}>{onClose?<Pressable accessibilityRole="button" accessibilityLabel="Close" testID="game-page-back" onPress={onClose} style={s.headerButton}><Text style={s.headerIcon}>×</Text></Pressable>:<View style={s.headerButton}/>}<Text accessibilityRole="header" style={s.headerTitle}>{title}</Text>{onShuffle?<Pressable accessibilityRole="button" accessibilityLabel="Randomize character" onPress={onShuffle} style={s.headerButton}><Text style={s.headerIcon}>↻</Text></Pressable>:onModes?<Pressable accessibilityRole="button" accessibilityLabel="Switch game modes" onPress={onModes} style={s.headerButton}><Text style={s.headerIcon}>≡</Text></Pressable>:<View style={s.headerButton}/>}</View>{sub?<Text style={s.headerSub}>{sub}</Text>:null}</View>;
}
function Row({id,label,detail,icon,onPress,dark,disabled=false}){
 const c=shellPalette(dark);
 return <Pressable testID={id?'page-link-'+id:undefined} accessibilityRole="button" accessibilityLabel={label} accessibilityState={{disabled}} disabled={disabled} onPress={onPress} style={({pressed})=>[s.row,{backgroundColor:c.paper,borderColor:c.line},disabled&&{opacity:.45},pressed&&{opacity:.7}]}><Text style={s.emoji}>{icon}</Text><View style={{flex:1,minWidth:0,gap:3}}><Text style={[s.label,{color:c.text}]}>{label}</Text>{detail?<Text style={[s.detail,{color:c.muted}]}>{detail}</Text>:null}</View><Text style={[s.arrow,{color:c.green}]}>›</Text></Pressable>;
}
export function MainGameMenu({dark,onClose,onNew,onSave,onSaves,onModes,onOpen,onPast,onCareers,counts,busy,error}){
 const c=shellPalette(dark),groups=[
 ['MY LIVES',[
 ['new-life','New Life','🌱','Meet a brand-new character',onNew],
 ['save-life','Save Life','💾',busy?'Saving your story…':'Keep your current adventure',onSave],
 ['saved-lives','Lives in Progress','👥',counts.saves+' saved '+(counts.saves===1?'life':'lives')+' in this mode',onSaves],
 ['game-modes','Game Modes','🎮','Classic, Alternate Destinies and Mandarin',onModes]]],
 ['COLLECTIONS',[
 ['more-achievements','Achievements','🏆',counts.achievements+' / '+counts.achievementTotal+' unlocked in this life',()=>onOpen('more-achievements')],
 ['more-challenges','Challenges','🎯',counts.challenges+' / '+counts.challengeTotal+' completed in this life',()=>onOpen('more-challenges')],
 ['more-collection','Life Ribbons','🎀',counts.ribbons+' / '+counts.ribbonTotal+' collected',()=>onOpen('more-collection')],
 ['careers','Careers','💼','Explore the career collection for this life',onCareers],
 ['past-lives','Past Lives','📚',counts.completed+' completed '+(counts.completed===1?'life':'lives'),onPast]]],
 ['YOUR CHARACTER',[
 ['more-profile','Character & discoveries','✨','Appearance, difficulty and hidden discoveries',()=>onOpen('more-profile')],
 ['more-story','Life story & legacy','📖','Memories, turning points and family history',()=>onOpen('more-story')],
 ['more-justice','Justice & legal history','⚖️','Cases, consequences and second chances',()=>onOpen('more-justice')]]],
 ['OPTIONS',[['more-settings','Settings','⚙️','Sound, appearance and gameplay preferences',()=>onOpen('more-settings')]]]];
 return <SafeAreaView testID="game-menu-More" style={[s.safe,{backgroundColor:c.page}]}><StatusBar barStyle="light-content"/><Header title="MAIN MENU" onClose={onClose}/><ScrollView contentContainerStyle={s.list}>{error?<Text accessibilityRole="alert" style={[s.detail,{color:dark?'#FFB4AD':'#A83131',padding:12}]}>{error}</Text>:null}{groups.map(([label,rows])=><View key={label}><Text style={[s.group,{backgroundColor:dark?'#314C43':'#D8E9D9',color:dark?'#F0F8E9':'#174B3D'}]}>{label}</Text>{rows.map(([id,label,icon,detail,action])=><Row key={id} id={id} label={label} icon={icon} detail={detail} onPress={action} dark={dark} disabled={id==='save-life'&&busy}/>)}</View>)}</ScrollView></SafeAreaView>;
}
export function LifeMenuPage({title,dark,onClose,children}){
 const c=shellPalette(dark);return <SafeAreaView style={[s.safe,{backgroundColor:c.page}]}><StatusBar barStyle="light-content"/><Header title={title} onClose={onClose}/><ScrollView contentContainerStyle={[s.list,{padding:14,gap:10}]}>{children}</ScrollView></SafeAreaView>;
}
export function NewLifeScreen({dark,mandarin,name,country,countries,background,goal,mode,onName,onRandom,onStart,onClose,onModes,onSaves,occupied,busy,error,advanced}){
 const c=shellPalette(dark),[custom,setCustom]=useState(false),[confirm,setConfirm]=useState(false);
 const display=name.trim()||'Alex';
 return <SafeAreaView testID="new-life-screen" style={[s.safe,{backgroundColor:c.page}]}><StatusBar barStyle="light-content"/><Header title="🌱 New Life" sub={mandarin?'A new adventure in Mandarin':'Who will you become this time?'} onClose={onClose} onShuffle={()=>{setConfirm(false);onRandom();}}/><ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.list,{padding:16,gap:12}]}><View style={{alignItems:'center',gap:4,paddingVertical:6}}><Text style={{fontSize:46}}>👶</Text><Text style={[s.hero,{color:c.text}]}>{display}</Text><Text style={[s.detail,{color:c.muted}]}>{flags[country]} {countries[country]?.name} · {capital(background)} family</Text></View>
 {error?<Text accessibilityRole="alert" style={{color:dark?'#FFB4AD':'#A83131'}}>{error}</Text>:null}
 {occupied?<Text style={[s.detail,{color:c.muted}]}>This slot already contains a life. Choose another saved-life slot or explicitly confirm replacement.</Text>:null}
 <Pressable accessibilityRole="button" accessibilityLabel={occupied?(confirm?'Confirm replacement':'Replace this saved life'):'Begin my life'} testID="quick-start-life" disabled={busy} onPress={()=>{if(occupied&&!confirm){setConfirm(true);return;}onStart(occupied&&confirm);}} style={({pressed})=>[s.start,busy&&{opacity:.45},pressed&&{transform:[{scale:.98}]}]}><Text style={s.startText}>{occupied?(confirm?'Confirm replacement':'Start a new life'):"Start "+display.split(' ')[0]+"'s life!"}</Text><Text style={s.startSub}>{occupied?(confirm?'This replaces the selected life':'Confirmation required'):'Your story starts now'}</Text></Pressable>
 <Pressable accessibilityRole="button" accessibilityLabel="Randomize starting circumstances" onPress={()=>{setConfirm(false);onRandom();}} style={[s.shuffle,{backgroundColor:c.paper,borderColor:c.line}]}><Text style={[s.label,{color:c.green}]}>🎲 Surprise me again</Text></Pressable>
 <View style={[s.field,{backgroundColor:c.paper,borderColor:c.line}]}><Text style={[s.detail,{color:c.muted}]}>NAME · tap to edit</Text><TextInput accessibilityLabel="Character name" value={name} onChangeText={onName} maxLength={32} placeholder="Alex" placeholderTextColor={c.muted} style={[s.nameInput,{color:c.text}]}/></View>
 <Pressable accessibilityRole="button" accessibilityLabel="Advanced customization" accessibilityState={{expanded:custom}} onPress={()=>setCustom(v=>!v)} style={[s.field,{backgroundColor:c.paper,borderColor:c.line}]}><View style={{flexDirection:'row',alignItems:'center',gap:10}}><Text style={{fontSize:22}}>🎨</Text><View style={{flex:1}}><Text style={[s.label,{color:c.text}]}>Make it your own</Text><Text style={[s.detail,{color:c.muted}]}>{countries[country]?.name} · {capital(background)} · {capital(mode)} · {capital(goal)}</Text></View><Text style={[s.arrow,{color:c.green}]}>{custom?'−':'+'}</Text></View></Pressable>
 {custom?advanced:null}<Row id="setup-saves" label="Lives in Progress" icon="👥" detail="Load or choose a different save" dark={dark} onPress={onSaves}/><Row id="setup-modes" label="Switch game modes" icon="🎮" detail="Choose another kind of life" dark={dark} onPress={onModes}/></ScrollView></SafeAreaView>;
}
const s=StyleSheet.create({safe:{flex:1},header:{backgroundColor:'#14644A',paddingBottom:12},headerRow:{flexDirection:'row',alignItems:'center',paddingHorizontal:9,minHeight:58},headerTitle:{flex:1,textAlign:'center',color:'#FFF',fontSize:23,fontWeight:'900'},headerButton:{width:48,height:48,alignItems:'center',justifyContent:'center'},headerIcon:{color:'#FFF',fontSize:34,fontWeight:'700'},headerSub:{textAlign:'center',fontSize:14,color:'#E4F9E8',paddingHorizontal:12},list:{width:'100%',maxWidth:720,alignSelf:'center',paddingBottom:36},group:{textAlign:'center',fontSize:12,fontWeight:'900',letterSpacing:1,paddingVertical:7},row:{flexDirection:'row',alignItems:'center',gap:12,paddingHorizontal:16,paddingVertical:12,minHeight:68,borderBottomWidth:1},emoji:{fontSize:28,width:40,textAlign:'center'},label:{fontSize:17,fontWeight:'800'},detail:{fontSize:13,lineHeight:19},arrow:{fontSize:26,fontWeight:'700'},hero:{fontSize:27,fontWeight:'900',textAlign:'center'},start:{backgroundColor:'#12834F',borderRadius:22,padding:15,alignItems:'center',borderWidth:3,borderColor:'#ABE6A3',gap:2},startText:{fontSize:21,fontWeight:'900',color:'#FFF',textAlign:'center'},startSub:{fontSize:13,color:'#E5FFE8'},shuffle:{borderWidth:1,borderRadius:14,minHeight:48,alignItems:'center',justifyContent:'center'},field:{borderWidth:1,borderRadius:12,padding:12,gap:3},nameInput:{fontSize:19,fontWeight:'800',paddingVertical:5,minHeight:40}});
