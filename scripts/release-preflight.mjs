import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {catalogAudit} from './audit-catalog.mjs';
import {inspectPng,inspectWav,checkAudioPrivacy} from './release-helpers.mjs';
export function releasePreflight(){
 const config=JSON.parse(readFileSync(new URL('../app.json',import.meta.url),'utf8')).expo;
 const pkg=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8'));
 assert.equal(config.version,pkg.version,'App/package marketing version mismatch');
 assert.match(config.ios.buildNumber,/^[1-9]\d*$/);
 assert.equal(Number(config.ios.buildNumber),config.android.versionCode,'Native build numbers mismatch');
 assert.equal(config.ios.bundleIdentifier,'com.xavierff.lifely');
 assert.equal(config.android.package,'com.xavierff.lifely');
 const asset=p=>new URL('../'+p.replace(/^\.\//,''),import.meta.url);
 const icons=[config.icon,config.android.adaptiveIcon.foregroundImage].map(path=>{assert.ok(existsSync(asset(path)),'Missing icon: '+path);const info=inspectPng(readFileSync(asset(path)));assert.ok(info.width===info.height&&info.width>=1024,'Expected square icon at least 1024px: '+path);return {path,...info};});
 const sounds=['tap','success','setback'].map(name=>{const path='assets/sfx/'+name+'.wav';return {path,...inspectWav(readFileSync(asset(path)))};});
 assert.equal(config.plugins.find(p=>Array.isArray(p)&&p[0]==='expo-audio')?.[1]?.recordAudioAndroid,false,'Audio recording must remain disabled in Android config');
 assert.equal(config.plugins.find(p=>Array.isArray(p)&&p[0]==='expo-audio')?.[1]?.enableBackgroundPlayback,false,'Background playback must remain disabled');
 const audioPrivacy=checkAudioPrivacy(config);
 const launch=config.plugins.find(p=>Array.isArray(p)&&p[0]==='expo-splash-screen')?.[1];assert.equal(launch?.backgroundColor,'#174B3D','Native launch must match game splash');assert.equal(launch?.dark?.backgroundColor,launch.backgroundColor);assert.equal(launch?.image,config.icon);assert.ok(pkg.dependencies['expo-splash-screen'],'Splash config plugin dependency missing');
 const audit=catalogAudit();assert.ok(Object.values(audit.duplicateIds).every(x=>x.length===0));assert.equal(audit.invalidScenarios.length,0);assert.equal(audit.brokenNewArcs.length,0,'Broken newly authored follow-up links');
 assert.ok(audit.counts.scenarioCards>=1000&&audit.counts.regularCareers>=150&&audit.counts.achievements>=100&&audit.counts.challenges>=50);
 return {version:config.version,build:Number(config.ios.buildNumber),ios:config.ios.bundleIdentifier,android:config.android.package,catalog:audit.counts,expanded:audit.expanded,assets:{icons,sounds},audioPrivacy,lockfilePresent:existsSync(new URL('../package-lock.json',import.meta.url)),scope:'Source and runtime catalog only; signing, native install, store review and human playtesting are separate gates.'};
}
if(process.argv[1]?.endsWith('release-preflight.mjs'))console.log(JSON.stringify(releasePreflight(),null,2));
