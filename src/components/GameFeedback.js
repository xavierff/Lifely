import {useEffect,useRef,useState} from 'react';
import {Vibration,Platform,AppState,AccessibilityInfo,Animated} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {vibrationDuration} from '../content/game-feedback.mjs';
const KEY='lifely.settings.vibration.v1';
export function useGameVibration(active=true){
 const [enabled,setEnabled]=useState(false),allow=useRef(false),revision=useRef(0);
 useEffect(()=>{let live=true;allow.current=false;if(active){const token=++revision.current;AsyncStorage.getItem(KEY).then(v=>{if(live&&revision.current===token){allow.current=v==='on';setEnabled(allow.current);}}).catch(()=>{});}return()=>{live=false;allow.current=false;};},[active]);
 const toggle=()=>{const next=!enabled;revision.current++;allow.current=next&&active;setEnabled(next);AsyncStorage.setItem(KEY,next?'on':'off').catch(()=>{});};
 const vibrate=kind=>{const duration=vibrationDuration(kind);if(!duration||!allow.current||!active||AppState.currentState==='background'||Platform.OS==='web')return;try{Vibration.vibrate(duration);}catch{}};
 return {enabled,toggle,vibrate};
}
export function useRoundTransition(key){
 const opacity=useRef(new Animated.Value(1)).current,previous=useRef(key),[reduced,setReduced]=useState(true);
 useEffect(()=>{let live=true;AccessibilityInfo.isReduceMotionEnabled().then(v=>{if(live)setReduced(v);}).catch(()=>{});const sub=AccessibilityInfo.addEventListener?.('reduceMotionChanged',setReduced);return()=>{live=false;sub?.remove?.();opacity.stopAnimation();};},[opacity]);
 useEffect(()=>{const changed=previous.current!==key;previous.current=key;opacity.stopAnimation();if(changed&&!reduced){opacity.setValue(.78);Animated.timing(opacity,{toValue:1,duration:140,useNativeDriver:true}).start();}else opacity.setValue(1);},[key,reduced,opacity]);
 return opacity;
}
