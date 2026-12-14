# Repository Data Validation Report

**Validation date:** 2026-12-14  
**Repository:** `hepburn4d/Mage-Knight-Companion-App`  
**Project version:** v0.1.0 · Design foundations

## Automated checks performed

All 13 repository JSON files listed below were fetched from GitHub and parsed successfully:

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

### Results

| Check | Result |
|---|---|
| JSON syntax | 13 of 13 files valid |
| Source registry | 20 source records |
| Hero catalogue | 8 official playable Heroes |
| Rules topic index | 20 topics |
| Dedicated solo scenario catalogue | 17 unique scenarios |
| Solo opponent engines | Standard Dummy Player and optional Proxy Player structured separately; Volkare has its own scenario engine data |
| Campaign definitions | 2 |
| Campaign sections | 13 |
| Campaign scenario references/options | 18 |
| Campaign score bands | 72 rows; inclusive, contiguous and complete for integer scores |
| Campaign transition targets | All section targets resolve |
| Structured data source IDs | All checked IDs resolve, including the community Q&A secondary clarification reference in progression data |

No JSON syntax errors were found in this check.

## Additional domain specification\n\n- `research/opponent-state-machines.md` now separates Standard Dummy, Volkare Return/Quest and Proxy Player into distinct state machines. It includes future acceptance test vectors and explicitly records the physical-map automation boundary.\n- This is a design/domain specification, not executable application logic or an executable test suite.\n\n## Rules-data qualifications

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
2. Complete official scenario exception and rule-topic coverage.
3. Complete the standard Dummy Player, Volkare and Proxy Player state-transition specifications.
4. Finalise the architecture and design-system review package.
5. Only then begin the application shell and first feature slice.
