#!/usr/bin/env bash
set -euo pipefail
: "${LIFELY_PROFILE_UUID:?Missing profile UUID}" "${APPLE_TEAM_ID:?Missing team}" "${LIFELY_SIGNING_IDENTITY:?Missing signing identity}"
workspace="$(find ios -maxdepth 1 -name '*.xcworkspace' -print -quit)"
test -n "$workspace"
xcodebuild -workspace "$workspace" -scheme Lifely -configuration Release -sdk iphoneos -destination 'generic/platform=iOS' -archivePath "$RUNNER_TEMP/lifely.xcarchive" archive
python3 - <<'PY'
import os, json, pathlib, plistlib
tmp=pathlib.Path(os.environ['RUNNER_TEMP'])
cfg=json.load(open('app.json'))['expo']
apps=list((tmp/'lifely.xcarchive/Products/Applications').glob('*.app'))
assert len(apps)==1, 'Expected one archived application'
p=plistlib.load(open(apps[0]/'Info.plist','rb'))
assert p['CFBundleIdentifier']==cfg['ios']['bundleIdentifier']
assert p['CFBundleShortVersionString']==cfg['version']
assert p['CFBundleVersion']==cfg['ios']['buildNumber']
assert 'NSMicrophoneUsageDescription' not in p, 'Unexpected microphone permission in archived app'
assert 'NSSpeechRecognitionUsageDescription' not in p, 'Unexpected speech recognition permission in archived app'
assert 'audio' not in p.get('UIBackgroundModes', []), 'Unexpected background audio in archived app'
print('Archived application identity and playback-only privacy settings verified.')
opts={'method':'app-store-connect','signingStyle':'manual','teamID':os.environ['APPLE_TEAM_ID'],'signingCertificate':os.environ['LIFELY_SIGNING_IDENTITY'],'provisioningProfiles':{cfg['ios']['bundleIdentifier']:os.environ['LIFELY_PROFILE_UUID']},'destination':'export','manageAppVersionAndBuildNumber':False}
with open(tmp/'lifely-export-options.plist','wb') as f: plistlib.dump(opts,f)
PY
xcodebuild -exportArchive -archivePath "$RUNNER_TEMP/lifely.xcarchive" -exportOptionsPlist "$RUNNER_TEMP/lifely-export-options.plist" -exportPath "$RUNNER_TEMP/lifely-export"
test -n "$(find "$RUNNER_TEMP/lifely-export" -maxdepth 1 -name '*.ipa' -print -quit)"
echo "Signed IPA exported successfully. No public build artifact will be retained."
