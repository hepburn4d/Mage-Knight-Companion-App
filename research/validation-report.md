# Repository Data Validation Report

**Validation date:** 2026-12-14  
**Repository:** `hepburn4d/Mage-Knight-Companion-App`  
**Project version:** v0.1.0 · Design foundations

## Automated checks performed

All 16 repository JSON files were fetched from GitHub and parsed successfully. The original 13 files plus `data/rules/core-reference.json`, `data/rules/apocalypse-dragon-reference.json` and the current rules index are included below:

- `data/references/sources.json`
- `data/heroes/catalog.json`
- `data/rules/catalog.json`
- `data/scenarios/official-solo-catalog.json`
- `data/scenarios/base-game-solo.json`
- `data/scenarios/volkare-solo.json`
- `data/scenarios/shades-of-tezla-solo.json`
- `data/scenarios/apocalypse-dragon-solo.json`
- `data/progression/core-progression.json`
- `data/campaigns/apocalypse-dragon-campaigns-solo.json`
- `assets/manifest.json`
- `data/opponents/standard-dummy.json`
- `data/opponents/proxy-player.json`
- `data/rules/core-reference.json`
- `data/rules/apocalypse-dragon-reference.json`

### Results

| Check | Result |
|---|---|
| JSON syntax | 16 of 16 files valid |
| Source registry | 20 source records |
| Hero catalogue | 8 official playable Heroes |
| Rules topic index | 31 topics (partial record coverage) |
| Dedicated solo scenario catalogue | 17 unique scenarios |
| Solo opponent engines | Standard Dummy Player and optional Proxy Player structured separately; Volkare has its own scenario engine data |
| Campaign definitions | 2 |
| Campaign sections | 13 |
| Campaign scenario references/options | 18 |
| Campaign score bands | 72 rows; inclusive, contiguous and complete for integer scores |
| Campaign transition targets | All section targets resolve |
| Structured data source IDs | All checked IDs resolve, including the community Q&A secondary clarification reference in progression data |

No JSON syntax errors were found in this check.

## Additional domain specification

- `research/opponent-state-machines.md` now separates Standard Dummy, Volkare Return/Quest and Proxy Player into distinct state machines. It includes future acceptance test vectors and explicitly records the physical-map automation boundary.
- This is a design/domain specification, not executable application logic or an executable test suite.

## Rules-data qualifications

- Fame levels 1–10 have row-start values transcribed from a photograph of the physical board. These remain pending confirmation against the owner's own component.
- The supplied community Q&A compendium records that Hero level is capped at 10 while Fame can exceed the printed track. This is retained as a secondary clarification, not promoted to publisher-authoritative wording. The app data preserves numeric Fame and does not assume how a physical marker should be moved beyond the track.
- Reputation track spaces and the starting position remain visual transcriptions pending owner-board cross-check.
- Volkare Race Level score multiplier mapping remains unresolved where the official source wording does not explicitly map the three multipliers to named levels.
- Complex map-dependent scenario procedures remain player-confirmed; the companion will not simulate the physical map.

## Scope and testing limitations

This validates repository JSON syntax and selected data relationships only. It is not an application test; no app runtime exists yet.

No HTML/CSS/JavaScript feature code has been created. GitHub Pages deployment and browser/mobile testing have not begun.

## Next work

1. Cross-check Fame and Reputation board positions against the physical component when convenient.
2. Complete official core-rule coverage and verify expansion-specific additions and scenario overrides.
3. Add further domain acceptance tests and validate all structured data relationships.
4. Finalise the architecture and design-system review package.
5. Only then begin the application shell and first feature slice.
## Official core-reference records (new)

- `data/rules/core-reference.json` contains 12 records derived from the official Ultimate Edition Rulebook, printed pp.1 and 4–11.
- `data/rules/catalog.json` now contains 24 searchable topic entries and links the authored core records; its status is `partial_records`.
- The authored records cover Game Flow, Game Setup, Round Sequence, Deed Cards, Using Units, Using Skills, Using Mana, Fame and Level Up, Reputation and Influence, A Player's Turn, Movement, Interacting with Locals, Combat, End of the Turn, and Wounds and Healing.
- The records are concise original summaries with source IDs, printed pages, applicability, exceptions and related-rule references. They do not replace scenario rules or Site Description cards.
- The core setup and progression topics now have records. The numeric Fame row starts and exact Reputation track labels remain component-photo transcriptions pending owner-board confirmation. Expansion-specific additions and overrides are not yet fully authored.
- This is a content-authoring milestone, not an application runtime or browser test.


## Latest rules-data validation

The three rules files were fetched again from the repository and parsed as JSON. All 22 authored records reference a registered source ID. All related-rule IDs resolve to catalogue topics, and every catalogue link to a record in `core-reference.json` resolves. Result: no missing source IDs, related topics or record references.
## Expanded official core-reference coverage

The core-reference file now contains 15 records. Three additional records cover Combat (printed pp.8–10), End of the Turn (p.11), and Wounds and Healing (p.11). The rules catalogue links these records under the existing topic IDs; no new topic IDs were needed. Source/page provenance and explicit exceptions are retained. Remaining rule topics include full game setup, detailed Fame/level progression, Reputation track detail, and expansion-specific additions/overrides.



## Latest core-reference validation

The core-reference file contains 15 records and the Apocalypse Dragon expansion-reference file contains 7 records, for 22 authored records in total. The rules catalogue contains 31 topics. All records were checked against the registered source ID set; all related-rule IDs resolve to catalogue topics; and all catalogue links to records in `data/rules/core-reference.json` resolve. No missing references were found. The official Ultimate Edition rulebook confirms the central starting Reputation space and the general level-up/interaction procedures. Numeric Fame row starts and duplicate Reputation track positions remain explicitly marked as visual transcriptions pending owner-board confirmation.


## Apocalypse Dragon expansion-reference validation

Both rule-reference JSON files and the 31-topic catalogue were fetched and parsed. All 22 authored records reference registered source IDs. Every related-rule ID resolves to a catalogue topic, and every catalogue record-file link resolves to a record ID. No missing source IDs, related topics or record links were found. The Apocalypse Dragon records are summaries of the supplied official rulebook, not a complete transcription of every expansion rule.
