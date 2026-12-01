import {useEffect,useRef,useState} from 'react';
import * as Speech from 'expo-speech';
import {chooseMandarinVoice} from './practice.mjs';
export function useMandarinSpeech(){
 const [status,setStatus]=useState(''),generation=useRef(0),live=useRef(true),queue=useRef(Promise.resolve());
 function stop(){generation.current++;setStatus('');queue.current=queue.current.catch(()=>{}).then(()=>Speech.stop()).catch(()=>{});}
 function speak(text,slow=false){
  if(!text)return;
  const id=++generation.current;setStatus('Preparing Mandarin audio…');
  const active=()=>live.current&&generation.current===id;
  queue.current=queue.current.catch(()=>{}).then(async()=>{
   await Speech.stop();if(!active())return;
   const voices=await Speech.getAvailableVoicesAsync();if(!active())return;
   const voice=chooseMandarinVoice(voices);
   if(!voice){setStatus('No Mandarin voice found. Install a Mandarin voice in device settings, then try again.');return;}
   Speech.speak(text,{language:voice.language,voice:voice.identifier,rate:slow?0.65:0.9,onStart:()=>{if(active())setStatus('Playing Mandarin…');},onDone:()=>{if(active())setStatus('');},onStopped:()=>{if(active())setStatus('');},onError:()=>{if(active())setStatus('Audio unavailable. Check device voice settings and silent mode.');}});
  }).catch(()=>{if(active())setStatus('Audio unavailable. Check device voice settings.');});
 }
 useEffect(()=>{live.current=true;return()=>{live.current=false;generation.current++;queue.current=queue.current.catch(()=>{}).then(()=>Speech.stop()).catch(()=>{});};},[]);
 return {status,speak,stop};
}
