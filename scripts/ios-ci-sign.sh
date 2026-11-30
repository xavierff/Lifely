#!/usr/bin/env bash
set -euo pipefail
: "${IOS_CERT_B64:?Missing IOS_CERT_B64}" "${IOS_CERT_PASSWORD:?Missing IOS_CERT_PASSWORD}" "${IOS_PROFILE_B64:?Missing IOS_PROFILE_B64}" "${APPLE_TEAM_ID:?Missing APPLE_TEAM_ID}"
umask 077
cert="$RUNNER_TEMP/lifely-cert.p12"
profile="$RUNNER_TEMP/lifely-profile.mobileprovision"
plist="$RUNNER_TEMP/lifely-profile.plist"
keychain="$RUNNER_TEMP/lifely-signing.keychain-db"
printf '%s' "$IOS_CERT_B64" | base64 -D > "$cert"
printf '%s' "$IOS_PROFILE_B64" | base64 -D > "$profile"
security cms -D -i "$profile" > "$plist"
# Check app-specific distribution profile before touching the Xcode project.
python3 - "$plist" "$APPLE_TEAM_ID" <<'PY'
import sys, plistlib, datetime
with open(sys.argv[1], 'rb') as f: p=plistlib.load(f)
team=sys.argv[2]
assert team in p['TeamIdentifier'], 'Wrong provisioning team'
assert p['Entitlements']['application-identifier']==team+'.com.xavierff.lifely', 'Wrong profile bundle identifier'
assert p['Entitlements'].get('get-task-allow') is False, 'Use App Store distribution profile'
assert not p.get('ProvisionedDevices') and not p.get('ProvisionsAllDevices'), 'Use App Store profile, not development/ad hoc/enterprise'
assert p['ExpirationDate'].replace(tzinfo=datetime.timezone.utc)>datetime.datetime.now(datetime.timezone.utc), 'Provisioning profile expired'
PY
uuid=$(/usr/libexec/PlistBuddy -c 'Print UUID' "$plist")
mkdir -p "$HOME/Library/MobileDevice/Provisioning Profiles" "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles"
cp "$profile" "$HOME/Library/MobileDevice/Provisioning Profiles/$uuid.mobileprovision"
cp "$profile" "$HOME/Library/Developer/Xcode/UserData/Provisioning Profiles/$uuid.mobileprovision"
password="$(openssl rand -hex 24)"
security create-keychain -p "$password" "$keychain"
security set-keychain-settings -lut 3600 "$keychain"
security unlock-keychain -p "$password" "$keychain"
security import "$cert" -P "$IOS_CERT_PASSWORD" -A -t cert -f pkcs12 -k "$keychain"
security set-key-partition-list -S apple-tool:,apple:,codesign: -s -k "$password" "$keychain" >/dev/null
security list-keychains -d user -s "$keychain" "$HOME/Library/Keychains/login.keychain-db"
# Match the exact imported distribution identity to the profile certificate.
identity=$(python3 - "$plist" "$keychain" <<'PY'
import sys, plistlib, hashlib, subprocess, re
with open(sys.argv[1], 'rb') as f: p=plistlib.load(f)
allowed={hashlib.sha1(c).hexdigest().upper() for c in p['DeveloperCertificates']}
output=subprocess.check_output(['security','find-identity','-v','-p','codesigning',sys.argv[2]],text=True)
matches=[h for h,n in re.findall(r'\b([A-Fa-f0-9]{40})\s+"([^"]+)"',output) if h.upper() in allowed and n.startswith(('Apple Distribution:', 'iPhone Distribution:'))]
assert len(matches)==1, 'Expected one valid distribution identity matching provisioning profile'
print(matches[0])
PY
)
printf 'LIFELY_SIGNING_IDENTITY=%s\n' "$identity" >> "$GITHUB_ENV"
# Target-specific signing avoids forcing app profiles onto CocoaPods targets.
PROFILE_UUID="$uuid" SIGNING_IDENTITY="$identity" ruby -rxcodeproj -rjson -e '
 project = Xcodeproj::Project.open(Dir["ios/*.xcodeproj"].fetch(0))
 target = project.targets.find { |t| t.product_type == "com.apple.product-type.application" }
 abort "Missing application target" unless target
 cfg = JSON.parse(File.read("app.json")).fetch("expo")
 target.build_configurations.select { |c| c.name == "Release" }.each do |c|
   c.build_settings["MARKETING_VERSION"] = cfg.fetch("version")
   c.build_settings["CURRENT_PROJECT_VERSION"] = cfg.fetch("ios").fetch("buildNumber")
   c.build_settings["CODE_SIGN_STYLE"] = "Manual"
   c.build_settings["DEVELOPMENT_TEAM"] = ENV.fetch("APPLE_TEAM_ID")
   c.build_settings["CODE_SIGN_IDENTITY"] = ENV.fetch("SIGNING_IDENTITY")
   c.build_settings["PROVISIONING_PROFILE_SPECIFIER"] = ENV.fetch("PROFILE_UUID")
 end
 project.save
'
printf 'LIFELY_PROFILE_UUID=%s\n' "$uuid" >> "$GITHUB_ENV"
rm -f "$cert"
