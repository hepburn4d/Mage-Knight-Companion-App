# Repository Data Validation Report

**Validation date:** 2026-12-14  
**Repository:** `hepburn4d/Mage-Knight-Companion-App`  
**Project version:** v0.1.0 · Design foundations

## Automated checks

All 17 repository JSON files were fetched from GitHub and parsed successfully:

- `data/references/sources.json`
- `data/heroes/catalog.json`
- `data/rules/catalog.json`
- `data/rules/core-reference.json`
- `data/rules/lost-legion-reference.json`
- `data/rules/shades-reference.json`
- `data/rules/apocalypse-dragon-reference.json`
- `data/scenarios/official-solo-catalog.json`
- `data/scenarios/base-game-solo.json`
- `data/scenarios/volkare-solo.json`
- `data/scenarios/shades-of-tezla-solo.json`
- `data/scenarios/apocalypse-dragon-solo.json`
- `data/progression/core-progression.json`
- `data/campaigns/apocalypse-dragon-campaigns-solo.json`
- `data/opponents/standard-dummy.json`
- `data/opponents/proxy-player.json`
- `assets/manifest.json`

| Check | Result |
|---|---|
| JSON syntax | 17 of 17 files valid |
| Source registry | 20 source records |
| Hero catalogue | 8 official playable Heroes |
| Rules topic index | 58 unique topics; all have a linked rule record or structured data destination |
| Authored rule-reference records | 50 (16 core, 16 Lost Legion, 6 Shades of Tezla, 12 Apocalypse Dragon) |
| Dedicated solo scenario catalogue | 17 unique scenarios |
| Solo opponent engines | Standard Dummy and optional Proxy Player are separate; Volkare has scenario-specific data |
| Campaign definitions | 2 |
| Campaign sections | 13 |
| Campaign scenario references/options | 18 |
| Campaign score bands | 72 rows; inclusive, contiguous and complete for integer scores |
| Campaign transition targets | All section targets resolve |

No JSON syntax errors were found.

## Rules-reference validation

All 50 authored records reference registered source IDs. All related-rule IDs resolve to catalogue topics, and every catalogue record-file link resolves to an existing record. No missing source IDs, related topics or record links were found.

The 16 core records cover Game Flow, Game Setup, Round Sequence, Deed Cards, Units, Skills, Mana, Fame and Level Up, Reputation and Influence, Player Turn, Movement, Interaction, Combat, End of Turn, Wounds and Healing, and Starting at a Higher Level.

The 16 Lost Legion records cover Walls, Mazes and Labyrinths, Deep Mines, Refugee Camp, Thugs and Heroes recruitment, new Unit rules, Banner clarifications, multiple enemy attacks, Elusive, Assassination, Cumbersome and Unfortified abilities, Arcane Immunity, Reputation as a Reward, Cooperative Skills in Solo Play, and new card-effect timing.

The 6 Shades of Tezla records cover faction enemy tokens, Defend/Vampiric/Ambush/Pursuit abilities, faction tokens, Hidden Valley/Graveyard/Necropolis location tiles, Faction Leaders and the publisher FAQ.

The 12 Apocalypse Dragon records cover Faction Tokens, Possessed Enemy Tokens, Psychic Attack and Block, Combat Versus the Apocalypse Dragon, Destroyed Sites, the Four Horsemen, Quest Cards, Coral's Set Aside effect, Oases/Ziggurats/Pyramids, campaign higher-level setup, the optional Multiple Dummy Players variant and the printed publisher FAQ.

These are concise original summaries, not exhaustive transcriptions. Scenario-specific instructions and Site Description cards remain authoritative for their own procedures and exceptions. The 58-topic index has no orphan entries: 50 topics link to authored rule records and 8 link directly to structured opponent, scenario or campaign data. Those eight are deliberately not duplicated as prose rule records.

## Rules-data qualifications

- Fame row-start values for levels 1–10 are visually transcribed and remain pending owner-component confirmation. The supplied image set available during the interaction review contains campaign-book pages, campaign sheets and artwork, but no clear Fame/Reputation board photograph; do not treat these values as verified.
- The Ultimate Edition rulebook confirms the starting Reputation marker is placed on the central 0 space and defines how the interaction modifier is applied. Exact track labels and duplicate L/H positions are not enumerated in the rulebook text; the stored values remain a visual transcription pending owner-board confirmation.
- The community Q&A compendium records that Hero level is capped at 10 while Fame can exceed the printed track. This remains a secondary clarification, not publisher-authoritative wording. Numeric Fame is retained; no physical marker wraparound convention is assumed.
- The progression JSON property is named `transcribed_level_thresholds` to avoid implying that the physical track values have been verified. The validation script checks that these transcribed values are ordered and consecutive; it does not certify their source accuracy.
- The original Shades of Tezla Starting at a Higher Level table lists Regular Units as character level +2; the later Apocalypse Dragon reprint lists character level +1. The structured reference follows the later integrated table and records the discrepancy. The supplied community Q&A identifies +1 as the correction adopted in Ultimate Edition, but remains secondary corroboration.
- Volkare Race Level score multiplier mapping remains unresolved where the official source wording does not explicitly map the multipliers to named levels.
- Complex map-dependent scenario procedures remain player-confirmed; the companion will not simulate the physical map.

## Executable validation

A dependency-free validation script is now available at `tests/validate-data.mjs`. Run it from the repository root with `node tests/validate-data.mjs`. It checks JSON parsing, unique IDs, source provenance, rule-topic links, scenario data-file links, Fame threshold ordering, the recorded Reputation start space, campaign score-band continuity, campaign transitions and the separation of Standard Dummy and Proxy Player definitions. The script has been added to the repository but has not yet been executed in a Node.js runtime in this work session. Its current checks were independently mirrored against the current GitHub data: 17 JSON files parsed, 58 topics all had destinations, 50 records and their source/relation links resolved, and all 18 campaign score tables were found.

## Domain specification

`research/opponent-state-machines.md` separates Standard Dummy, Volkare Return/Quest and Proxy Player into distinct state machines. It includes future acceptance test vectors and explicitly records the physical-map automation boundary. This is a design/domain specification, not executable application logic or an executable test suite.

## Scope and testing limitations

This validates JSON syntax and selected data relationships only. It is not an application test; no app runtime exists yet. No HTML/CSS/JavaScript feature code has been created. GitHub Pages deployment and browser/mobile testing have not begun.

## Next work

1. Cross-check Fame and Reputation board positions against the physical component when convenient.
2. Continue official rule-reference coverage and check scenario data against primary sources.
3. Add executable, dependency-free data and domain acceptance tests.
4. Finalise the design-system and architecture review package.
5. Only then begin the application shell and first feature slice.
