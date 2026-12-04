# BitLife reference study and Lifely feature-gap register
Reviewed 2026-12-04. External product documentation and community guides are references, not a claim to have played or reverse-engineered every paid expansion. No BitLife prose, assets, brand, or exact scenario content should enter Lifely. Community comments are qualitative, not representative survey data.

## References
- Official product positioning: https://bitlifeapp.com/ and https://apps.apple.com/us/app/bitlife-life-simulator/id1374403536
- Official FAQ (job packs, heirlooms, rewind, customization): https://bitlifeapp.com/help/
- Activity and education descriptions: https://bitlife-life-simulator.fandom.com/wiki/Activities ; https://bitlife-life-simulator.fandom.com/wiki/Education
- Expansion inventory (secondary): https://lifesim.com/bitlife-guides/job-packs
- Movie Director, Magic, Vampire, combat: https://bitlifeapp.com/whats-new/movie-director-expansion-pack-is-coming-to-bitlife/ ; https://bitlifeapp.com/whats-new/magic-mode-is-out-now ; https://bitlifeapp.com/whats-new/vampire-mode/ ; https://bitlifeapp.com/whats-new/ultimate-fighter-mode
- Community usability feedback: https://www.reddit.com/r/BitLifeApp/comments/c346io ; https://www.reddit.com/r/BitLifeApp/comments/1omw4hy ; https://www.reddit.com/r/BitLifeApp/comments/1ql0dru/best_worst_of_bitlife/

## Audit (source presence is not proof of enjoyable gameplay)
| Area | Lifely evidence | Next gap or refinement | Priority |
|---|---|---|---|
| New/continue/load | App.js; ModeMenu; life-navigation; randomized birth | Actual native verification, safe cancellation, cross-mode resume | P0 |
| Favorite activities | New QuickPlay + quick-play, previously no equivalent shortcut preferences verified | Persist per mode; grow beyond eight repeatable actions only after testing | P0 |
| Occupation | engine commands; careers; career chapters, campaigns and workplace sagas | Current role and common action first, school grades and actual career progression | P0 |
| School | school-social, school-arcade, academic-challenges, everyday scenes; cliques/elections/classmates | Named teachers, richer school institutions, graduated friendships and part-time work; audit actual coverage before adding | P1 |
| Relationships | relationships, romance-family, dynamic-npc-families, social circles, family transitions | Short direct interactions and clearer profiles; meaningful consequences, contact search and family continuity | P0 |
| Assets | finance, connected-economy, property-market, luxury-lifestyle, global-markets, estate-plans | Cash and quick routes first; ownership detail, recurring asset upkeep and transactions | P0 |
| Vehicles and licenses | luxury transport assets confirmed; no dedicated license mechanics found in engine scan | Verify normal vehicle purchase and license flow; if absent, add transport progression as one coherent feature | P1 |
| Part-time work | one-off side job command from age 16 | Verify whether persistent hourly work alongside education/employment exists; if absent, add schedule/pay/stress tradeoffs | P1 |
| Health and recreation | rest/exercise/learn, clinic if condition, open-lifestyle, pets, outings, hobby circuits | Everyday medical, wellness and leisure choices discoverability; avoid arbitrary stat grinding | P1 |
| Pets | engine cat/dog adoption and care, two living-pet limit | Expand companion relationships, veterinary and adoption stories after verification | P2 |
| Jobs/special professions | careers, sport contracts, celebrity, political systems, creative productions | Audit distinct playable paths including music producer, spaceflight, fashion, medical and public service rather than merely job titles | P2 |
| Film director | creative-productions includes casting, filming, editing and distribution | Already present; strengthen cast/team relationships and awards, accessible entry point | P2 |
| Rental/investment | property-market, global-markets, portfolio and rental commands | Already present; improve presentation, ownership and practical decisions | P1 |
| Business | corporate-empires, product-launch, living-economy, business-empire | Already present; prioritize shop-floor decisions, employee interactions, outcomes | P1 |
| Crime and justice | justice-journey plus legal consequences | Verify depth of prison/rehabilitation/reentry, avoid procedural real-world wrongdoing instructions | P2 |
| Collecting and legacy | replay-collection, memory archive, estate plans, luxury collections and inherited story records | No dedicated random physical heirloom inventory confirmed; design original inheritable keepsakes and inspection/trade/recollection | P1 |
| Rewind | Alternate Destinies fork/checkpoints; Classic replay settings | No Classic undo feature confirmed; consider opt-in practice timeline or one-year rollback with collection integrity | P2 |
| Challenges | existing challengeProgress and albums; arcade milestones | Discoverable rotating challenge board, local offline tracking; avoid mandatory streaks or paid access assumptions | P1 |
| Expansion-specific professions | current catalog includes substantial specialist careers, original fictional protagonists | Dedicated museum management, sanctuary/zoo, racing, investigative career, resort/entertainment management and specialized combat not verified as complete; audit independently | P3 |
| Fantasy | Alternate Destinies original fictional universes | Keep fantasy mechanics optional and separate from realistic life; no need to copy Magic/Vampire products | P3 |
| Geography | six country starts and international-life | Localized institutions, costs and country-specific narratives; avoid pretending every country is modeled | P2 |
| Accessibility & settings | theme/sound/vibration and interface tokens | Native VoiceOver, scalable text, contrast and clear save recovery | P0 |

## Release ordering
P0 = required for next playtest; P1 = depth that improves ordinary lives; P2 = expanded long-term play; P3 = optional large packs. Do not add every competitor feature before testing the core loop. First demonstrate an actual user can create, reroll, load each save, act, understand consequences and return to their life without assistance. Keep existing save identities, mode isolation and Mandarin content. No monetization changes or copied competitor assets.
