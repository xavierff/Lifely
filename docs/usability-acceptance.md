# Lifely 3.1 usability acceptance checklist

Goal: every player can tell what to do, where a screen leads and what happened after an action. A screen is not complete merely because a button exists or a simulation test passes.

## Design rules
- Continue, New Life, Load Life are separate actions. Never use "Load" to mean switching to a mode.
- New Life is an actual randomized character preview. Randomize changes the character without writing a save; Start commits exactly the preview. Display the real initial stats and family. Customization is optional.
- The save directory lists named characters across modes. Use the selected mode, slot and identity, validate the save and preserve the other slots. Protect corrupt and recoverable records. Explicitly name any replacement target.
- Compact 44pt or larger touch targets, short labels, clear back action, no horizontal overflow at 320px. Use contrast-aware color as well as text. Keep technical information and lengthy explanations secondary.
- Show one obvious next action per playable screen. Retain deep mechanics behind optional pages rather than placing every system on the main screen.
- No new content counts are a substitute for human playtesting.

## Screen-by-screen work
| Screen/phase | Target | First-pass status |
|---|---|---|
| Launch and resume | Automatically resume the selected existing life; first-run random preview; obvious global load action | New preview and load entry implemented; audit device relaunch and abandoned drafts |
| Main menu | Continue, New, Load first; collections and settings compact; more options collapsed | Implemented |
| New Life | Actual stat bars, reroll, start, clear mode change, optional customization | Implemented for Classic/Mandarin |
| Load Life | Named list across all three modes, filter, age/country/status, exact slot selection | Implemented; test protected/recovered/legacy records and failed writes |
| Game modes | Short choice rows with separate New and Load actions | Implemented |
| Life journal | Prioritize first-person story, choices and results; reduce repeated identity labels | Shared header tightened; complete visual review outstanding |
| Occupation/education | Student or current job first; reachable actions before catalogs; qualification detail separate | Shared root rows tightened; individual action and detail review outstanding |
| Relationships | Names/roles/mood first; useful relationship actions, less duplicated information | Shared root rows tightened; profile action review outstanding |
| Assets/finance | Cash/net worth and quick actions first; advanced finance as optional detail | Shared root rows tightened; balance/transaction screens review outstanding |
| Activities/arcade | Browse by playful activity; clear eligibility; start/score/replay/exit | Shared root rows tightened; every game and result screen review outstanding |
| Decision and consequence | Visible story, short choices, actual consequences and immediate continuation | Preserve existing story spotlight; device review outstanding |
| Mandarin | Same life UX; show only requested learning assistance; exact story/choice/outcome language | Navigation/preview shared; every learning level and tool review outstanding |
| Alternate Destinies | Compact mode header; actual randomized protagonist and stats; start explicitly; load exact timeline | Implemented first pass; branch/archive/board/ending reviews outstanding |
| Collections | Compact totals, search, filters; unlock results real | Compact album first pass |
| Settings, accessibility, dark mode | Clear toggles and grouping; restore settings; avoid jargon | Full screen review outstanding |
| Death and next generation | Clear ribbon/outcome, new life, continue as heir; history optional | Existing ending retained; visual review outstanding |
| Error/recovery | No silent overwrite; named explicit replacement; accessible recovery | Validated directory and identity routing implemented; browser/native failure-path testing outstanding |

## Release acceptance
- Fresh install, upgrade with occupied saves, restart after reroll, cancel and resume; verify saved bytes before and after loading every mode.
- All preview numbers equal initial persisted stats. Repeat randomized rolls and make sure explicit customization survives.
- Browser narrow/normal-width screenshots; native iPhone checks including safe areas, font sizes, VoiceOver, light/dark mode, keyboard, loading and offline.
- Play at least one complete childhood-to-adulthood flow, one Mandarin life, one fictional timeline and representative mini-games. Record player confusion and actual enjoyment.
- All regression checks green before merge, then a fresh native build and TestFlight playtest. Do not declare BitLife parity from test counts.
