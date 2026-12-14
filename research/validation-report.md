# Repository Validation Report

**Updated:** 2026-12-14  
**Repository:** `hepburn4d/Mage-Knight-Companion-App`  
**Application version:** v0.5.1 · Proxy Player refinement

## Automated validation

The repository has a dependency-free Node.js validation script at `tests/validate-data.mjs`. GitHub Actions runs JavaScript syntax checks, domain tests for Standard Dummy Player, Volkare, Proxy Player and campaign scoring, then validates structured game data.

The most recent fully completed validation before the v0.5.1 changes passed all checks, including Proxy Player domain tests. A later test run exposed a malformed newline in the newly added portal-removal test; this was corrected in commit `8a1c68afca04130e11e171052d1e7022f83acfa6`. The validation run for that correction is pending and must be checked before treating it as passed.

## Structured data baseline

- 17 JSON files are covered by the current repository validation.
- 20 source records are registered.
- 8 official playable Heroes are catalogued.
- 58 searchable rules topics link to authored records or structured data.
- 50 concise source-linked rule-reference records are authored.
- 17 dedicated official solo scenarios are catalogued.
- Standard Dummy Player, Volkare and Proxy Player are modelled as distinct opponent systems.
- Two Apocalypse Dragon campaigns contain 13 sections and 72 contiguous score bands; branch targets resolve.

These figures describe repository data coverage, not exhaustive transcription of every rulebook procedure.

## Proxy Player source and implementation boundary

The Proxy Player implementation is grounded in *The Apocalypse Dragon Rulebook*, printed pages 16–19. It tracks objective-card draws, colour-triggered extra Deed draws, objective Shields, crystals, movement allowance, objective completion, round preparation and portal removal at turn end.

The app presents the official objective categories and action-specific guidance. The player still determines the closest eligible site, valid path, map obstacles, rampaging enemy encounters, fortified-site interruption and the physical outcome of each action. This is intentional: the companion has no digital map and must not claim to calculate map-dependent decisions.

The guided flow is not yet a complete automated simulation of the Proxy Player. Interaction choices, offer removals, enemy-token selection and site-specific physical outcomes remain player-confirmed. Table-side testing against the printed rulebook is still required.

## Other rules qualifications

- Fame thresholds for levels 1–10 are transcribed values pending confirmation against the physical board. The app requires the player to confirm level manually.
- Reputation L/H positions remain a visual transcription pending physical-component confirmation.
- Volkare Race Level score multiplier mapping remains unresolved where the source does not explicitly map labels to multipliers.
- Scenario-specific and map-dependent procedures remain player-confirmed.
- Community references are secondary clarification only; official rulebooks and scenario books remain the authority.

## Deployment and device testing

GitHub Pages deployment must be checked independently from the validation workflow. A successful build does not by itself prove that the latest version has been deployed. Browser, iOS/Android and offline/PWA behaviour have not been verified by automated CI; real-device testing remains outstanding.

## Next validation priorities

1. Confirm the current v0.5.1 CI run and Pages deployment.
2. Table-test Proxy Player turn sequencing and each action against printed pages 16–19.
3. Deepen Volkare combat and city-resolution guidance, especially retreat, partial kills and phase transitions.
4. Test session recovery, corrections and campaign checkpoints.
5. Verify Fame and Reputation tracks against the physical components.
