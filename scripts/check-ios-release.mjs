import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {spawnSync} from 'node:child_process';
import {checkIosSettings} from './release-helpers.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
function main(){
 if(process.platform!=='darwin')throw Error('Run release:ios-check on macOS with Xcode installed.');
 const config=JSON.parse(readFileSync(resolve(root,'app.json'),'utf8')).expo,ios=resolve(root,'ios');
 if(!existsSync(ios))throw Error('Missing ios project. Run npx expo prebuild --platform ios in a clean clone first.');
 const workspaces=readdirSync(ios).filter(p=>p.endsWith('.xcworkspace'));
 const supplied=process.argv[2],scheme=process.argv[3]||'Lifely';
 if(!supplied&&workspaces.length!==1)throw Error('Specify workspace path and scheme: npm run release:ios-check -- ios/<name>.xcworkspace <scheme>');
 const workspace=resolve(root,supplied||'ios/'+workspaces[0]);
 if(!existsSync(workspace)||!workspace.endsWith('.xcworkspace'))throw Error('Workspace not found: '+workspace);
 const command=spawnSync('xcodebuild',['-workspace',workspace,'-scheme',scheme,'-configuration','Release','-sdk','iphoneos','-destination','generic/platform=iOS','-showBuildSettings','-json'],{cwd:root,encoding:'utf8',maxBuffer:32*1024*1024});
 if(command.error||command.status!==0)throw Error('xcodebuild settings failed. Check workspace/scheme, installed SDK and pods. '+(command.error?.message||command.stderr?.slice(-1500)||''));
 let rows;try{rows=JSON.parse(command.stdout)}catch{throw Error('Xcode did not return JSON build settings. Inspect xcodebuild output locally.')}
 const result=checkIosSettings(rows,{bundleIdentifier:config.ios.bundleIdentifier,version:config.version,build:config.ios.buildNumber});
 console.log(JSON.stringify({...result,scope:'Resolved Xcode settings only; archive, certificate, provisioning, upload and device acceptance not verified.'},null,2));
}
try{main()}catch(e){console.error('iOS release check FAILED: '+e.message);process.exitCode=1;}
