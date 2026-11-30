# Competitive review and publication checklist — 1.94.0
Sources reviewed 2026-11-30: https://apps.apple.com/us/app/bitlife-life-simulator/id1374403536 and https://play.google.com/store/apps/details?gl=us&hl=en&id=com.candywriter.bitlife . BitLife markets broad annual roleplay, recurring challenges, education/careers/relationships, fame and chaotic choices; store history advertises music producer and movie director expansions. This is public listing evidence, not hands-on testing or complete competitor inventory.

| Area | Lifely evidence | Remaining gate |
|---|---|---|
| Annual life and replay | Runtime catalog, seeded longevity, original stories, difficulty, endings and dynasty | Human assessment of repetition, comedy and surprise |
| Relationships and school | Existing NPC memories, school cliques, election, later alumni, identity-bound followups | Adult classmates are not full independent household NPCs |
| Careers and business | Interactive sports matches, tour/film production, pricing, product studio, career changes | Full employee rosters, negotiation depth, richer production presentation |
| Discovery and controls | Activity search, focused dashboard, category counts, near-top outcomes | Measure taps/time to meaningful decision on physical phones; screen reader and font scaling |
| Alternate Destinies | Three original characters and separate saves; independent fictional stories | Native acceptance; no claim BitLife lacks any particular mode |
| Reliability | Automated regression and seeded audit, backup recovery | Signed device installs, offline/restart and migration checks; independent human feedback |

## Human comparison protocol
Recruit 5–10 consenting testers, counterbalance play order, compare same goals for 20 minutes per game: school friendship, ordinary employed adult, creative/sports career, small business, relationship conflict, family succession where practical. Record completion, navigation taps, time to first meaningful choice, meaningful alternatives, enjoyment, readability, perceived repetition, bugs, save recovery, and intent to return; include exact version/device. Report median and range plus qualitative comments. Use equal access assumptions and distinguish paid features. No invented scores, no superiority claim until results exist.

## Candidate gate
1. Merge only exact-head green checks, record commit/version/build. Run npm run release:preflight and npm run audit:release from clean clone; retain JSON logs. Review dependencies/lockfile availability; do not claim reproducible locked build without lockfile.
2. Local macOS: Node >=22.13, npm install, npx expo install --check, npx expo prebuild --platform ios; open ios/*.xcworkspace, verify team, bundle com.xavierff.lifely and available build number; Archive > Distribute > App Store Connect upload. See docs/1.81.0_PUBLICATION.md. No cloud credits required for local archive. Android later: local prebuild and signed AAB with owner keystore.
3. Native acceptance: iPhone small/large and iPad, Android small/large; check touch, safe areas, rotation, text scaling, VoiceOver/TalkBack, sound/mute, reduced motion, offline, save restart, three real slots/eight fictional slots, pending scenes, transfer and recovery. Run matched gameplay scenarios above. Record pass/fail, screenshots and device/version. No real-device results yet.
4. Store: verify unique name, app record, build number, privacy/support URLs, age rating based on actual mature/simulated activities, privacy declarations and SDK behavior, rights, screenshot requirements and review notes. No live listing or publishing performed. Do not assume privacy declarations or pricing. Owner must authorize signing and submission.
