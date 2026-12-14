# Repository Data Validation Report

**Validation date:** 2026-12-14  
**Repository:** `hepburn4d/Mage-Knight-Companion-App`  
**Project version:** v0.1.0 · Design foundations

## Automated checks performed

The following repository JSON files were fetched from GitHub and parsed successfully (13 of 13):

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
- `assets/manifest.json`\n- `data/opponents/standard-dummy.json`\n- `data/opponents/proxy-player.json`

### Results

| Check | Result |
|---|---|
| JSON syntax | 13 of 13 files valid |
| Source registry | 20 source records |
| Hero catalogue | 8 official playable Heroes |
| Rules topic index | 20 topics |
| Dedicated solo scenario catalogue | 17 unique scenarios |
| Structured solo scenario records | 17 unique scenarios, plus a later First Reconnaissance source override |\n| Solo opponent engines | Standard Dummy Player and optional Proxy Player structured separately; Volkare has its own scenario engine data |
| Campaign definitions | 2 |
| Campaign sections | 13 |
| Campaign scenario references/options | 18 |
| Campaign score bands | 72 rows; inclusive, contiguous and complete for integer scores |
| Campaign transition targets | All section targets resolve |
| Structured data source IDs | All checked IDs resolve |

No validation errors were found in these checks.

## Scope and testing limitations

- This validates repository JSON syntax and selected data relationships only. It is not an application test; no app runtime exists yet.
- The 17 scenario records are structured research data, not a completed rules engine. Some complex procedures still require guided manual confirmation because the app will not maintain a digital map.
- Fame track row starts and Reputation track positions have been visually transcribed from a photograph of the physical board. They remain pending confirmation against the owner's own board before the app relies on them for calculations.
- Volkare Race Level score multiplier wording remains intentionally unresolved where the official text does not explicitly map the three multipliers to named levels.
- Campaign scoring/branch data is source-grounded in the eight supplied Campaign Book pages and official Apocalypse Dragon rulebook p.21.
- No HTML/CSS/JavaScript feature code has been created. GitHub Pages deployment and browser/mobile testing have not begun.

## Next work

1. Cross-check Fame and Reputation board positions against the physical component.
2. Complete official scenario exceptions and data-level checks.
3. Complete the standard Dummy Player and Proxy Player state-transition specifications.
4. Finalise architecture and design-system decisions.
5. Only then begin the application shell and first feature slice.
