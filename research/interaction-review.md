# Interaction Review — Solo Play Task Flows

**Status:** UX review of the low-fidelity wireframe; no application UI or domain feature code.
**Inputs:** Current mobile wireframe, solo opponent specifications, campaign definitions, progression data and application-state contract.

## 1. Findings

The four-destination structure remains suitable. The interface should be task-led: Play shows the next useful action, but never implies that a physical action has already happened.

The wireframe needs these refinements before a clickable prototype:
1. Campaign-started scenarios launch within campaign context, not as unrelated new games.
2. Dummy Player turns distinguish the initial three-card flip from colour-triggered bonus flips.
3. Round progression distinguishes player turn completion, Dummy End of Round announcement and actual round transition.
4. Multiple Fame level-ups are processed sequentially.
5. Reputation preserves exact L/H track positions.
6. Save/resume restores pending prompts without replaying opponent turns.
7. Player-confirmed physical actions remain distinct from app calculations.

## 2. Start a standard solo scenario

**Entry:** Play → Start Solo Game.

1. Choose a dedicated official solo scenario.
2. Choose a Hero from the selected edition/expansion context.
3. Show the opponent defined by that scenario; do not assume Standard Dummy universally.
4. Offer Proxy Player only where compatibility is explicitly recorded; it is off by default.
5. Present grouped setup tasks: physical components, tactic procedure, Dummy Hero/deck/crystals and scenario-specific setup.
6. Player confirms each task.
7. Start Game creates a session snapshot with scenario/content version and selected opponent engine.

The player uses physical components for random Hero/tactic/card choices. Back navigation preserves setup choices; leaving setup does not create an active session. A save failure must be visible.

**Acceptance:** Before starting, the player can identify the scenario, Hero, opponent and remaining physical setup tasks.

## 3. Standard Dummy Player turn

The official procedure uses an initial flip of up to three cards. Only the colour of the last card in that initial group is checked. Matching crystals determine additional flips; those additional cards do not trigger another colour check.

1. Prompt: **Flip up to 3 Dummy cards.**
2. Player confirms how many cards were physically available/flipped (0–3).
3. If fewer than three were available, record the count and state that the Dummy announces End of Round on its next turn. Do not announce it immediately.
4. If exactly three were flipped, ask for the last card's colour.
5. Show the matching crystal count already recorded.
6. Calculate additional flips, capped by cards remaining.
7. Player confirms the bonus cards were physically flipped.
8. Update deck/discard counters and show the next prompt.

**Timing distinction:** If the deck is empty at the start of a Dummy turn, announce End of Round immediately. If a turn begins with fewer than three cards, flip what remains and announce End of Round on the next Dummy turn. Do not collapse these cases into one state.

Acceptance vectors:
- 0 cards at turn start → announce End of Round.
- 2 cards at turn start → flip 2; announce End of Round on next Dummy turn.
- 3 cards; last colour has 0 crystals → no bonus.
- 3 cards; last colour has 2 crystals; 5 remain → 2 bonus flips, no chain.
- 3 cards; last colour has 3 crystals; 1 remains → 1 bonus flip; next Dummy turn announces End of Round.

The app calculates procedure and records confirmation; it never claims to flip physical cards.

## 4. Fame and level-up

Fame is stored numerically. The existing levels 1–10 thresholds are explicitly marked as a physical-track transcription pending owner-board cross-check. The currently supplied image set contains campaign-book pages, campaign sheets and fantasy artwork; it does not contain a clear photograph of the Fame/Reputation board.

Until verified:
- Allow numeric Fame entry.
- Do not silently derive Hero level from the pending threshold table.
- If entered, label level as player-confirmed, not app-calculated.
- Keep level-up rewards informational and player-confirmed.

Once thresholds are verified, crossing multiple thresholds produces an ordered checklist, one level at a time. The player confirms each physical reward; the app does not choose cards, tokens or Hero statistics.

**Acceptance:** No crossed level is skipped, and no physical reward is marked complete without confirmation.

## 5. Reputation adjustment

Store the exact track position separately from its modifier. Duplicate spaces with the same modifier but different L/H notation remain distinct.

Proposed interaction:
1. Open Reputation adjustment.
2. Show the ordered track as a selectable control with L/H labels.
3. Player selects the physical marker's new space.
4. Show the resulting modifier and whether interaction is prohibited at X.
5. Confirm and save.

The exact track order and L/H transcription remain pending physical-component verification. Until then, do not present the provisional sequence as authoritative. A numeric-only stepper is unsuitable because it loses duplicate-space identity.

**Acceptance:** -1L and -1H persist as different positions even though their modifier is the same.

## 6. Campaign launch and checkpoint

A campaign scenario is launched from the campaign context. The campaign owns branch choice, starting conditions, history and carry-over.

1. Campaigns → choose Short or Long campaign.
2. Create the campaign record and show opening choices.
3. Player selects a branch; persist it.
4. Resolve campaign-specific setup and starting level.
5. Launch the scenario in Play with visible campaign context.
6. At completion, record victory/not-victorious separately from score.
7. Calculate stars using the section score bands and non-victory override.
8. Append scenario history and present only valid next branches.
9. Player selects and confirms the next branch.
10. Present the branch-specific carry-over checklist.
11. Save a checkpoint before the next scenario starts.

**Acceptance:** Refreshing at any checkpoint restores the same pending result, branch choice or carry-over task. Opening a screen never advances the campaign.

## 7. Correct a mistaken entry

A correction changes the app's record; it cannot reverse the physical game.
- Recent counter changes offer Edit/Undo with the previous value visible.
- Corrections to confirmed events explain dependent values that will be recalculated.
- Completed scenario/campaign corrections require confirmation and preserve a correction record.
- Recompute only deterministic app-managed values; never alter player-owned physical state.

**Acceptance:** A mistaken Fame entry can be corrected and recalculated without erasing the audit trail.

## 8. Resume after refresh or closure

On return:
1. Load saved session and campaign records.
2. Restore last confirmed state and pending prompt.
3. Show last recorded event and next required action.
4. Do not replay a Dummy turn, re-award a level-up, re-score a scenario or advance a branch.
5. If content has changed, show a compatibility warning and retain the saved scenario snapshot where possible.
6. If storage cannot be read, explain the problem and offer recovery/import guidance; do not silently show an empty new game.

**Acceptance:** A pending Dummy confirmation or campaign checkpoint returns exactly as saved.

## 9. Revised Play screen priority

1. Scenario and campaign context.
2. Day/Night, round and scenario phase.
3. Next action or pending confirmation.
4. Relevant opponent status only.
5. Fame and level status.
6. Reputation.
7. Scenario objective/end condition and quick links.

Do not show a permanent generic End Round primary button. Surface it only when the official flow and confirmed state permit it. Tracker controls remain available but secondary to the immediate procedural task.

## 10. Verification register

| Item | Evidence available | Status | Required action |
|---|---|---|---|
| Fame row-start thresholds, levels 1–10 | Existing transcription; walkthrough confirms early thresholds only | Pending | Clear physical board photo or direct component check |
| Fame marker beyond printed track | Secondary community Q&A and existing data caveat | Unresolved | Primary source/component confirmation; otherwise numeric total only |
| Reputation ordered spaces and L/H duplicates | Existing visual transcription; rulebook defines modifier use and central zero start | Pending | Clear physical board photo or direct component check |
| Campaign sheet fields | Owner-supplied campaign sheet photographs | Reviewed visually | Treat as optional history layout, not as authority for unprovided scoring rules |
| Dummy flip and empty-deck timing | Ultimate Edition rulebook pp.14–15 and structured state-machine data | Source-backed | Preserve distinct timing cases in tests |
| Campaign branch and scoring | Owner-supplied Campaign Book pp.1–8 and structured campaign data | Source-backed | Explicit victory confirmation and branch checkpoints |

## 11. Design gate

The interaction model is sufficiently specified for a clickable prototype, but not yet for full feature implementation. Before the first app shell commit:
- verify Fame and Reputation tracks or keep them explicitly player-confirmed;
- test the core tasks in a clickable mobile prototype;
- run the Node validation workflow after data changes;
- prototype persistence failure and restore behaviour;
- complete AA contrast checks for actual text/status combinations.

The first prototype should be narrow: navigation, scenario setup, active Play prompt, Dummy turn confirmation and campaign checkpoint—not the full application.


## Optional scenario variant discovery

The Solo Conquest selector includes a collapsed optional-variant note for **Volkare's Camp in Place of a City**. It states the official compatibility boundary (a scenario without Volkare and with an unconquered enemy city), distinguishes stationary camp rules from Return/Quest, and points to Lost Legion printed p.11. The note is data-driven from the official solo catalogue and does not create a new scenario or alter setup defaults. Other scenario selectors remain unchanged unless a variant is explicitly registered as compatible.
