# Repository Validation Report

**Updated:** 2026-12-16  
**Repository:** `hepburn4d/Mage-Knight-Companion-App`  
**Application version:** v0.5.148

## Automated validation

The dependency-free Node.js validation script is `tests/validate-data.mjs`. GitHub Actions also checks JavaScript syntax and runs domain tests for the Standard Dummy Player, Volkare, scenario inheritance, Proxy Player, campaign scoring, session persistence and structured data.

The latest verified GitHub Actions run before the v0.5.143 applicability correction is **run 49913304656 (run number 574)**. No workflow run is currently reported for the v0.5.143, v0.5.144, v0.5.145 or v0.5.146 commits. It completed successfully. All listed jobs and steps completed, including JavaScript syntax, opponent transitions, scenario inheritance, campaign scoring, session persistence/recovery and structured data validation. The campaign test suite now additionally checks campaign section/transition integrity, reachability, official scenario references and score-band continuity.

A separate Vercel commit status reports **deployment rate limited — retry in 24 hours**. This is not a failed rules/data validation result. It means no successful deployment is verified for the latest commit. GitHub Pages/live-site behaviour has not been manually checked.

## Structured data baseline

- 20 registered sources.
- 8 official playable Heroes.
- 63 searchable Rules catalogue topics.
- 55 concise source-linked rule-reference records across four rule files.
- 17 dedicated official solo scenarios.
- Two Apocalypse Dragon campaigns: 13 sections total.
- 18 campaign score tables.
- Standard Dummy Player, Volkare and Proxy Player are modelled as distinct opponent systems.

These figures describe repository structure and test coverage, not exhaustive transcription of every rulebook, Site Description card or scenario procedure.

## Audit qualifications and unresolved source gaps

- The 14 official Site Description cards have not been supplied as a complete readable set. The supplied `City_Reference_Cards.pdf` is a one-page composite of the four city garrison tables. Those tables have now been visually compared with the four City entries in `js/reference-cards.js` and match at levels 1–11. This does not verify full City card text or the Site Description card set; site-by-site rules therefore cannot yet be declared fully verified.
- Fame thresholds for levels 1–10 are transcribed values pending confirmation against the physical board. The app requires the player to confirm level manually.
- Reputation L/H positions remain a visual transcription pending physical-component confirmation.
- Volkare Race Level score multiplier mapping remains unresolved where the source does not explicitly map labels to multipliers.
- Scenario-specific and map-dependent procedures remain player-confirmed.
- The official solo scenario catalogue has structural coverage; individual scenario procedures still need a complete line-by-line source audit and end-to-end playthroughs.
- The Campaign Book solo transcription and structured campaign paths/score bands have been compared. Automated graph tests now cover reachability and references, but a physical campaign playthrough has not been performed.
- Rules applicability now explicitly maps Hero-specific `coral` and campaign-mode `apocalypse_dragon_campaigns` tags to The Apocalypse Dragon filter. Solo/cooperative mode tags are interpreted separately; cooperative-only material remains excluded. Six focused local logic cases passed, but the full repository validation suite has not yet been run against v0.5.143.

## Opponent implementation boundary

The Standard Dummy Player, Volkare and Proxy Player are distinct systems. The scenario guide resolves Volkare's Blitz inheritance recursively, applies child overrides, and has regression tests for inherited sections, missing parents, circular inheritance and non-mutation.

The Proxy Player guide presents the official objective categories and action-specific guidance. The player still determines the closest eligible site, valid path, map obstacles, rampaging enemy encounters, fortified-site interruption and physical outcomes. The companion has no digital map and must not claim to calculate map-dependent decisions. Table-side testing against printed pages 16–19 remains outstanding.

## Deployment and device testing

The latest commit has no verified successful deployment: the Vercel status is rate-limited. No manual browser, iOS/Android, offline or GitHub Pages test has been performed in this audit pass. A successful GitHub Actions validation does not prove deployment or device behaviour.

## Next audit priorities

1. Obtain and verify the complete 14 Site Description cards.
2. Finish line-by-line checks of all 17 official solo scenario records against their cited primary-source pages.
3. Finish the remaining depth checks in the integrated Ultimate Edition Rulebook and expansion rulebooks.
4. Confirm Fame and Reputation component transcriptions.
5. Resolve or explicitly retain the Volkare Race Level multiplier ambiguity.
6. Perform guided table tests of Standard Dummy, Volkare, Proxy Player and campaign flows, then verify deployment and real-device behaviour.


## Latest source audit update (v0.5.148)

The Ultimate Edition Movement section (printed p.7) has received a line-by-line comparison with the supplied official September 2018 rulebook. The structured Movement entry now explicitly covers tile-deck exhaustion and fallback placement, tile-back adjacency rules, monastery and City reveal effects, direct movement and safe spaces, movement through player-occupied spaces, and the relevant Forced Withdrawal boundary. See section 34 of the [rules coverage audit](rules-coverage-audit-ultimate-edition.md). This content update has not yet been validated by a new automated workflow run or live gameplay test.
