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
- `data/rules/apocalypse-dragon-reference.json`
- `data/rules/lost-legion-reference.json`
- `data/rules/shades-reference.json`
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

| Check | Result |
|---|---|
| JSON syntax | 17 of 17 files valid |
| Source registry | 20 source records |
| Hero catalogue | 8 official playable Heroes |
| Rules topic index | 54 topics; partial record coverage |
| Authored rule-reference records | 45 (16 core, 16 Lost Legion, 6 Shades of Tezla, 7 Apocalypse Dragon) |
| Dedicated solo scenario catalogue | 17 unique scenarios |
| Solo opponent engines | Standard Dummy and optional Proxy Player are separate; Volkare has scenario-specific data |
| Campaign definitions | 2 |
| Campaign sections | 13 |
| Campaign scenario references/options | 18 |
| Campaign score bands | 72 rows; inclusive, contiguous and complete for integer scores |
| Campaign transition targets | All section targets resolve |

No JSON syntax errors were found.

## Rules-reference validation

The 45 authored records reference registered source IDs. All related-rule IDs resolve to catalogue topics, and every catalogue record-file link resolves to an existing record. No missing source IDs, related topics or record links were found.

The 16 core records cover Game Flow, Game Setup, Round Sequence, Deed Cards, Units, Skills, Mana, Fame and Level Up, Reputation and Influence, Player Turn, Movement, Interaction, Combat, End of the Turn, and Wounds and Healing, and the Shades of Tezla Starting at a Higher Level procedure (originally p.13; later integrated reprint in the Apocalypse Dragon Rulebook, pp.19–20).

The 6 Shades of Tezla records cover faction enemy tokens (p.2), Defend/Vampiric/Ambush/Pursuit abilities (pp.2–3), faction tokens (p.3), Hidden Valley/Graveyard/Necropolis location tiles (p.4), and Faction Leaders (p.5), and the publisher FAQ (p.15). The 16 Lost Legion records cover Walls (p.4), Mazes and Labyrinths (p.4), Refugee Camp (p.5), Recruiting Thugs and Heroes (p.5), Enemies with Multiple Attacks (p.5), Arcane Immunity (p.6), Reputation as a Reward (p.6), and Cooperative Skills in Solo Play (p.6), plus Elusive, Assassination, Cumbersome and Unfortified enemy abilities (p.5), Deep Mines (p.4), special Unit rules (p.5), Banner clarifications (p.5), and new card-effect timing (p.6). The 7 Apocalypse Dragon records cover Faction Tokens (p.6), Possessed Enemy Tokens (p.7), Psychic Attack and Block (p.8), Combat Versus the Apocalypse Dragon (pp.10–11), Destroyed Sites (p.11), The Four Horsemen (p.11), and Quest Cards (pp.12–15).

These are concise original summaries, not exhaustive transcriptions. Scenario-specific instructions and Site Description cards remain authoritative for their own procedures and exceptions.

## Rules-data qualifications

- Fame row-start values for levels 1–10 are visually transcribed from a photograph of the physical board and await confirmation against the owner's component.
- The Ultimate Edition rulebook confirms the starting Reputation marker is placed on the central 0 space and defines how the interaction modifier is applied. Exact track labels and duplicate L/H positions are not enumerated in the rulebook text; the stored values remain a visual transcription pending owner-board confirmation.
- The community Q&A compendium records that Hero level is capped at 10 while Fame can exceed the printed track. This remains a secondary clarification, not publisher-authoritative wording. Numeric Fame is retained; no physical marker wraparound convention is assumed.
- The original Shades of Tezla Starting at a Higher Level table lists Regular Units as character level + 2; the later Apocalypse Dragon reprint lists character level + 1. The structured reference follows the later integrated table and records the discrepancy. The supplied community Q&A identifies +1 as the correction adopted in Ultimate Edition, but remains secondary corroboration.
- Volkare Race Level score multiplier mapping remains unresolved where the official source wording does not explicitly map the multipliers to named levels.
- Complex map-dependent scenario procedures remain player-confirmed; the companion will not simulate the physical map.

## Domain specification

`research/opponent-state-machines.md` separates Standard Dummy, Volkare Return/Quest and Proxy Player into distinct state machines. It includes future acceptance test vectors and explicitly records the physical-map automation boundary. This is a design/domain specification, not executable application logic or an executable test suite.

## Scope and testing limitations

This validates JSON syntax and selected data relationships only. It is not an application test; no app runtime exists yet. No HTML/CSS/JavaScript feature code has been created. GitHub Pages deployment and browser/mobile testing have not begun.

## Next work

1. Cross-check Fame and Reputation board positions against the physical component when convenient.
2. Continue authoring and verifying remaining official expansion rules and scenario overrides.
3. Add further domain acceptance tests and validate all structured data relationships.
4. Finalise the architecture and design-system review package.
5. Only then begin the application shell and first feature slice.


## Lost Legion expansion-reference validation

The Lost Legion rule-reference file was fetched and parsed. Its 8 records use registered source IDs; all related-rule IDs resolve to catalogue topics; and every catalogue link resolves to an existing record. The Shades of Tezla file adds 5 general expansion-rule records covering faction enemy tokens, new enemy abilities, faction tokens, location tiles and Faction Leaders. Combined with the other files, the repository now contains 36 authored rule-reference records across 45 indexed topics.
