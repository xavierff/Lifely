# Mandarin Life — development contract

Release target 2.3.0 (114), draft only. Preserve Classic Life and Alternate Destinies, the realistic engine, scenario IDs, effects, random stream, and existing save keys. Mandarin Life has its own three slots and profile. The learning notebook is shared only across Mandarin lives. Beginner always shows English context and complete Hanzi/Pinyin/English vocabulary. The five-level policy is established now; later levels remain clearly unavailable until their authored content is complete.

1. Continue Classic Life narrative, design and meaningful choice improvements, with shared engine changes benefiting Mandarin Life.
2. Three-mode navigation, independent saves and learning settings (initial implementation).
3. Bilingual scenarios, choice phrases, journal vocabulary, tappable word details; translate all original scenario cards in stable-ID batches, verify choices against source. Distinguish curated lexical matching from authored translations; do not count a fallback as a full translation.
4. Pronunciation, spaced active recall and adaptive suggestions; never penalize help or change the simulation outcome. Native voice verification required.
5. Immersive interactive conversations and everyday life activities through existing simulation systems.
6. Cultural content, learning analytics and opt-in Hanzi Screen vocabulary integration.

Beginner first; expand to 500+ reviewed words and full scenario coverage before calling it complete. Subsequent levels share the same gameplay, with progressively richer language. Review human-readable Pinyin, natural Chinese and meaning accuracy; no HSK-equivalence claim. No network service or paid API required for the initial vocabulary layer.

## Character branding and original opening-card translation pass

New Lifely character artwork: original generated illustration simplified into a limited-palette asset for clarity at small sizes. iOS opaque RGB PNG and Android transparent foreground PNG at 1024 × 1024. The existing launch screen imports the updated icon. Existing 538 vocabulary entries preserved. Added 20 authored choice-translation cards (stable IDs 70–89), now 90 total. Corrected browser regression selectors to scope them to the active independent life. Native icon appearance and Mandarin pronunciation require device testing.

## Optional recall practice

Saved words can be reviewed in short rounds of ten. Hanzi and Pinyin appear first; reveal English before self-rating. A remembered word advances through 1, 3, 7, 14 and 30 day intervals; a missed word is due after ten minutes. Review data persists with the Mandarin notebook, remains separate from simulation difficulty and saves, and is not a certified mastery measure. Existing notebooks migrate without data loss. Storage read failures prevent overwrites; write failures expose a retry action. Native pronunciation remains pending.

## Listening and recognition

Optional ten-question contextual practice alternates listening and Hanzi recognition, with four unique meaning options and immediate feedback. Native device speech uses Expo Speech SDK 58 with explicit Mandarin voice preference, normal and slower playback, cancellation and an accessible text alternative. Listen to authored choices outside simulation choice buttons. Device voices vary; no naturalness, offline availability, silent-mode playback or native-device verification claimed. Practice scores are session-only and do not affect character state.

## Everyday conversation activities

Eight authored situations, two choices per turn, 32 complete routes. Every line includes Hanzi, Pinyin and English with optional device speech. Both responses are valid role-play decisions, not right/wrong questions. Completion is tracked in the shared Mandarin learning notebook; replay is allowed. Activities are optional and do not change life statistics or random outcomes. Market dialogue uses mainland Chinese jin (500 g). These are curated conversations, not open-ended AI or actual NPC interactions.

## Progress and cultural practice

Five additional authored culture situations (13 total; 52 complete routes). Notes describe common customs without treating them as universal. Conversations are ordered by character age, employment and unfinished practice; all remain available. A progress panel shows saved and reviewed words, due words, completed situations and a five-activity local-day goal. Review ratings, answered practice questions and completed conversations count as activities, not verified mastery; replay counts toward daily practice but unique completion remains deduplicated. Daily counts retain 60 date keys. No change to engine outcomes.

## Linked bilingual story arcs

Authored cards 90–119 cover 15 long-term story arcs and follow-up events. Added 30 story descriptions and 60 choice phrases; total authored choice cards 120. English remains visible in Beginner. A story translation appears only for an exact source-prompt match, avoiding inaccurate translations of personalized prompts; other prompts retain English and contextual vocabulary. Existing engine, arc delays, choices and effects remain unchanged. Journal narrative translation is separate unfinished work.

## Original opening stories

All 90 opening-card English prompts now have exact-source authored Simplified Chinese and Pinyin descriptions. Together with linked cards 90–119, this brings prompt and choice coverage to 120 original cards. This is a source-identity and completeness pass, not independent human linguistic certification. Dynamic narrative and life-journal translations remain pending.

## 200-card bilingual milestone

Cards 120–199 add 80 exact-source story descriptions and 200 authored choice phrases (40 two-choice cards and 40 three-choice cards). Total 200 bilingual cards and 440 translated choices. Original effects, IDs and all choices remain unchanged. Automated coverage tests verify structure and source identity, not independent language certification.

## Complete static journey batch

Cards 200–277 add 78 bilingual prompts and 186 translated options, including all 12 four-card branching journeys (preparation, assessment, success and setback). Totals: 278 cards and 626 translated choices. Cards from 278 onward introduce personalized saga templates; their runtime name substitution requires separate translation support. No engine changes or independent linguistic certification.

## Personalized saga translation

All six five-stage saga templates (IDs 278–307) are authored: 30 prompts, 60 choices; totals 308 prompts and 686 choices. The UI uses the engine's actual saga participant name and verifies the rendered English source paragraph before substituting the name in Mandarin/Pinyin. Names remain unchanged rather than inventing Chinese transliterations. Former-partner suffix has an authored translation; appended dynamic life context remains explicitly English-only. Gameplay decisions, effects, RNG and saves are unchanged. Runtime matching and independent linguistic review still require verification.

## 500-card milestone: activity variants

48 authored task translations across childhood, school, education and career, composed with four shared scenario structures and 13 translated decision phrases. This covers 192 generated cards (IDs 308–499) and 576 decision occurrences, not 192 independently written narratives. Total 500 bilingual cards, 1,262 translated decision occurrences. Exact source matching tests cover each generated card. Static story translations now also render when the original paragraph is followed by separate English-only life context, explicitly marked partial. No engine changes. Linguistic and native-device review remain pending.

## 1,000-card milestone

All remaining 125 activity premises across business, finance, relationships, family, friendship, health, creative work, community, pets and later life now have authored Mandarin/Pinyin task phrases. Four shared structures and translated decision phrases expand those into 500 cards and 1,500 decision occurrences, completing the entire 692-card activity-variant group. Totals: 1,000 authored/composed bilingual base prompts and 2,762 decision occurrences. These are not 500 separately authored narratives. 263 specialized cards remain, as do dynamic context, journal, independent linguistic review and device verification. No engine or save changes.

## Specialized drama batch

IDs 1000–1035: 36 independently authored dramatic events and 108 decision options translated in full. Total 1,036 bilingual base prompts and 2,870 decision occurrences. Preserved fictional framing, all three original choices, exact prompt identities and unchanged gameplay effects. Remaining specialized groups require their own authored translations; dynamic context and journals are separate. Independent linguistic and device review pending.

## Specialized world-event translations

IDs 1036–1083: all 48 independently authored world events and 144 decision options in entertainment, sports, politics, royalty, travel and dynasty. Total 1,084 bilingual base prompts and 3,014 decision occurrences. Exact source identity, original domain gating, all choices and effects preserved. No simulation or save changes. Independent linguistic and device review pending.

## Recurring-character stories

25 original character-drama prompts and 75 choices (IDs 1084–1108) cover athlete rivals, political rivals, agents, family conflicts and inherited promises. Total 1,109 bilingual base cards and 3,089 decision occurrences. Engine exposes read-only character context for Mandarin mode. Four canonical family promises and the default have authored translations; unknown promise values fail closed. Actual NPC names are preserved, and source text must match before rendering. Appended life context remains English and labeled partial. No changes to decision outcomes or save format. Independent language and native verification remain pending.

## Everyday surprises

Translated all 12 independently authored everyday surprise starts and their 24 alternative follow-up cards (IDs 1109–1144), with 84 choice phrases. Total 1,145 bilingual base cards and 3,173 translated decision occurrences. No changes to original branching, timing, probabilities, effects, or save format. Independent linguistic review and physical-device verification remain pending.

## Personal drama and relationship context

IDs 1145–1168 translate all eight social drama openings and sixteen alternate follow-ups, with 56 choices. Actual bound contact, six canonical personality traits and four trust/tension statements are translated together; all rendered English text must match. Former-contact fallback is explicitly translated. 24 x 6 x 4 = 576 combinations covered by the added regression test. Total 1,169 bilingual base scenarios and 3,229 decision occurrences. No simulation effects or save changes; unknown context retains English. Independent linguistic and native review remain pending.

## Consequential comedy

All ten wild-life openings and twenty alternative follow-ups (IDs 1169–1198) have authored story and choice translations: 30 cards, 70 decision occurrences. Total 1,199 bilingual base scenarios and 3,299 translated decision occurrences. Original follow-up identities, conditions, effects and save format preserved. 64 specialized cards remain (24 fortune and 40 autobiography). Independent language and native-device verification remain pending.

## Fortune stories and second chances

Translated all eight original fortune openings and sixteen follow-up cards (IDs 1199–1222), including 56 decisions. Total 1,223 bilingual base scenarios and 3,355 translated decision occurrences. Arabic-numeral financial amounts in Mandarin text match the original English exactly, and spoken Pinyin forms are authored. Preserved fictional framing, gating, retirement and job state, cash effects, and original branching. No simulation code or save changes. Forty autobiography cards remain. Independent language review and device verification remain pending.

## Complete base-scenario catalog

IDs 1223–1262: all ten first-person autobiography openings and their thirty alternative future chapters, 40 cards and 90 choices. The catalog now contains 1,263 base prompts and 3,445 decision occurrences in Simplified Chinese and Pinyin. Added a full-catalog regression test against every actual engine event and choice. The first-person wording is retained; the separately authored autobiography outcome sentences and general dynamic journal narration are not yet translated. Exact-source checks retain English for unmatched dynamic text. This milestone covers base scenario data, not the entire interface, all journal text, or independent linguistic certification. No engine or save changes; native testing remains pending.

## Bilingual autobiography journal: first batch

90 actual first-person decision outcomes across the 40 autobiography cards now have authored Mandarin/Pinyin translations. Exact original decision-summary and full saved narrative matches are required; older matching entries work without a save migration. Both the full narrative timeline and searchable journal display bilingual memories in Mandarin mode only, with optional normal/slow playback via the existing phrase panel. Unmatched and generic dynamic journal entries remain English. Tests validate every actual engine autobiography outcome and reject stale, altered, redundant or incomplete records. No engine or save format changes. Full journal coverage, human language QA and native tests remain pending.

## Interactive sentence construction

52 manually segmented beginner sentence exercises (12 everyday examples, 40 exact autobiography outcomes). Eight-question rounds prioritize verified recorded decisions. Hanzi tiles, optional Pinyin, next-word hint, clearing and retrying, target-order feedback, grammar notes, normal/slow speech, unassisted target-order score, and missed-sentence review. Correct solutions count once per round/retry sequence toward daily activity. Other plausible word orders are not claimed to be grammatically wrong. Practice has no simulation effects. Corrected journal playback panel heading. Added source/segmentation, invalid answer, history isolation and browser interaction tests. Native and independent language review pending.

## Practical vocabulary expansion

Expanded from 538 to 1000 curated word and expression records (+462), retaining every existing ID and entry. New entries have distinct Hanzi forms relative to existing entries and each other; existing synonym variants remain. Covered everyday grammar, core verbs, adjectives, shopping, home, travel, health, recreation, relationships, work, finance, civic life and family heritage. Notebook and existing review/practice engines consume the same catalog. Regression coverage checks identity, lookup and data completeness. This is not an official HSK list; independent linguistic and native QA remain pending.

Ambiguous standalone English aliases are excluded from automatic contextual hints where they could give misleading or repetitive matches; the corresponding words remain available in review and practice. Added full-catalog notebook browsing, Hanzi/Pinyin/English search, and pagination. The existing 1,000-record milestone does not include the additional proposed grammar-particle/classifier batch. Corrected lookup-test import before release.

## Conversations with existing NPCs

Six authored relationship dialogue topics, 24 two-reply routes, six personality introductions and a trust/rivalry-aware alternative. Living eligible characters from the current saved life appear by actual name and role. Age and employment gate school/work practice. Toolbar and relationship detail entry points; Hanzi/Pinyin/English and normal/slow audio. Practice progress and last two reply indices persist separately by life ID, contact ID and topic (bounded 300 records), with a replay reminder. No simulated relationship, scheduling, finances or engine RNG changes. Generic 13 situations remain separate. School/work dialogues can use eligible friends; only contacts present in game.people are listed, not every external autonomous character registry. Authored practice, not AI/free text or actual events. Tests for all paths, saved-life isolation, eligibility, read-only context and browser completion added. Independent linguistic and native QA pending.

## Adaptive practice

Persisted per-item listening, recognition and sentence first-attempt results (correct, assisted, missed), last five outcomes and lifetime counts. Up to four difficult words in a ten-question round and four difficult sentences in an eight-question round, with remaining questions rotated; weak items retire from priority after two consecutive clean successes. Recognition Pinyin fades after two clean responses and remains revealable. Sentence Pinyin remains available by default; next-word hints and answer reveals are tracked separately from clean target-order solutions. Progress dashboard reports first-attempt target accuracy and recommends next activities. No speaking proficiency claims, no automatic higher-level unlock, no life statistics changes. Tests cover invalid input, isolation, migration, adaptive scheduling and support. Native and independent linguistic review pending.

## Elementary learning level

Beginner and Elementary are selectable without resetting simulation or learning progress. Elementary displays verified Mandarin story first with Pinyin and on-demand English; untranslated suffixes or unmatched narratives stay visible. Decision text remains bilingual with Mandarin first, including original effects and accessibility labels. Sixteen additional five-to-seven tile sentence exercises (68 total), default hidden tile Pinyin in Elementary, and optional Pinyin in recognition. Beginner keeps its 52-exercise pool. Settings persist with existing learning data; Intermediate, Advanced and Immersion remain unavailable. Added selection, safety fallback, rotation and browser switch tests. Elementary is a learning presentation level, not certified HSK coverage; conversation and journal translations still use the same shared bilingual catalog. Independent linguistic and native QA pending.

## Intermediate learning level

Third selectable level: verified Mandarin-first story, on-demand story and translated-choice Pinyin, optional English story, unchanged bilingual decision meanings and untranslated context. Sixteen new sentence constructions (84 total) and level-safe retry/rotation; Beginner 52 and Elementary 68 unchanged. Twelve original fictional life passages in two rotating six-question reading rounds, Mandarin questions and choices, optional Pinyin, translation and audio marked as assistance; feedback and unassisted score, one learning activity per completed round. Reading scores are session-only, not persistent per-item adaptive statistics. No simulation effects or save-key changes. Shared conversation and journal catalog; no certified HSK equivalence. Native and independent linguistic QA pending.

## Advanced learning level

Fourth selectable level. Verified stories and decisions are Mandarin-first; English choice meanings and Pinyin are optional, untranslated choices and decision consequences remain visible. Existing everyday and NPC dialogue now has a Mandarin-only default with reversible English/Pinyin help, retaining both valid branches and existing progress. Sixteen additional grammar/idiom sentence tasks (100 total), twelve original inference and pragmatic-language reading passages (24 available at Advanced), with explanations and contextual expressions after answering. The existing lower-level pools and save keys are unchanged. Advanced uses the shared story and conversation catalog, not a separate complete graded curriculum. Reading scores remain session-only; no simulation changes, no certified HSK equivalence; native and independent linguistic review pending.

## Immersion learning level

All five levels are selectable. Mandarin toolbar, stories and decision text, dialogue replies with optional bilingual help, 65 authored Mandarin definitions for existing words (unknown definitions fall back to English/Pinyin), 16 new Chinese-prompt sentence tasks (116 total), and 8 contextual reading tasks with Mandarin feedback (32 total). Chinese prompts and explanations are limited to the authored Immersion content; other pools use existing English instructions. Shared game interface, untranslated dynamic content, and gameplay consequences remain in English where no verified translation exists. No new simulation effects, save keys, or certified HSK mapping. Native and independent language QA pending.
