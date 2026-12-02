// Binary header checks: deliberately not a full image/audio decoder.
export function inspectPng(b){
 if(b.length<33||[137,80,78,71,13,10,26,10].some((v,i)=>b[i]!==v)||b.readUInt32BE(8)!==13||b.toString('ascii',12,16)!=='IHDR')throw Error('Invalid PNG header');
 const width=b.readUInt32BE(16),height=b.readUInt32BE(20),colorType=b[25];if(!width||!height||![0,2,3,4,6].includes(colorType))throw Error('Invalid PNG dimensions or color type');
 return {width,height,colorType,alphaChannel:[4,6].includes(colorType)};
}
export function inspectWav(b){
 if(b.length<12||b.toString('ascii',0,4)!=='RIFF'||b.toString('ascii',8,12)!=='WAVE'||b.readUInt32LE(4)+8!==b.length)throw Error('Invalid WAV container');
 let fmt=null,dataBytes=0;for(let i=12;i+8<=b.length;){const id=b.toString('ascii',i,i+4),size=b.readUInt32LE(i+4),start=i+8,end=start+size;if(end>b.length)throw Error('Truncated WAV chunk');if(id==='fmt '){if(size<16)throw Error('Invalid WAV format');fmt={format:b.readUInt16LE(start),channels:b.readUInt16LE(start+2),sampleRate:b.readUInt32LE(start+4),byteRate:b.readUInt32LE(start+8),bits:b.readUInt16LE(start+14)};}else if(id==='data')dataBytes+=size;i=end+(size%2);}
 if(!fmt||!fmt.channels||!fmt.sampleRate||!fmt.byteRate||!fmt.bits||!dataBytes)throw Error('Missing playable WAV data');return {...fmt,dataBytes,durationSeconds:Math.round(dataBytes/fmt.byteRate*1000)/1000};
}
export function checkIosSettings(rows,expected){
 if(!Array.isArray(rows))throw Error('Expected Xcode JSON build settings array');
 const apps=rows.filter(x=>{const s=x?.buildSettings;return s&&(s.WRAPPER_EXTENSION==='app'||String(s.FULL_PRODUCT_NAME||'').endsWith('.app'))});
 const matches=apps.filter(x=>x.buildSettings.PRODUCT_BUNDLE_IDENTIFIER===expected.bundleIdentifier);
 if(matches.length!==1)throw Error('Expected exactly one application target with '+expected.bundleIdentifier+'; found '+matches.length);
 const {target,buildSettings:s}=matches[0];const problems=[];
 if(String(s.MARKETING_VERSION)!==String(expected.version))problems.push('MARKETING_VERSION '+s.MARKETING_VERSION+' != '+expected.version);
 if(String(s.CURRENT_PROJECT_VERSION)!==String(expected.build))problems.push('CURRENT_PROJECT_VERSION '+s.CURRENT_PROJECT_VERSION+' != '+expected.build);
 if(s.CONFIGURATION!=='Release')problems.push('Configuration must be Release');
 if(s.PLATFORM_NAME!=='iphoneos')problems.push('Platform must be iphoneos, not simulator');
 if(!String(s.DEVELOPMENT_TEAM||'').trim()||String(s.DEVELOPMENT_TEAM).includes('$('))problems.push('Select a valid signing team in Xcode');
 if(s.CODE_SIGNING_ALLOWED==='NO')problems.push('Code signing disabled');
 if(problems.length)throw Error(problems.join('; '));
 return {target,bundleIdentifier:s.PRODUCT_BUNDLE_IDENTIFIER,version:String(s.MARKETING_VERSION),build:String(s.CURRENT_PROJECT_VERSION),configuration:s.CONFIGURATION,platform:s.PLATFORM_NAME,signingStyle:s.CODE_SIGN_STYLE||'unspecified',teamSelected:true};
}

// Lifely only plays bundled effects and on-device speech; no capture or background audio.
export function checkAudioPrivacy(config){
 const audio=config.plugins?.find(p=>Array.isArray(p)&&p[0]==='expo-audio')?.[1];
 if(!audio||['microphonePermission','recordAudioAndroid','enableBackgroundRecording','enableBackgroundPlayback'].some(k=>audio[k]!==false))throw Error('Playback-only audio permissions must explicitly disable recording and background audio');
 const plist=config.ios?.infoPlist||{};
 if('NSMicrophoneUsageDescription' in plist||'NSSpeechRecognitionUsageDescription' in plist||(plist.UIBackgroundModes||[]).includes('audio'))throw Error('Unexpected iOS capture or background audio configuration');
 return {microphone:false,androidRecording:false,backgroundRecording:false,backgroundPlayback:false};
}
