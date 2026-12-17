# Repository Validation Report

**Updated:** 2026-12-17  
**Repository:** `hepburn4d/Mage-Knight-Companion-App`  
**Application version:** v0.5.292

## Automated validation

Version v0.5.216 recorded Site Description card source verification. Version v0.5.217 documents the unresolved Solo Conquest City Leader scoring interpretation and adds regression assertions; no scoring-calculator behaviour changed.

The dependency-free Node.js validation script is `tests/validate-data.mjs`. GitHub Actions also checks JavaScript syntax and runs domain tests for the Standard Dummy Player, Volkare, scenario inheritance, Proxy Player, campaign scoring, session persistence and structured data.

Version v0.5.214 passed repository-data validation in **run 50047373045 (run number 872)** on commit `544d860793d1af92969748f3d3e15314812641bb`. All workflow steps completed successfully, including JavaScript syntax, opponent transitions, scenario inheritance, campaign scoring, solo end-game scoring, session persistence/recovery and structured data validation. The Lost Legion Walls assertions and Maze/Labyrinth Q&A clarification assertions passed. All listed jobs and steps completed, including JavaScript syntax, opponent transitions, scenario inheritance, campaign scoring, session persistence/recovery and structured data validation. The campaign test suite now additionally checks campaign section/transition integrity, reachability, official scenario references and score-band continuity.

The GitHub Pages build-and-deployment workflow for v0.5.214 is **run 50047371503 (run number 1190)** on commit `544d860793d1af92969748f3d3e15314812641bb`; its build job is still running at the time of this report update. The prior v0.5.212 Pages deployment completed successfully in run 1176. This verifies the Pages workflow, not a manual browser or device test.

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

- **Site Description card inventory: closed.** The project owner physically checked the complete Site Description card set and confirmed that all card data matches the application's Reference > Map Icons section. Do not request further scans or transcription. The accuracy of individual site rules remains subject to the separate official-rulebook audit.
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

The v0.5.215 repository-data validation passed in **run 50047875176 (run number 877)** on commit `1dd6ad56f7e398457f944f73203ffbf46adf21f9`. The v0.5.215 GitHub Pages build-and-deployment workflow is **run 50047879577 (run number 1200)** and remains in progress. No manual browser, iOS/Android, offline or table-side gameplay test has been performed in this audit pass. A successful Pages deployment does not prove real-device behaviour.

## Next audit priorities

1. Continue the official-rulebook accuracy audit of Reference > Map Icons; the physical Site Description card inventory itself is complete and verified.
2. Finish line-by-line checks of all 17 official solo scenario records against their cited primary-source pages.
3. Finish the remaining depth checks in the integrated Ultimate Edition Rulebook and expansion rulebooks.
4. Confirm Fame and Reputation component transcriptions.
5. Resolve or explicitly retain the Volkare Race Level multiplier ambiguity.
6. Perform guided table tests of Standard Dummy, Volkare, Proxy Player and campaign flows, then verify deployment and real-device behaviour.


## Latest source audit update (v0.5.215)

Section 79 cross-checks solo scenario map setup against Ultimate Edition p.19, Apocalypse Dragon p.23 and the Q&A compendium Setup S1–S5. It records that initially placed Wedge tiles count toward scenario totals, the Solo Conquest Wedge starts with two Countryside tiles already revealed (five remain to explore), tile counts are random draws from the full pool, and First Reconnaissance is the ascending-number exception. Automated validation passed (run 877); GitHub Pages deployment (run 1200) remains in progress.


## Latest source audit update (v0.5.219)

Checkpoint 83 checks all Apocalypse Dragon solo scenario end conditions and scoring against the official expansion rulebook. It corrects Solo Conquest Challenge to inherit the base Solo Conquest end trigger and score schedule, and explicitly records that The Fractured Lands has no separate victory condition. Regression coverage has been added; v0.5.219 repository validation passed in GitHub Actions run 893 on commit `e950c49345952380eaa77ab9a44bda47037fd8e6`. The Pages deployment workflow for that commit was queued at the time of this update; deployment is not yet confirmed.


## Latest source audit update (v0.5.220)

Checkpoint 84 audits Volkare's Return — Epic, Return — Blitz and Volkare's Quest against the official Lost Legion rulebook. Structured data now records distinct scenario end/victory conditions, explicit Race Level multipliers, the separate city scoring rules, Blitz's four-Round inheritance and standalone scoring scope. Validation run 904 passed; final HEAD validation run 905 and Pages deployment run 1250 are pending.


## Latest source audit update (v0.5.221)

Checkpoint 85 adds official Lost Legion solo variant references for Control Over the Offers (Solo) and Adjusting Volkare's Level, explicitly marked optional. Volkare scenario data now distinguishes Return's Frenzy deck-exhaustion rule (inherited by Blitz) from Quest's no-source-specified exhaustion fallback and sufficient-deck expectation. Regression tests passed in GitHub Actions run 911 on commit `241f30c61d7fa2f511a603d175767796bd37218b`. The final validation report update is being committed; the Pages deployment workflow is pending.


## Latest source audit update (v0.5.222)

Checkpoint 86 records official Lost Legion Volkare setup: shared 16 Basic Actions + four interactive Spells + scenario/Race Level Wound cards; exact deck sizes; marked Unit-offer slot counts/types and refill behaviour; mid-Round Unit exclusions; and the Return-versus-Quest Wound-card distinction. Return's grey enemy token is conditional on a Unit actually being removed; Quest never adds one. Regression tests cover all three scenarios. Validation passed in GitHub Actions run 917 on commit `2744b76cc56b4c83e446b8949968a960064cedae`. The final validation-report commit and its Pages deployment are pending.


Checkpoint 86 validation: [run 917](https://github.com/hepburn4d/Mage-Knight-Companion-App/actions/runs/50054433554) completed successfully. All syntax, opponent, scenario inheritance, campaign, scoring, session persistence and structured-data checks passed. The run includes the corrected Return Blitz-specific Wound-card counts.


## Checkpoint 87 — General Volkare combat

Official Lost Legion printed pp.6–8 audited. Added target restrictions, four combat phases, Brutal/Assassination, Arcane Immunity, fortification rules, separate player-assault and Volkare-attack procedures, advance-turn choice and forced-return handling. Searchable reference and regression tests added. No combat engine behaviour changed. Validation passed in GitHub Actions run 927 on commit `d4f82715bcc850b2a185a636b4bde23036c7a9b6`. All syntax, opponent transition, scenario inheritance, campaign, scoring, session persistence and structured-data checks passed.


## Checkpoint 88 — Cooperative Volkare combat

Official Lost Legion printed pp.7–8 audited. Structured cooperative assault, cooperative defence, class-based enemy distribution, Round Order, collective defeat, shared Volkare attack roll, simultaneous planning, Source dice, reverting and Summoning declaration procedures added with regression tests. Validation passed in GitHub Actions run 934 on commit `cc753affe15350298a876e6e29e9f706063fb15f`. All syntax, opponent transition, scenario inheritance, campaign, scoring, session persistence and structured-data checks passed.


## Checkpoint 89 — Cooperative Skills and coordination

Official Lost Legion printed pp.6 and 9 audited. Added Cooperative Skill ownership, primary/secondary effect timing and expiry; out-of-turn effect windows; full versus partial combat attendance; Round Order and hand requirements; End of Round/Game competitive boundaries. Searchable references and regression tests added. Validation passed in GitHub Actions run 940 on commit `53203aa1db6d766e32815d59f8340a951512818c`. All syntax, opponent transition, scenario inheritance, campaign, scoring, session persistence and structured-data checks passed.


## Checkpoint 90 — Lost Legion scenario-specific overrides

Official Lost Legion printed pp.14–19 reviewed. Added Return Epic city-defense outcomes, Blitz inheritance and four-Round override, and Quest portal, assault, wound and slow-down exceptions. Added searchable rules and regression coverage. Validation passed in GitHub Actions run 949 on commit `ff54da982a2381b690e21c4df166c43686a0d7e7`. JavaScript syntax, Dummy Player, Volkare transitions and city outcomes, scenario-guide inheritance, Proxy Player, campaign scoring, solo end-game scoring, session persistence and structured game data all passed.


## Checkpoint 91 — Lost Legion optional variants

Official Lost Legion printed pp.11–12 audited. Added structured references and regression tests for Volkare's Camp in Place of a City, More Players, and competitive Slowing Down the Leader variants. Community Q&A used only for camp token reveal, occupancy and extra component clarifications. Validation passed in GitHub Actions run 958 on commit `33910a1fc9a77843acdb0c62ae33b3d49a058b52`. JavaScript syntax, Dummy Player, Volkare transitions and city outcomes, scenario-guide inheritance, Proxy Player, campaign scoring, solo end-game scoring, session persistence and structured game data all passed.


## Checkpoint 92 — Ghostly Attacks competitive variant and scenario-selector assessment

Official Lost Legion printed pp.12–13 audited. Ghostly Attacks structured data now captures the Level Up Check (safe comparison and all three attack thresholds), first-level-up immunity, second/third level-up examples, token reveal and replenishment timing, attack timing before the next Round Order turn, Volkare-equivalent attendance constraints, the three permitted combat phases, enemy disappearance and no-reward outcome. The source's “Etc.” is retained as an explicit boundary rather than extrapolated. Community Q&A was searched; no dedicated Ghostly Attacks clarification was located, so none was used.

Volkare's Camp in Place of a City needs contextual guidance, not a new scenario. Proposed future UX: show a compact optional-variant note in compatible base-scenario selector details, linking to the rule reference and warning that the variant is only for scenarios without Volkare and with an unconquered enemy city. No UX change made. Site Description cards remain closed and verified.


## Checkpoint 93 — Optional Volkare camp selector guidance

Implemented the approved contextual guidance in the Solo Conquest setup selector. The guidance remains collapsed by default and identifies the optional camp replacement, compatibility restriction and source page. It is not a new scenario and does not modify the game state or default setup. Regression coverage added. Site Description cards remain closed and verified.


## Checkpoint 94 — Apocalypse Dragon Map Icons audit

Official *The Apocalypse Dragon* rulebook, printed p.8, audited for Oasis, Ziggurat and Pyramid. Expanded the Map Icons reference to capture the official interaction scope and revitalisation effect at an Oasis; the adventure-site action and Unit restrictions for Ziggurats/Pyramids; trap dice counts and colour choice; floor-specific enemy colours; possessed-enemy creation and discard on defeat/failure; Apocalypse Faction token reward; floor marking and re-entry/other-player access restrictions; and the 2 Fame final-scoring contribution towards Greatest Adventurer.

Floor enemy mapping verified against the printed table: Ziggurat — Green/Purple/Brown on floors 1/2/3; Pyramid — Gray/White/Red on floors 1/2/3. Floor rewards remain directed to the physical Site Description cards rather than duplicated or inferred here. The Site Description card inventory/UI remains closed and unchanged.

Added dedicated Map Icons regression tests and wired them into GitHub Actions. Application build/cache versions advanced to v0.5.230. Automated validation passed in GitHub Actions run 977 (run ID 50063023671), including JavaScript syntax, Map Icons assertions, Dummy Player, Volkare, scenario inheritance, Proxy Player, campaign scoring, solo end-game scoring, session persistence and structured-data validation. GitHub Pages deployment run 1370 (run ID 50063043221) completed successfully on the checkpoint 94 report commit. This verifies the Pages workflow, not manual browser/device behaviour.


## Checkpoint 95 — Lost Legion Map Icons audit

Official *The Lost Legion* rulebook, printed pp.4–5, checked against the existing Walls, Deep Mines, Refugee Camp, Maze and Labyrinth references. The Maze/Labyrinth procedures were also cross-checked against the supplied Q&A compendium where the reference explicitly labels secondary-source clarifications.

The Refugee Camp entry now states the official recruitment cost modifiers: village-recruitable Units retain normal cost; Units requiring a keep, mage tower or monastery cost +1 Influence; city-only Units cost +3 Influence. It also clarifies that normal interaction rules apply, including Reputation modifiers and recruiting multiple Units. Walls, Deep Mines, Maze and Labyrinth were checked against their official expansion procedures; no unsupported changes were made to those entries. Existing maze/labyrinth Q&A clarifications remain explicitly identified as secondary-source material.

Added regression assertions for all five entries, including wall movement/fortification/provocation rules, Deep Mines crystal choice, Refugee Camp costs, and maze/labyrinth companion Unit, path costs, enemy types, reward and partial-conquest rules. The physical Site Description card inventory remains closed and untouched.

### Audit progress register (work units, not a percentage)

- Map Icons catalogue: 16 top-level site entries. 8 have now received a targeted official-source audit (Crystal Mines, Magical Glade, Village, Monastery, Monster Den, Spawning Grounds and Tomb remain, plus Volkare’s Camp = 8 remaining). Pyramid, Ziggurat, Oasis, Walls, Deep Mines, Refugee Camp, Maze and Labyrinth are audited.
- Dedicated official solo scenarios: 17 catalogued. 11 have received targeted source work on scenario setup/overrides/end conditions/scoring (8 Apocalypse Dragon and 3 Volkare/Lost Legion entries); 6 still need their first full targeted scenario audit (2 base-game and 4 Shades of Tezla). The 11 are not yet fully signed off end-to-end.
- Integrated Ultimate Edition core rules: 18 solo-relevant topic areas in the first-pass matrix; the five missing Basic Game Concepts topics have been added, but depth validation of the complete sections remains open.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It is not part of the remaining workload and will not be reopened.

This register separates catalogue presence from content-level verification. A single overall completion percentage would be misleading until the remaining core and expansion sub-rule checks are decomposed into equally sized testable units.

Application version advanced to v0.5.231. GitHub Actions validation and Pages deployment are pending for this checkpoint.


## Checkpoint 96 — Base-game and Volkare Map Icons audit

The remaining eight Map Icons entries were checked against the supplied official Ultimate Edition Quick Reference Sheet (Crystal Mines, Magical Glade, Village, Monastery, Monster Den, Spawning Grounds and Tomb) and the official *The Lost Legion* rulebook, printed p.11 (Volkare’s Camp). The Quick Reference Sheet confirms the listed end-of-turn mine crystal, Magical Glade wound removal and day/night mana, village and monastery interaction costs, and the enemy/reward procedures for Monster Den, Spawning Grounds and Tomb.

The Tomb entry was checked against the official Quick Reference Sheet: the app correctly refers to a conquered tomb, while the supplied sheet appears to contain a copy error by saying “conquered dungeon” in its Tomb subsection. No change was made to the correct app wording. Volkare’s Camp pursuit now reflects the official choice of a green token, red token, or both (rather than describing the token as random), and the entry now includes the official city-leader scoring equivalence and the +1 Fame per pursuit Shield for Greatest Conqueror. The camp’s existing assault, token-scoring, recruitment and hand-limit text was checked against Lost Legion p.11. No Site Description cards were opened or changed.

Added regression assertions for the eight audited entries. Application build/cache versions advanced to v0.5.232. Automated validation and GitHub Pages deployment are pending verification for this checkpoint.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16 of 16 top-level entries have now received targeted official-source checks. This is a completed first-pass site-reference audit; it does not mean every possible edge case or expansion interaction has been exhaustively tested.
- Dedicated official solo scenarios: 17 catalogued. 11 have received targeted source work on setup/overrides/end conditions/scoring (8 Apocalypse Dragon and 3 Volkare/Lost Legion entries); 6 still need their first full targeted scenario audit (2 base-game and 4 Shades of Tezla). The 11 are not yet fully signed off end-to-end.
- Integrated Ultimate Edition core rules: 18 solo-relevant topic areas in the first-pass matrix; the five missing Basic Game Concepts topics have been added, but depth validation of complete sections remains open.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and will not be reopened.


## Checkpoint 97 — Ultimate Edition core setup, round and turn depth audit

Deployment verification first completed for checkpoint 96: GitHub Pages run 1384 (run ID 50064369886) finished successfully. Its build, deploy and report-build-status jobs all succeeded on commit `41710ad73feef051ca23d12ad0bb98b8a9ae4d51`. This confirms source build v0.5.232 is deployed through GitHub Pages.

The next core-rule depth pass compared the current searchable records with the supplied official *Mage Knight Board Game: Ultimate Edition Rulebook*, September 2018, printed pages 3, 4 and 6. The three records checked were Game Setup for the Full Game (p.3), One Round of the Game (Day or Night) (p.4), and A Player’s Turn (p.6).

The review confirmed the current records retain the official setup quantities and sequence, including the actual-player count for Source dice and initial Unit offer, the minimum basic-colour Source dice condition, Core/Countryside tile stack order, starting tile reveal/orientation, and player-area components. The Round sequence retains first-Round preparation skip, Source reset, Unit offer return/refill and Regular/Elite transition, unburned Monastery additions, offer refresh, Fame-ordered Tactic selection, Round Order, scenario-end checks and the restriction on effects after a player's last turn. The Player Turn record retains the off-turn timing windows and reaction timing, face-down Round Order turn skip, empty-deck End of Round rules, Regular turn/action limits, movement and influence timing, Rest/Slow Recovery distinction, Source return timing and prohibition on effects during End of Turn.

No content correction was warranted in these three records during this pass. Added a dedicated regression test to pin the source provenance, printed pages, depth and key solo-relevant rules/exception boundaries. The test is wired into the repository validation workflow. This is a targeted depth check, not a complete certification of the whole printed sections or of expansion overrides.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16 of 16 top-level entries have received targeted official-source checks. First-pass audit complete; future expansion edge cases may still require follow-up.
- Dedicated official solo scenarios: 17 catalogued. 11 have received targeted source work on setup/overrides/end conditions/scoring; 6 still need their first full targeted scenario audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 3 of 18 solo-relevant topic areas have now received this targeted depth pass (Game Setup, Round Sequence and Player Turn); 15 topic areas remain for depth checks. Existing first-pass records remain in place.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and will not be reopened.

Source build advanced to v0.5.233 for this audit/test increment. Automated validation passed in GitHub Actions run 997 (run ID 50066011271) on commit `a9742b5220b7e3fbf0ac9ec3b220e9d01f39482b`. All syntax, Map Icons, new core-rule depth assertions, Dummy Player, Volkare, scenario inheritance, Proxy Player, campaign scoring, solo end-game scoring, session persistence and structured-data checks passed. GitHub Pages deployment run 1395 (run ID 50066008561) completed successfully on the same commit; build, deploy and report-build-status jobs all succeeded. This verifies the GitHub Pages workflow, not manual browser/device behaviour.


## Checkpoint 98 — Ultimate Edition Movement and Interacting with Locals depth audit

First verified the prior documentation-only GitHub Pages deployment: run 1396 (run ID 50066187041) completed successfully on commit `dc23719efd446dbc0f6c4ed4f54d245820434f16`. Build, deploy and report-build-status jobs all succeeded.

Compared the app's Movement and Interacting with Locals core-reference records with the supplied official *Mage Knight Board Game: Ultimate Edition Rulebook*, September 2018, printed pages 7–8.

Movement review covered the Movement-phase restriction; Move generation and sideways cards; destination-terrain costs and fixed City cost; tile reveal cost, legal positions, fixed orientation, coastline/map shape and tile-back adjacency; fallback tile order and stricter fallback placement; revealed Monastery and City setup; additional Move generation after exploration; fixed power choices for previously played cards; rampaging-enemy provocation; fortified-site assault; adventure-site pass-through; direct movement effects; safe-space definition; and other-player occupancy/forced withdrawal boundaries. The existing movement entry had omitted one explicit safe-space restriction: a safe space cannot contain another Hero except at a Portal or conquered City. That was added.

Interaction review covered eligible inhabited sites, Action timing, the Reputation modifier and red-X prohibition, conquered-City Shield bonus, influence generation, the distinction between influence generation outside an Interaction and the Interaction-only bonuses, site-specific purchase menus and costs, Unit recruitment icon eligibility and printed Influence cost, immediate use of a newly recruited Unit, offer replenishment timing, and loss of unused Influence at the Action boundary. The previous record claimed that players may alternate between generating Influence and spending it. The official sequence says to calculate the Influence total and then spend it, so that unsupported claim was removed. Unit recruitment eligibility and the printed Influence cost were made explicit.

Added a dedicated regression test for both sections, source provenance, printed pages, procedural coverage and the corrected rule boundaries. Wired it into the repository validation workflow.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 5/18 solo-relevant topic areas have now received targeted depth checks (Game Setup, Round Sequence, Player Turn, Movement, Interacting with Locals); 13 remain.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and will not be reopened.

Source build advanced to v0.5.235. The application version markers in `js/app.js` and `js/reference.js` were aligned with the v0.5.235 site build marker after the subsequent documentation/CSS-only increments. Automated validation passed in GitHub Actions run 1008 (run ID 50066942423) on commit `a04d91081ddf56e155c84ab0bda098a7345362f6`. All syntax, Map Icons, core-rule depth, new Movement/Interaction depth assertions, Dummy Player, Volkare, scenario inheritance, Proxy Player, campaign scoring, solo end-game scoring, session persistence and structured-data checks passed. GitHub Pages deployment run 1408 (run ID 50066940949) completed successfully on the same commit; build, deploy and report-build-status jobs all succeeded. The validation/deployment runs were triggered before the final report-only documentation commit.


## Checkpoint 99 — Combat with Enemies and Player versus Player Combat

Compared the app's Combat with Enemies record and the new Player versus Player Combat record with the supplied official *Mage Knight Board Game: Ultimate Edition Rulebook*, September 2018.

Combat with Enemies (printed pages 8–10): checked phase order and timing, Ranged/Siege restrictions and Fortification, resistance calculations, Block efficiency and Swift, Summon timing and replacement, damage assignment to Units and Hero, resistant Unit damage handling, Brutal/Poison/Paralyze, Knock Out timing, final Attack phase and combat outcomes. The record was expanded to make explicit the damage and special-ability handling that is easy to misapply in play. The official source distinguishes damage assigned to a resistant Unit from a Wound actually placed; a Unit assigned damage cannot be assigned damage again in that combat even when resistance prevented a Wound.

Player versus Player Combat (printed pages 12–13): added a dedicated official-rule record covering eligibility and prohibited spaces/timing, aggressor/defender roles, Full versus Partial Attendance, the two combat phases and their different starting players, partial Ranged/Siege blocking versus fully efficient Melee blocking, attacker-assigned damage and Armor thresholds, Artifact theft, forced retreat, draw/victory Fame and special effects.

Added regression tests for both records, printed-page provenance, core combat timing, damage distinctions, attendance choices, phase sequencing, blocking efficiency, retreat and outcome rules. Wired the new test into the repository validation workflow.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 7/18 solo-relevant topic areas have now received targeted depth checks (Game Setup, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat); 11 remain.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and will not be reopened.

Source build advanced to v0.5.236. Automated validation and GitHub Pages deployment are pending verification.


## Checkpoint 100 — End of Turn, Forced Withdrawal, Wounds and Healing

Compared the integrated Ultimate Edition rules against the supplied September 2018 Ultimate Edition rulebook.

- End of the Turn (printed page 11): checked the sequence from returning Source dice through Forced Withdrawal, Play-area cleanup, space benefits, combat rewards, Level Ups, hand management and drawing. Retained the supplied FAQ/errata correction that Play-area cleanup returns mana tokens to the bank, not Inventory mana crystals. Added the timing boundary that effects cannot be played after End of Turn is announced.
- Forced Withdrawal (printed pages 7 and 11): added a dedicated reference record for the definition of a safe space, mandatory end-of-turn backtracking, one Wound per space, prohibited Player-versus-Player occupancy, and the distinction between retreat after a failed fortified-site assault and Forced Withdrawal. The FAQ clarification about paths spanning previous turns and magical movement hops is labelled as FAQ clarification, not as additional printed rulebook text.
- Wounds and Healing (printed page 11): strengthened coverage of Hero Wounds in hand, Wounds discarded to the discard pile by Rest, Unit Wound/readiness state, Healing point costs, Healing during versus after combat, Combat Healer as an official expansion exception, and the distinct Magical Glade effect.

Added regression tests for source provenance, printed-page mapping, the complete End of Turn sequence, safe-space and retreat boundaries, Wounds and Healing, and the stated FAQ/expansion exceptions. Wired the new test into the repository validation workflow.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 10/18 solo-relevant topic areas have now received targeted depth checks (Game Setup, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat, End of Turn, Forced Withdrawal, Wounds and Healing); 8 remain.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and will not be reopened.

Source build advanced to v0.5.238. Validation run 1044 (workflow run ID 50070230145) passed, including the new End of Turn/Forced Withdrawal/Wounds and Healing test and all existing repository checks. GitHub Pages deployment run 1452 (workflow run ID 50069982310) completed successfully: build, deploy and status-report jobs all passed for the v0.5.238 application/rules commit. A later test-only assertion wording commit does not alter the deployed application or rule data.


## Checkpoint 101 — End of Round and Final Scoring

Audited the End of Round procedure and final scoring against the supplied Ultimate Edition materials.

- End of Round: official Ultimate Edition Rulebook printed pages 4–6; checked the empty-Deed-deck announcement, optional versus mandatory declaration, the announcing player's forfeited turn, other players' final turns, scenario-end timing, and Round preparation. The supplied Ultimate Edition Walkthrough printed page 18 provides the player-facing summary of the same flow.
- Standard Achievement scoring: supplied Ultimate Edition Walkthrough printed page 19; documented Greatest Knowledge, Greatest Leader, Greatest Adventurer, Greatest Loot, Greatest Conqueror and Greatest Beating, including title/tie bonuses.
- Scenario-specific scoring: official Ultimate Edition Rulebook printed pages 19–20; separated Full/Blitz Conquest scoring from Solo Conquest and Full/Blitz Cooperation. Added the Solo no-titles treatment, Dummy Player and early-finish bonuses, and cooperative lowest-Fame/team-category scoring.
- Compendium clarifications are explicitly labelled: wounded Unit level is halved and rounded down per Unit; unconquered City Shields do not score; solo/cooperative all-Cities bonuses count only intended in-play Cities; 'award no titles' removes title bonuses but not category points; thrown-away cards are excluded.

Added regression coverage for the announcement timing, mandatory/optional conditions, no End-of-Turn cleanup after declaration, final-turn sequencing, Round reset, all Achievement categories, and the distinct Conquest/Solo/Cooperation scoring models. Wired the new test into CI.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 12/18 solo-relevant topic areas have now received targeted depth checks (Game Setup, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat, End of Turn, Forced Withdrawal, Wounds and Healing, End of Round, Final Scoring); 6 remain.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and will not be reopened.

Source build advanced to v0.5.244. Validation run 1064 (workflow run ID 50071564881) passed all checks, including the new End of Round and Final Scoring depth suite. GitHub Pages deployment run 1484 (workflow run ID 50071697425) completed successfully for the v0.5.244 source. The Jekyll build, artifact upload, status report and Deploy to GitHub Pages steps all passed.


## Checkpoint 102 — Fame, Level Advancement and Achievement timing

Verified before work: source build v0.5.246, latest repository commit be248312a771c08e687588bb2695250b430d1a46, and GitHub Pages run 1490 succeeded for v0.5.245. The repository advanced to v0.5.246 during the audit; all build markers are now advanced and aligned to v0.5.247.

### Source distinctions

- Printed Ultimate Edition Rulebook: the End of Turn sequence on p.11 resolves Level Ups after combat rewards and before drawing new cards. The Fame/Skill/Level-token setup material is on pp.3 and 5.
- Ultimate Edition Walkthrough: p.5 explains how the Fame marker and Fame levels relate to the track; p.17 explains Level Up timing, multiple Level Ups, odd/even rewards and the level-10 ceiling; p.19 explains final Achievement scoring and says to move Fame markers but ignore Level Ups after the game ends.
- Compendium of Q&A: p.33 End of Round S5 clarifies a Level Up delayed by an End of Round announcement after partially attended PvP combat; p.34 Miscellaneous S8 corroborates the level-10 cap and Fame continuing beyond the track; p.34 Final Scoring S1–S5 supplies the separately labelled scoring clarifications.

### Solo scoring implementation cross-check

The existing `js/domain/scoring.js` implementation calculates the six category values, including individually rounded-down wounded Unit levels. It intentionally does not award category-title bonuses or the additional Greatest Beating title penalty, matching the solo "award no titles" interpretation. It adds Achievement category values to base Fame and does not attempt to process Level Ups during final scoring. The implementation is retained; its provenance comment is corrected to identify the Walkthrough p.19 for category formulas.

Added a regression suite covering immediate Fame-marker movement, deferred End of Turn Level Ups, ordering after combat rewards, multiple thresholds, odd/even level rewards, level 10 and excess Fame, final-scoring timing, source distinctions, and solo scoring without titles or Level Up effects. Wired it into CI.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 13/18 solo-relevant topic areas have received targeted depth checks (Game Setup, Fame and Level Advancement, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat, End of Turn, Forced Withdrawal, Wounds and Healing, End of Round, Final Scoring). Five areas remain.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and will not be reopened.

Source build advanced to v0.5.247. Validation run 1076 (workflow run ID 50073476946) passed all checks, including Fame, Level Advancement and Achievement timing, and GitHub Pages deployment run 1495 (workflow run ID 50073472702) completed successfully for commit ac6bed8fa819b55aab438dbb9a3c294e71c390de. The Jekyll build, artifact upload, status report and Deploy to GitHub Pages steps all passed.


## Checkpoint 103 — Reputation and Influence

Verified the repository before work: source build v0.5.251, latest commit 610fd17bdd353a3d367014607a258ccba538369f, and GitHub Pages run 1516 completed successfully while the audit was underway. Concurrent UI refinements advanced the repository to v0.5.252 during this audit; the audit source build is therefore v0.5.253.

### Source distinctions

- Ultimate Edition Rulebook (printed pp.3 and 8): central 0 starting Reputation position; Interaction as the turn's Action; immediate application of the Reputation modifier; red X blocks Interaction; conquered-City Shield bonus; site purchase rules; assault and monastery Reputation losses.
- Ultimate Edition Walkthrough (printed pp.5 and 9): Reputation rises and falls independently of Fame; positive and negative track values modify Influence; red X prevents local interaction; one Reputation adjustment applies per turn; alternation between generating and spending Influence; Village plundering is after the turn and costs Reputation.
- Lost Legion Rulebook (printed pp.5, 6 and 9): Thugs reverse and Heroes double the Reputation modifier for the whole Interaction; only one of those Unit types may be recruited in an Interaction; enemy Reputation rewards are applied in addition to normal situation changes; Move and Influence effects may be played any time during the turn when permitted; unspent points from previous phases expire at the start of the Action phase and all remaining points expire at turn end.
- Compendium of Q&A (printed pp.28–29, Influence S1–S11): confirms Reputation applies only to Interaction and only once, immediate modifier timing, X-space actions, action exclusivity, purchase timing, alternative recruitment effects, City Shield bonus order and Level Up timing. Open question O3 retains two competing views on when the player must commit to recruiting Heroes/Thugs; the Compendium favours View 2 but this is not settled official rule text.
- Apocalypse Dragon Rulebook (printed p.21): campaign-only Reputation carry-over starts from the previous track position, moves three spaces toward central 0 (stopping at 0), then applies the next scenario's starting Reputation bonus.
- Shades of Tezla: no general Reputation/Influence modification was identified in the expansion reference sections examined for this checkpoint. No claim is made that every scenario-specific effect has been exhaustively checked.

### Existing implementation cross-check

The solo app currently provides a manual Reputation track. The user moves the Shield marker among the 15 displayed spaces; the session stores both the track index and displayed value. It does not calculate Influence totals, apply Reputation to purchases, or automatically apply Reputation changes from actions/rewards. I therefore retained this scope and did not add an unrequested interaction calculator.

Added a dedicated regression suite for source coverage, X-space restriction, fixed modifier timing, one-time City bonuses, Influence timing, Thugs/Heroes modifiers, additive enemy Reputation rewards, the unresolved Compendium interpretation, Apocalypse Dragon campaign carry-over, and the existing manual tracker. Wired it into CI.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 14/18 solo-relevant topic areas have received targeted depth checks (Game Setup, Fame and Level Advancement, Reputation and Influence, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat, End of Turn, Forced Withdrawal, Wounds and Healing, End of Round, Final Scoring). Four areas remain.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and was not accessed.

Source build v0.5.260. Validation run 1106 passed every repository check, including the Reputation and Influence depth suite. The final GitHub Pages run 1539 completed successfully for commit 32a70dcb7a9a9925adfd7468c3afb3f0cb6d7297; Jekyll build, artifact upload, Deploy to GitHub Pages and status reporting all passed. The application and reference cache markers are aligned to v0.5.260.

## Checkpoint 104 — Deed Cards

Audited the integrated Ultimate Edition Deed Cards rules against the supplied September 2018 Ultimate Edition Rulebook, with supporting checks against the official Ultimate Edition Walkthrough and the Compendium of Q&A (9 December 2026).

### Source distinctions

- **Printed rulebook (p.4):** confirmed the four Deed-card families; Basic/Advanced Action powering; Spell basic/strong effects and Night-only black-mana requirement; Artifact basic effect versus throw-away strong effect; Wound restrictions; sideways Move/Influence/Attack/Block values; cumulative effects; end-of-turn disposition; and additional mana/card costs.
- **Official Walkthrough (p.4):** made explicit that sideways cards cannot be powered by mana, that Spell and Artifact cards may also be played sideways, that “Action card” means Basic or Advanced Action, and that “any/a card” excludes Wounds unless stated.
- **Compendium (p.31, Minimum Turn S1–S3):** recorded as secondary clarification, not printed rulebook text: every turn must include at least one Deed card played from hand or, failing that, one unplayed card must be discarded. Unit, Skill or site use alone does not satisfy this requirement; qualifying examples include playing an Artifact for its strong effect, placing a Banner from hand, and an explicitly permitted Wound sideways play.
- **Lost Legion:** adds new Advanced Action, Spell and Artifact cards and new card-specific effects; it does not replace the general Deed-card play framework audited here. **Shades of Tezla:** no general Deed-card framework replacement was identified in its supplied rules. **Apocalypse Dragon:** includes later expansion-specific card material, including dual-colour Action-card references in Proxy-player guidance; these are not retroactively treated as integrated Ultimate Edition core rules. Individual expansion card text remains governed by its own source.

### Existing implementation cross-check

The application exposes Deed Cards through the searchable Rules reference; it does not simulate hand management or enforce the minimum-card-play requirement. No gameplay automation was added. The searchable record now includes the Walkthrough's sideways-powering and terminology guidance and keeps the Compendium's minimum-turn interpretation clearly labelled as secondary clarification.

### Regression coverage

Extended tests/core-rules.test.mjs to assert the official source and printed page, all four card families and play modes, sideways restrictions, Action/“any card” terminology, Wound exclusions, and the separately labelled Compendium minimum-turn clarification.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 15/18 solo-relevant topic areas have received targeted depth checks (Game Setup, Deed Cards, Fame and Level Advancement, Reputation and Influence, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat, End of Turn, Forced Withdrawal, Wounds and Healing, End of Round, Final Scoring). Three areas remain: Units, Skills and Mana.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and was not accessed.

Source build v0.5.261. GitHub Actions validation run 1108 (workflow run ID 50079552213) completed successfully: syntax checks, all rule-depth suites, opponent/campaign/session tests and structured-data validation passed. The last independently confirmed GitHub Pages deployment remains run 1539 for v0.5.260; a new Pages deployment for v0.5.261 could not be triggered or verified through the available GitHub connection in this session.
## Checkpoint 105 — Using Units

Audited Using Units against the supplied September 2018 Ultimate Edition Rulebook (printed p.5), with supporting checks against the official Walkthrough (printed pp.5 and 9–10), Lost Legion (printed p.5), and the Compendium of Q&A (9 December 2026; printed pp.70 and 83).

### Source distinctions

- **Printed Ultimate Edition rulebook (p.5):** confirmed Regular/Elite decks; Units beginning outside the Deed deck; one Command token per Unit; Ready, Spent and Wounded markers; Command limit; recruitment and disbanding; activation and mana costs; Ready effects; ability modification limits; Banner assignment, basic-only attached effect, replacement/destruction handling and Round-end keep-or-return choice.
- **Official Walkthrough (pp.5, 9–10):** explains that Command tokens are the Unit slots gained through Level advancement, and that Units are refreshed at the start of the next Round, not the next turn. It also describes phase-related Unit icons as showing when abilities may be used.
- **Compendium (p.70, Silver Units S1–S10):** clarifies Unit offer dealing (start with Elite after the first Core tile); recruiting from any location when an effect has no site restriction; immediate use and multiple recruitment of purchased Units; normal limits on voluntary disbanding; “any card” excluding Unit cards; and the independent Ready/Spent and Wounded/unwounded states. It also records that damage assignment does not spend a Unit and that a Unit can be assigned damage only once per turn. The timing meaning of Unit ability icons (O8) is explicitly disputed and remains unresolved.
- **Compendium (p.83, Artifact Cards S1–S2):** attached Banners provide only their basic effect; a Banner's strong effect must be played from hand; and reuse depends on the individual Banner's wording.
- **Lost Legion (p.5):** adds Banner of Command, which replaces a Command token to support an additional Unit. If the Banner is reclaimed or lost, its Unit is removed from the game. Thugs, Heroes and Delphana Masters also have specific recruitment restrictions; these are expansion-specific and do not redefine ordinary Unit recruitment.
- **Shades of Tezla:** no general change to the core Command-token/readiness model was identified in the supplied expansion rules. Its scenario-specific Unit-offer and recruitment adjustments remain local to those scenarios.

### Existing implementation cross-check

The app does not implement a live Unit roster, activation/readiness controls, Wound state or Banner assignment. It does represent Command-token gains as Fame-level progression rewards and includes Unit levels in final scoring inputs. No new Unit-management interface or gameplay automation was introduced. The searchable Using Units record was expanded to preserve the official core procedure and label secondary/expansion clarifications separately.

### Regression coverage

Extended tests/core-rules.test.mjs to assert the official source/page, Regular and Elite decks, Command-token capacity, independent Unit states, recruitment/disbanding, mana costs, Banner lifecycle, Round refresh, unresolved Unit-icon interpretation, Compendium clarifications and Lost Legion Banner of Command exception.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 16/18 solo-relevant topic areas have received targeted depth checks (Game Setup, Deed Cards, Units, Fame and Level Advancement, Reputation and Influence, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat, End of Turn, Forced Withdrawal, Wounds and Healing, End of Round, Final Scoring). Two areas remain: Skills and Mana.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and was not accessed.

Source build advanced to v0.5.262. Automated validation and GitHub Pages deployment pending verification.
## Checkpoint 105 — Validation close-out

Checkpoint 105 regression validation initially exposed two wording mismatches in test assertions, not a rules-data or application defect. The assertion patterns were corrected and the subsequent full GitHub Actions run **1120** (`50080457751`) completed successfully on commit `108d337def109082de09f2994538341c419de261`. All steps passed: JavaScript syntax, Map Icons, core rules, movement/interaction, combat, turn-end and Wounds/Healing, end-round/scoring, Fame/Level/achievement, Reputation/Influence, Dummy Player, Volkare, scenario inheritance, Proxy Player, campaign scoring, solo scoring, session persistence/recovery and structured data validation.

## Checkpoint 106 — Using Skills

Audited Using Skills against the supplied September 2018 Ultimate Edition Rulebook (printed p.5), the official Ultimate Edition Walkthrough (printed p.16), and the Compendium of Q&A (9 December 2026; printed p.93).

### Source distinctions

- **Printed Ultimate Edition rulebook (p.5):** Skills are represented by Skill tokens; each character has its own set; none are available at game start; a Hero gains one at each even-numbered Fame level; Skills from another character set may be used in the same way; the token icons indicate use/timing and the Skill Description card provides the detailed ability.
- **Official Walkthrough (p.16):** explains the three timing classes: once-per-Round Skills (with Motivation's special off-turn permission), persistent interactive Skills placed in the centre until the owner's next turn, and Skills without a special timing icon that may be used once each turn. It describes cooperative Skills replacing competitive Skills in solo/cooperative play and their solo secondary effect being available on the owner's ensuing turn only.
- **Compendium (p.93, Skill Tokens S1–S7):** clarifies own-turn timing unless the Skill text says otherwise; Skill use does not count as the Action phase unless stated; each use is a single activation; general restrictions on taking one's own Skill from the Common Skill offer; interactive Skill expiry by normal turn order even if the Round Order token is face down; scenario selection between competitive and cooperative interactive Skills; and the special Krang Flip-Back Skills. These are labelled as Compendium clarifications, not rewritten as printed core rules.
- **Expansion qualification:** Flip-Back behaviour belongs to named Krang Skills (Arcane Disguise, Battle Frenzy and Shamanic Ritual); it is not generalized to all Skills. The Compendium's detailed interactive Skill examples depend on each Skill's wording and combat participation status.

### Existing implementation cross-check

The app has a searchable Using Skills rule record but does not implement a Skill-token selection, usage, or expiry tracker. Fame progression already records even-level Skill rewards and the Round sequence records the reset of Skill tokens. No new interactive Skill tracker or gameplay automation was introduced.

### Regression coverage

Extended tests/core-rules.test.mjs to assert the official source/page, even-level acquisition, cross-character Skills, three timing classes, Motivation, interactive Skills, solo cooperative replacement and expiry, Compendium action-phase and single-use clarifications, Skill Offer restriction and Krang Flip-Back exception.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 17/18 solo-relevant topic areas have received targeted depth checks (Game Setup, Deed Cards, Units, Skills, Fame and Level Advancement, Reputation and Influence, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat, End of Turn, Forced Withdrawal, Wounds and Healing, End of Round, Final Scoring). One area remains: Mana.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and was not accessed.

Source build advanced from v0.5.263 (Field Guide visual foundation) to v0.5.264. Validation and Pages deployment for this build pending verification.
### Checkpoint 106 validation and deployment

GitHub Actions validation **run 1130** (`50080818441`) passed on commit `b6b9e0ac2cb1e2bcaa1e4c2b8c7c3fc15602cab8`. All steps completed successfully, including JavaScript syntax, Map Icons, the complete core-rules suite, movement/interaction, combat, End of Turn/Wounds, End of Round/scoring, Fame/Level/achievement, Reputation/Influence, all opponent and scenario tests, campaign scoring, solo scoring, session persistence/recovery and structured-data validation.

GitHub Pages workflow **run 1577** (`50080816535`) checked out the same commit; its Jekyll build and artifact upload completed successfully. At the time of this report update, the separate deploy job remains queued, so publication of v0.5.264 is not yet confirmed. The last confirmed published build remains v0.5.260.
### Subsequent source build alignment

After the Skills audit, the repository advanced to **v0.5.265** with the expansion-colour identity update. The app shell and README already reflected that build; application and reference module cache markers were aligned to v0.5.265 in commits `239d4ee65f8999e6fd69c8606909017d793594be` and `2c23abd6c055f1cb53bec9def638932bb2dbb1c4`. Validation run 1131/1132 and Pages runs 1579/1580 were triggered by these source changes and were pending at the time of this note. The earlier v0.5.264 Pages build completed successfully, but its deploy job was still queued; neither build is described as published until a deploy job succeeds.
## Checkpoint 107 — Using Mana

Audited Using Mana against the supplied September 2018 Ultimate Edition Rulebook (printed pp.3 and 5), the official Ultimate Edition Walkthrough (Mana section, printed p.5), and the Compendium of Q&A (9 December 2026; printed pp.5–6).

### Source distinctions

- **Printed Ultimate Edition rulebook (pp.3, 5):** establishes the Source setup (actual player count plus two dice; at least half basic colours), the four basic colours, pure mana versus crystals, the three-crystal-per-basic-colour limit, conversion of crystals during the owner's turn, gold/black special-colour rules, the one free Source die each turn, immediate use of a taken die, reroll/return at End of Turn, and Day/Night depletion.
- **Official Walkthrough (Mana section, p.5):** clarifies the physical representation and handling of mana tokens versus crystals, the Source as a shared pool, setup rerolls to maintain at least half basic-colour dice, and that Source dice taken due to an effect are additional to the one free die each turn.
- **Compendium (pp.5–6, Mana Q1–Q10 and S3–S14):** clarifies additional Source dice, depleted dice, Dungeon/Tomb and Mana Pull exceptions, immediate colour choice and spending of daytime gold Source dice, off-turn mana tokens, surplus crystal timing, the distinction between mana tokens and crystals, red/blue-powered Attack and Block not automatically becoming Fire/Ice, and Source reroll/setup timing. These are retained as Compendium clarifications, not presented as printed core rulebook text.

### Specific rule distinctions preserved

- General effects that grant a crystal convert to a mana token when the player is already at three of that colour. Crystal Mine and combat-reward rules are explicit exceptions: an over-cap reward gives nothing. The Compendium further clarifies the post-step-3a timing case.
- The once-per-turn free Source die is separate from Source dice granted by card effects. A Source die must be taken when ready to use it and the mana spent immediately; any dice taken and used are rerolled at End of Turn.
- Depleted Source dice may still be taken, but that does not make their mana usable. Dungeon/Tomb is always Night for mana purposes; Mana Pull is a named card exception, not a general permission to treat black as wild.
- Gold can substitute for a basic colour only. A daytime gold Source die must be assigned and spent immediately; an immediate Crystallize conversion into a basic-colour crystal is the stated way to preserve a basic-colour resource for later.
- Mana tokens in the Play area and crystals in Inventory use the same physical tokens but have different rules. Off-turn tokens have a Compendium-defined expiry; crystals cannot be converted outside their owner's turn.

### Expansion cross-check

The supplied Lost Legion, Shades of Tezla and Apocalypse Dragon materials were checked for general changes to the mana system. They add card-, site-, scenario- and opponent-specific mana uses (including Volkare/Proxy Player procedures and special Dungeon/Tomb or card effects), but do not replace the four-basic/two-special-colour player framework. Those local instructions remain specific exceptions rather than being generalized to all mana use.

### Existing implementation cross-check

The searchable Using Mana record existed before this checkpoint. It already captured the basic colours, crystals, Source and Day/Night depletion, but needed explicit separation of free versus effect-granted Source dice, depleted-die access, gold die immediate-spend timing, Dungeon/Tomb and Mana Pull exceptions, off-turn mana tokens, and the distinct over-cap handling of general crystal effects versus Mine/combat rewards. No mana inventory tracker or automated Source-die interface was introduced.

### Regression coverage

Extended tests/core-rules.test.mjs to assert printed source/pages, basic and special colours, pure mana versus crystals, cap and conversion, Source setup and half-basic condition, free versus effect-granted dice, immediate use and reroll, depletion, Dungeon/Tomb and Mana Pull exceptions, gold-die handling, off-turn token expiry, over-cap Mine/combat rewards, and Compendium Attack/Block colour clarification.

### Updated audit progress register (work units, not a percentage)

- Map Icons catalogue: 16/16 top-level entries have received targeted official-source checks. First-pass audit complete.
- Dedicated official solo scenarios: 17 catalogued; 11 have received targeted source work, 6 still need their first full targeted audit (2 base-game and 4 Shades of Tezla). The 11 remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: **18/18** solo-relevant topic areas have now received targeted depth checks: Game Setup, Deed Cards, Units, Skills, Mana, Fame and Level Advancement, Reputation and Influence, Round Sequence, Player Turn, Movement, Interacting with Locals, Combat with Enemies, Player versus Player Combat, End of Turn, Forced Withdrawal, Wounds and Healing, End of Round, Final Scoring. This completes the planned first-pass core-topic audit; scenario-specific and expansion-wide sign-off remains separate.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla still requires its dedicated systematic pass.
- Physical Site Description card inventory: closed and verified by the project owner. It remains out of scope and was not accessed.

Source build advanced from v0.5.265 to **v0.5.266** for the checkpoint 107 audit. Validation and Pages deployment pending verification.
### Checkpoint 107 validation and deployment

GitHub Actions validation **run 1138** (`50081683096`) passed on commit `33992fb0b6f064d88d6d247e0e68b2ab1f6eb1a2`. All workflow steps succeeded, including JavaScript syntax, Map Icons, the complete Ultimate Edition core-rules depth suite, Movement/Interaction, combat, End of Turn/Wounds, End of Round/scoring, Fame/Level/achievement, Reputation/Influence, Dummy Player, Volkare, scenario inheritance, Proxy Player, campaign scoring, solo end-game scoring, session persistence/recovery and structured-data validation. The Mana-specific regression assertions passed as part of the core-rules depth step.

GitHub Pages deployment **run 1589** (`50081681081`) completed successfully on the same commit. Its Jekyll build, artifact upload and Deploy to GitHub Pages job all succeeded. This verifies publication of source build **v0.5.266**.

## Checkpoint 108 — Base-game solo scenarios (Ultimate Edition)

The dedicated base-game solo scenario audit has now covered both Ultimate Edition entries against the supplied September 2018 rulebook, printed pp.18–19.

- **First Reconnaissance — Solo (p.18):** confirmed four Rounds, two-player setup with eight Countryside tiles, one standard Dummy Player, Solo Conquest Tactic selection/removal, ascending-number Countryside order, no city conquest/entry, 1 Fame per newly revealed tile, no Elite Units, delayed Spell/Advanced Action reveal, standard Achievements without titles, and the optional pressure-free alternative that ignores the Dummy Player.
- **Solo Conquest (p.19):** confirmed six Rounds, Wedge setup (7 Countryside, 2 city and 2 non-city Core tiles), city levels 5 then 8, standard Dummy Player, removal of competitive Spells 109–112 and the marked interactive Skill, solo Tactic procedure, final-turn timing, victory condition and all five printed scoring bonuses. Optional city-level adjustment and Megapolis are recorded as variants rather than default setup.
- **Data correction:** removed the shared competitive Spell/interactive Skill removal from the First Reconnaissance record. Those removals are specific to Solo Conquest in the Ultimate Edition text. This prevents Solo Conquest setup from being incorrectly imposed on First Reconnaissance.
- **Source separation:** Apocalypse Dragon p.23 is a later distinct First Reconnaissance Solo variant; its Spell/Skill removals, Gold Unit exclusion and goal/time scoring are not blended into the Ultimate Edition p.18 variant.
- **Unresolved interpretation:** Compendium O31 City Leader scoring for Solo Conquest remains explicitly open; no scoring choice was hard-coded. Compendium Setup S1–S5 remains a secondary clarification for initially placed Wedge tiles.
- **Regression tests:** extended tests/scenario-guide.test.mjs with scenario-specific assertions for both entries, including the corrected scope of card/Skill removal and unresolved City Leader scoring.
- **Implementation boundary:** no new game automation or UI was introduced; scenario procedures remain reference data and player-administered.

### Updated audit progress register

- Map Icons catalogue: 16/16 first-pass targeted checks complete.
- Dedicated official solo scenarios: 17 catalogued; 13 have now received targeted source work, including both base-game entries. Four Shades of Tezla scenarios still need their first full targeted audit. The 13 targeted records remain subject to end-to-end sign-off.
- Integrated Ultimate Edition core rules: 18/18 first-pass topic depth checks complete.
- Expansion rulebooks: Lost Legion and Apocalypse Dragon have substantial targeted coverage; Shades of Tezla systematic audit remains outstanding.
- Physical Site Description card inventory: closed and untouched.

Source build advanced from v0.5.270 to **v0.5.271**. Automated validation and GitHub Pages deployment are pending verification.


## Checkpoint 109 — Shades of Tezla dedicated solo scenario audit

Completed full targeted audits of all four dedicated Shades of Tezla solo scenarios against the supplied official expansion rulebook: Life and Death (pp.6–7), The Realm of the Dead (pp.9–10), The Hidden Valley (pp.10–11), and The Lost Relic (pp.12–13).

The audit covered map and tile setup, faction leader levels, standard Dummy Player and friendly-city shields, competitive Spell and interactive Skill handling, Tactic selection/removal, faction enemy placement, scenario-specific procedures, starting modifiers, objective and final-turn timing, victory and scoring. The Lost Relic's required Starting at a Higher Level procedure was also checked against pp.12–14.

- Confirmed the shared solo procedure: remove competitive Spells 17–20; use cooperative interactive Skills if Lost Legion is owned or remove interactive Skills as instructed; human selects Tactic first, Dummy takes a random remaining Tactic; remove both used Tactics at each Day/Night end; human only takes the final turn after the objective.
- Confirmed Life and Death's north/south faction treatment, city placement restrictions, Hidden Valley/Necropolis leader placement, Glade/Graveyard liberation and rewards, and +1 Reputation reward.
- Confirmed Realm of the Dead's Pursuit marking, Graveyard enemy sequence and ordered rewards, one-mana sealing action, one-player-per-Graveyard restriction, starting Fame/Reputation and additional Source die/Unit.
- Confirmed Hidden Valley's Ambush exception for setup enemies, triple exploration Move cost and modifier order, Influence-as-Move permission, tile placement after defeating rampaging Elementalists, and special White City keep defence.
- Confirmed Lost Relic's two-Round limited map, level-3/9-Fame start, higher-level setup procedure, Fame-per-tile and ruined-city bonus, destroyed-city/relic rules, Core Draconum replacement, extra Source die/Unit and city-recruitable Elite Unit removal.
- All four scenario records now identify full targeted audit coverage; the Realm of the Dead Graveyard placement wording was clarified.
- Added regression assertions for all four audit records, shared solo procedures, scenario-specific setup, modifiers, objectives, scoring and Lost Relic preparation.

No new gameplay automation or UI was introduced. Scenario procedures remain player-administered reference data.

### Updated audit progress register

- Map Icons catalogue: 16/16 first-pass targeted checks complete.
- Dedicated official solo scenarios: **17/17** catalogued scenarios have now received targeted source work, including the four Shades of Tezla scenarios. End-to-end sign-off across all 17 remains outstanding.
- Integrated Ultimate Edition core rules: 18/18 first-pass topic depth checks complete.
- Expansion rulebooks: the dedicated Shades of Tezla solo scenario pass is complete; a broader systematic audit of all Shades of Tezla expansion rules remains outstanding. Lost Legion and Apocalypse Dragon retain substantial targeted coverage.
- Physical Site Description card inventory: closed and untouched.

Source build advanced from v0.5.271 to **v0.5.272**. Validation and GitHub Pages deployment are pending verification.


### Checkpoint 109 validation correction and build alignment

The first validation attempt found a compatibility issue in the audit metadata label: an existing repository-wide assertion expects the established status value `verified_against_official_source`. The source audit itself was not disputed. The four records now preserve that stable status and carry the additional `audit_depth: full_targeted_audit_complete` field to express the expanded scope. Regression assertions were aligned with the established schema. Build advanced to **v0.5.273** after this correction; validation and Pages deployment are pending.


## Checkpoint 110 — Solo scenario guide end-to-end sign-off (v0.5.274)

Confirmed GitHub Pages deployment of v0.5.273 in run 1627 (run ID 50086871658); build, deploy and status-report jobs all succeeded. Reviewed the scenario guide renderer against the four scenario data groups and the 17-entry official solo catalogue.

The review found that the guide omitted scenario Round limits, did not render shared solo procedures for the base-game, Shades of Tezla or Apocalypse Dragon data groups because their property names differ, and failed to display the singular printed-page field used by Solo Blitz. Updated the guide to expose the Round limit, normalize shared solo procedures across all four data groups (including Volkare's shared solo setup), and support singular printed-page provenance. Added regression coverage linking all 17 catalogue entries to scenario data and checking the rendered section model for all scenarios.

README version metadata corrected from v0.5.272 to v0.5.274. Source build bumped to v0.5.274. Automated validation and GitHub Pages deployment for this checkpoint are pending at report creation. This is a guide/data-structure sign-off, not a physical 17-scenario table playthrough or a claim that every scenario has completed line-by-line end-to-end gameplay testing.


Checkpoint 110 correction: the first validation attempt exposed literal newline escapes in the generated scenario-guide source. Corrected the source and test declarations; bumped the source version to v0.5.275. The initial failed validation run was 1159; subsequent validation and Pages workflows for the corrected commits are being checked.

Checkpoint 110 test correction: retained the established scenario-guide assertion by updating its expected shared-rules heading to the normalized “Shared solo rules” label. Earlier validation run 1163 failed on this outdated heading expectation, not on application logic. Source build bumped to v0.5.276; latest validation and Pages results remain pending.


Checkpoint 110 inheritance-test refinement: the guide test helper now resolves inherited records before checking their displayed sections, matching the production renderer's behaviour. This ensures Volkare's Return — Blitz is tested with its inherited scoring and phases. Validation run 1167 exposed the test-helper omission; the application inheritance resolver itself passed its existing regression assertions. Source build bumped to v0.5.277. Final validation and Pages deployment are pending.


## Checkpoint 111 — Scenario guide completeness (v0.5.278)

Verified that v0.5.277 is published: GitHub Pages run 1651 succeeded on commit 52261bea9bfe6889c22095b10dc6f3af92cdfdb5. Repository validation run 1172 also passed on that commit.

A further presentation audit compared all 17 structured scenario records with the guide's rendered sections. It found important player-facing fields that were stored but not displayed: Lost Relic higher-level character preparation and Elite Unit exclusions; Volkare deck construction, deck exhaustion and scenario overrides; Solo Conquest Challenge Hero objectives and Hero-specific scoring adjustments; and Apocalypse Dragon end-condition timing and campaign-variant references. The guide now includes dedicated sections for these fields, along with friendly-city details, official solo-conversion permission, scoring scope, campaign modifiers and final-turn information. Nested arrays and objects are now rendered as readable nested lists rather than flattened JSON strings.

Regression tests assert the presence of these scenario-specific sections. Source build advanced to v0.5.278. Validation and Pages deployment for this checkpoint are pending. This remains a data-to-guide completeness audit, not a physical playthrough of all 17 scenarios.


## Checkpoint 112 — Volkare scenario source-to-guide audit (v0.5.280)

Rechecked the three dedicated Lost Legion solo scenarios against the supplied official Lost Legion rulebook and the structured scenario records: Volkare's Return — Epic (printed pp.14–15), Volkare's Return — Blitz (p.16, inheriting the Epic procedures with its own four-Round/map/difficulty/end-condition changes), and Volkare's Quest (printed pp.17–19). The existing structured procedures were checked across map and tile setup, independent Combat/Race difficulty axes, deck construction, marked Unit-offer slots and Wound handling, solo Tactic procedure, Volkare's turn algorithm, portal movement/closure, attacked-player outcomes, combat outcomes, Round end, final-turn timing, victory and scoring.

The source-to-guide pass found that Volkare records retained their official printed-page references inside the scenario and setup audit metadata, but the guide footer only read top-level page fields. This meant the rendered guide could fall back to “see rulebook” despite having precise provenance. Added a shared page resolver that combines and de-duplicates scenario and setup audit page references. Added explicit full-targeted-audit metadata and dimensions for all three Volkare records, including the inherited scope for Blitz. Regression tests now assert official audit status/depth, key audit dimensions, guide section presence and the combined page provenance.

No gameplay rules or scenario setup values were changed. Site Description cards remain closed and untouched. This is a source/data/guide consistency check, not a physical table playthrough.

Source build advanced to **v0.5.280**. Validation and GitHub Pages deployment are pending verification.


Checkpoint 112 validation correction: the Blitz scenario inherits its scoring model from Epic, so its audit dimension is explicitly recorded as `inherited_scoring` rather than implying a separate scoring transcription. The first test attempt (run 1183) correctly caught this mismatch in the new assertion. Source build advanced to v0.5.281; validation and Pages deployment are pending.


Checkpoint 112 test correction: the first audit assertion still expected a separately transcribed `scoring` dimension on Blitz, although Blitz inherits Epic scoring. Updated the regression assertion to require `inherited_scoring` for Blitz and `scoring` for the two independently specified scenarios. Source build advanced to v0.5.282; validation and Pages deployment are pending.


Checkpoint 112 structured-data validation correction: the repository-wide validator retains the established `end_conditions`, `victory_condition` and `scoring` audit dimension contract. Preserved those dimension labels alongside the more granular scenario-specific coverage labels (including `inherited_scoring` for Blitz), rather than weakening the validator. The targeted guide tests passed in run 1188; the structured-data validator exposed this compatibility requirement. Source build advanced to v0.5.283; validation and Pages deployment are pending.


## Checkpoint 113 — Shades of Tezla source provenance (v0.5.287)

Reviewed the four dedicated Shades of Tezla solo scenario records against the supplied official expansion rulebook: Life and Death (printed pp.6–7), The Realm of the Dead (pp.9–10), The Hidden Valley (pp.10–11), and The Lost Relic (pp.12–13). The structured setup, special rules, scenario end, victory conditions and scoring were checked against their solo sections. The existing scenario guide exposes their Round limits, shared solo procedures, scenario-specific sections and scoring.

The review identified a provenance gap for The Lost Relic: its higher-level character preparation explicitly cites printed pp.13–14, but the scenario-level source pages ended at p.13. Added a separate official setup audit for the higher-level preparation procedure on pp.13–14. The guide's existing source-page resolver now combines these references and reports pp.12–14. Regression coverage asserts the setup audit dimensions, higher-level preparation section and complete guide provenance.

Also aligned the application module cache-busting version with the current app build. The repository's HTML shell and README were already at v0.5.286 while js/app.js still imported its modules with v0.5.283 query strings; v0.5.287 now consistently versions those imports. Site Description cards were not changed. This is a source/data/guide consistency audit, not a physical table playthrough.

The v0.5.286 validation run 1200 passed. v0.5.287 validation and Pages deployment are pending verification.


## Checkpoint 114 — Apocalypse Dragon solo scenarios: opening pair (v0.5.288)

Compared the first two Apocalypse Dragon solo scenario records with the supplied official 2026 rulebook: Solo Blitz (printed p.24) and For the Council — Solo (p.25). Solo Blitz checks cover its four-Round limit, Wedge setup, level-6 city, standard Dummy/card/Skill preparation, Blitz starting Fame/Reputation/level-up bonus/extra Source die/Unit, Tactic selection/removal, last-turn timing, victory and scoring. For the Council checks cover its three-Round limit, Wedge and tile counts, seeded Village Countryside stack, friendly city and shared Shields, Dummy/card/Skill preparation, Quest rules, first-Day-only Tactic removal, end at the end of the second Day, Reputation +2 victory threshold and Quest-point scoring adjustments.

Both records previously had official-source status but only three coarse audit dimensions. Expanded them with full targeted-audit depth and scenario-specific dimensions. Regression tests now verify the source page, key setup and scoring values, and the presence of the relevant guide sections and source provenance. No scenario rules were changed; this checkpoint improves explicit audit coverage and protects the current transcription. The remaining Apocalypse Dragon solo records still require the same detailed pass. Site Description cards remain untouched.

Source build advanced to v0.5.288. v0.5.287 validation passed in run 1204; Pages deployment run 1702 is pending. v0.5.288 validation and deployment are pending verification.


Checkpoint 114 provenance-test correction: For the Council's solo section is on printed page 25, but the scenario overview and shared Quest context begins on page 24. The structured record correctly cites [24,25], so the guide assertion now expects both pages rather than only the solo-variant page. The first test attempt (run 1206) caught the too-narrow expectation; no scenario data correction was needed. Source build advanced to v0.5.289; final validation and Pages deployment are pending.


Checkpoint 114 schema-alignment correction: the shared repository validator requires the established `scenario_end` audit dimension on Apocalypse Dragon records. Added this stable dimension alongside the new scenario-specific dimensions for Solo Blitz and For the Council — Solo. The targeted scenario-guide test passed after correcting the For the Council page expectation; the structured-data validator then caught the missing legacy dimension. Source build advanced to v0.5.290; validation and Pages deployment are pending.


Checkpoint 114 audit-schema correction: the structured-data validator also requires the stable `victory_condition` dimension for every Apocalypse Dragon solo record. Added it to both Solo Blitz and For the Council — Solo, retaining the more detailed audit dimensions. The first schema-alignment pass had restored `scenario_end` but had not yet restored this required label; validation run 1215 caught it. Source build advanced to v0.5.291; validation and deployment are pending.


Checkpoint 114 final schema-alignment correction: the repository validator requires the established `scoring` dimension as well as `scenario_end` and `victory_condition`. Added the stable scoring label to both audited Apocalypse Dragon records alongside their detailed audit dimensions. Validation run 1218 caught the remaining missing label. Source build advanced to v0.5.292; final validation and Pages deployment are pending.


## Checkpoint 115 — Against the Apocalypse solo (v0.5.295)

Completed a targeted source-to-data-to-guide audit of **Against the Apocalypse — Solo** against the official Apocalypse Dragon rulebook (printed pages 26 and 28). The scenario record was already populated; this checkpoint strengthens its audit record rather than changing the transcribed rules. The review covers the three-round Wedge setup, required Ziggurat and Pyramid tiles, friendly-city Shields, Standard Dummy and card/Skill preparation, scenario-card Shield initialization, tile-reveal destruction/possession procedure, repeated Shield-row checks, the exhausted-tile-deck exception, site restoration and Mage Tower exception, possessed-enemy token rewards, Tactic procedure, both end objectives, last-turn timing, victory and all scoring components.

Added a full targeted-audit dimension register and regression coverage for the source-backed setup, special-rule exceptions, end objectives, victory, scoring and guide section/page provenance. The official source text confirms the scenario ends only when both the Destroyed Site token and conquered-floor objectives are satisfied; the human player then receives one last turn and the Dummy does not. The scenario's scoring base is Fame, with standard Achievements except no titles, plus the scenario-specific token, floor, victory and early-round points and the Dummy/end-announcement adjustments.

Site Description cards remain untouched. Broader Apocalypse Dragon solo scenarios remain to be audited to the same depth; this checkpoint does not constitute physical playtesting or a complete expansion-wide sign-off.

Source build advanced to v0.5.295. Validation and GitHub Pages deployment are pending verification.


## Checkpoint 116 — Against the Horsemen solo (v0.5.298)

Completed a targeted source-to-data-to-guide audit of **Against the Horsemen — Solo** against the official Apocalypse Dragon rulebook, printed pages 28–30. Corrected the scenario's page provenance from [28,30,31] to [28,29,30]; page 31 begins the next scenario and is not part of this Horsemen solo procedure.

Expanded the structured setup to make the predefined map layout, all 11 Countryside tiles, four City and four Core non-city tiles, four level-2 Horsemen, their face-down starting placement and solo Dummy/card/Skill preparation explicit. Expanded the special rules to cover the central magical glade/portal effects, Coral's coastline exception, Horsemen movement and terrain/Hero exceptions, Tactic tie-break, third-Round ritual transition, fortification and Forced Withdrawal, reveal timing, combat reference and the official Horsemen's Horses variant. Clarified final-turn timing, including immediate game end if the Round ends during the last-turn sequence.

Added a full targeted-audit dimension register and regression coverage for setup, movement, ritual timing, variant treatment, victory, scoring, guide sections and printed-page provenance. The source confirms four rounds, four level-2 Horsemen, a predefined 11-Countryside/4-Core non-city/4-City map, and victory only by defeating all four before the ritual is completed.

No new gameplay automation or UI was introduced. Site Description cards remain untouched. This is a source/data/guide audit, not physical playtesting.

Repository validation history note: the latest completed full validation before this checkpoint (run 1239) failed in the structured-data validator at the existing assertion that core rules remain inherited when an expansion is selected. Its scenario-guide, scoring, persistence and other preceding test steps passed. This is a separate repository issue and has not been weakened or bypassed here; the new targeted scenario-guide test and subsequent full validation remain to be confirmed.

Source build advanced to v0.5.298. Validation and GitHub Pages deployment are pending verification.


Checkpoint 116 provenance-test correction: the first targeted run caught that the scenario's top-level printed-page list had been corrected but its nested audit provenance still retained the old [28,30,31] list. Corrected the nested audit to [28,29,30], matching the official Horsemen solo section (overview/setup p.28, special rules p.29, solo end/scoring p.30). The regression assertion remains strict and checks the guide's resolved source pages. Source build advanced to v0.5.299; final validation and Pages deployment are pending.


Checkpoint 116 wording correction: the campaign regression suite checks the explicit phrase "Dummy does not" when confirming the Horsemen end sequence grants the final turn only to the human player. Aligned the scenario wording to that concise, source-faithful statement while retaining the immediate-end-if-the-Round-ends clause. Earlier run 1248 caught the mismatch; no rules change was required. Source build advanced to v0.5.300; final validation and Pages deployment are pending.


Checkpoint 116 campaign-contract correction: the campaign regression assertion also requires the exact phrase "all Horsemen are defeated". The scenario wording had inserted "four" between "all" and "Horsemen", which was semantically equivalent but failed the existing text contract. Restored the established phrase without changing the rule. Run 1255 caught this mismatch. Source build advanced to v0.5.301; final validation and Pages deployment are pending.


## Checkpoint 117 — Against the Dragon solo (v0.5.303)

Completed a targeted source-to-data-to-guide audit of **Against the Dragon — Solo** against the official Apocalypse Dragon rulebook, printed pages 31–37. Corrected the scenario provenance from [31, 32, 34] to [31–37], covering the shared Dragon overview/air-attack rules, solo turn sequence and solo scenario setup, special rules, lair procedure and scoring.

Expanded the scenario setup to record the four-round Wedge map, five Countryside tiles, one City tile, two Core non-city tiles including *3*, friendly-city Shields, four level-4 Horsemen, level-5 Dragon heads, and standard Dummy/card/Skill preparation. Expanded the rules audit to cover the solo Dragon turn schedule, site destruction eligibility and targeting before/after lair reveal, target tie-breaks and Destroyed Site token exhaustion, player targeting and portal exception, the attacked player's response options, head attack levels and site-protection effects, Magical Glade mana, site destruction exceptions, lair placement and Dragon turn suspension.

Corrected the scoring record to include 3 points per defeated Horseman, in addition to 5 per defeated non-Control head, 15 for defeating all heads, 30 per Round finished early, one point per unflipped Dummy Deed card and the 5-point unannounced-End-of-Round bonus. Added regression coverage for setup, rules exceptions, end timing, victory, scoring, guide sections and exact source-page provenance.

Site Description cards remain untouched. This is a source/data/guide audit, not physical playtesting. The next Apocalypse Dragon solo sections still requiring targeted audit are **Apocalypse is Here**, **The Fractured Lands** and **Solo Conquest Challenge**.

The previous Pages run 1786 was cancelled, so v0.5.301 is not confirmed as published. The latest verified published build remains v0.5.297. The repository's latest known full validation failure remains the separate core-rules inheritance assertion in `tests/validate-data.mjs`; this checkpoint does not weaken or bypass it.

Source build advanced to v0.5.303. Validation and GitHub Pages deployment are pending verification.


## Checkpoint 118 — Dummy Player and Proxy Player Rules integration (v0.5.309)

Responded to the Rules-section gap: the catalogue already referenced `data/opponents/standard-dummy.json` and `data/opponents/proxy-player.json`, but `js/rules.js` treated `data_file` topics as title/summary-only entries. The detailed opponent data was therefore present in the repository but never converted into the `procedure` and `exceptions` fields that the Rules renderer displays. This produced the empty entries observed by the project owner.

Updated the Rules index loader to load the two opponent data files and normalize them into searchable rule records. The Dummy Player entry now exposes setup, Tactic handling, turn/card-flip procedure, new-Round preparation, solo Skill handling, state and automation boundaries. The Proxy Player entry now exposes setup, turn/objective-card algorithm, green/red/white/blue objectives, movement allowance and pathing, movement interruptions, action outcomes, interaction priorities, decision rules, new-Round handling, compatibility and automation boundaries. Both entries show their official printed source pages.

Source cross-check: Standard Dummy Player, Ultimate Edition rulebook printed pages 14–15; Proxy Player, The Apocalypse Dragon rulebook printed pages 16–19. Added structured regression assertions to ensure the two catalogue entries render substantive procedure and exception content, key mechanics remain searchable, and page provenance is correct.

This is a presentation integration and targeted source cross-check, not a claim that every possible Proxy Player/map-state decision has been automated. The physical map remains authoritative; the app must not invent map distances or paths.

Source build advanced to v0.5.309. Validation and Pages deployment require CI confirmation.


## Checkpoint 119 — Reference section hierarchy and Lost Legion styling (v0.5.310)

- Moved the Cities reference category ahead of Enemy movement, keeping category content and city data unchanged.
- Applied the Lost Legion purple expansion treatment to the Enemy movement category heading and outer category surface.
- Reused the established expansion palette; Apocalypse Dragon and Quest reference categories are unchanged.
- Updated reference module cache versions and the visible build version.
- Validation note: validation run 1291 failed at the core-rule inheritance assertion in tests/validate-data.mjs:205; all preceding checks, including Dummy and Proxy Player tests, passed. The Pages workflow for v0.5.309 completed successfully.


## Checkpoint 120 — Lost Legion reference colour correction (v0.5.311)

- Changed the Enemy movement category surface and heading from purple to a warm pink treatment, as requested, while retaining its existing position after Cities.
- Kept the Lost Legion-specific category class and left the Rules content and other expansion palettes unchanged.
- Updated application, stylesheet and reference cache versions and build documentation.
- Validation note: repository validation run 1296 for v0.5.310 failed at the existing core-rule inheritance assertion in tests/validate-data.mjs:205. The v0.5.310 Pages deployment completed successfully.


## Checkpoint 121 — Campaign and achievement provenance integration (v0.5.312)

- Corrected Rules source badges to derive expansion labels from source provenance: the official Apocalypse Dragon Campaign Book maps to The Apocalypse Dragon; the official Ultimate Edition Walkthrough maps to Base Game, matching the source of Standard Achievement Scoring.
- Integrated the existing structured Apocalypse Dragon solo campaign data into the Rules entry rather than leaving its data_file topic as a title-only shell. The generated searchable record covers both campaigns, scenario branches, starting levels, score bands, variants, carry-over and campaign endings.
- Preserved source hierarchy: Campaign Book is primary for campaign paths; Ultimate Edition Walkthrough is primary for standard achievement formulas; Ultimate Edition rulebook supports scenario scoring; community Q&A remains secondary for solo title exclusion and level-cap clarification.
- Added regression checks for source classification, non-empty campaign procedure, both campaigns, the Solo Conquest Challenge branch and non-victory star handling. Existing core-rules inheritance assertion remains unchanged.

Source build advanced to v0.5.312. Validation and Pages deployment require CI confirmation.
