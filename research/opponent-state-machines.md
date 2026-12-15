# Solo Opponent State Machines — Implementation Specification

**Status:** Implemented domain engines for Standard Dummy Player and initial Volkare/Proxy Player guided flows; continue validating against physical play.
**Scope:** Standard Dummy Player, Volkare's solo scenarios, and the optional Apocalypse Dragon Proxy Player.
**Authority:** Ultimate Edition rulebook (Dummy Player, printed pp.14–15); The Lost Legion rulebook (Volkare, pp.6–8 and solo scenarios pp.14–19); The Apocalypse Dragon rulebook (Proxy Player, pp.16–19). See `data/references/sources.json` for source records and `data/opponents/` for structured rule data.

## 1. Architectural rule

These are three distinct engines, not three modes of one generic opponent.

- **Standard Dummy Player:** a deck-driven pacing mechanism. It does not move on the map, explore, fight or interact.
- **Volkare:** a scenario-specific active opponent with a Deed deck, army, movement/action resolution and different rules for Return and Quest.
- **Proxy Player:** an optional active variant layered over the normal Dummy setup. It uses objectives and a Hero figure, and is not automatically compatible with every scenario.

A session selects exactly one applicable opponent engine. Never run the Standard Dummy deck-turn procedure in parallel with Volkare. Proxy Player replaces the Standard Dummy; it does not supplement it.

## 2. Standard Dummy Player

### State

Minimum persistent state:
- selected Dummy Hero;
- Deed deck remaining count and discard count;
- crystal counts by basic colour;
- tactic selection and scenario tactic-removal status;
- whether End of Round has been announced;
- remaining Dummy Skill stack and Common Skill offer.

The companion simulates the Dummy's individual card colours. It does not model Advanced Action card identities or effects: each card is represented by its colour, which is the information required by the Dummy draw algorithm. The original fan-made Dummy Player implementation uses a starting deck of 16 cards: four red, four green, four blue and four white. This is implementation reference data, not a claim that the official rulebook specifies the colour distribution. The app uses the same starting distribution for every selected Dummy Hero. Hero crystal inventories remain the values encoded in the app's current setup data and should be checked against the physical Hero cards.

### Turn transition

1. If deck count is zero, set `round_end_announced = true`; do not flip cards.
2. Otherwise draw up to three cards from the app-simulated shuffled colour deck and show their colours.
3. If fewer than three cards were available, end this turn without a colour check; announce End of Round on the Dummy's next turn.
4. If exactly three cards were drawn, inspect only the colour of the third card.
5. If there are no Dummy crystals of that colour, end the turn.
6. Otherwise flip up to the number of matching crystals. These additional cards do not cause another colour check.
7. If fewer additional cards were available than required, the Dummy announces End of Round on its next turn.

The UI shows the initial three-card draw as small coloured card rectangles, identifies the third card as the trigger, and displays any additional cards separately as bonus pulls. The app updates its simulated draw/discard state and remaining count. The player mirrors the displayed colours with the physical Dummy cards/crystals at the table.

### New Round transition

- The lowest Advanced Action removed from the offer is added to the Dummy deck, then the complete used-card pool is shuffled. In the companion, the player records the new card's colour; individual card identity/effect is not simulated.
- The lowest Spell removed from the offer goes to the bottom of the Spell deck; add one crystal matching its colour to the Dummy inventory. In the companion, the player records that crystal colour.
- Dummy crystal counts have no three-crystal cap.
- Reset only the state specified by the scenario and normal round procedure. Do not silently reset the deck, crystals or skill stack.

### Scenario-owned behaviour

Tactic selection, tactic removal, extra setup and special end conditions are controlled by the selected scenario. Do not hard-code Solo Conquest tactic handling as universal.

## 3. Volkare

### Shared state

- scenario ID and current scenario phase;
- Combat Level and Race Level;
- Volkare level and remaining army-token count;
- Deed deck remaining count;
- current revealed card type and colour;
- Volkare's mana die result;
- marked Unit-offer slots and their current Units/crystals;
- player-confirmed physical map position and relevant city/portal state;
- tactic selection and removal status;
- pending combat, retreat, slow-down and end-condition decisions.

Volkare counts as a player for Source dice and Unit offer. Standard Dummy Player counts do not apply.

### Shared turn skeleton

1. Reveal the next Volkare Deed card.
2. If it is a Wound, resolve the scenario's rest/recruitment effect and roll Volkare's mana die. If a matching marked offer slot contains a Unit, remove it as specified by the scenario.
3. If it is not a Wound, reroll a matching Source die; in Day, use a gold die if no matching die is available.
4. Resolve card colour and card type through the active scenario phase table.
5. Ask the player to perform and confirm any physical movement, reveal, attack, combat or retreat.
6. Apply the scenario's phase transition and end-condition checks.

Do not infer a physical route or map state. The companion can explain the direction/priority rule, but the user confirms the resulting space and any revealed tile.

### Return — Epic / Blitz phase machine

Phases:
- `explore_for_city`: movement may reveal map tiles; phase ends as soon as the city is revealed, whether revealed by Volkare or by the player.
- `race_for_city`: Volkare moves only closer to the revealed city and no longer reveals tiles. Phase 2 card-colour rules replace Phase 1 target-seeking rules.
- `battle_for_city`: begins when Volkare is next to the city and a movement card causes him to approach it. The city state and player decision to defend determine the outcome.

Return — Blitz inherits the Return — Epic engine with scenario-specific round limit, map counts, Blitz bonuses and difficulty table. Keep its setup data separate; do not duplicate the phase logic.

### Return — Quest phase machine

Phases:
- `approach_portal`: Volkare advances toward the portal using Quest's movement rules.
- `portal_reached`: record when he reaches the portal. A further move causes defeat for the player; reaching it alone is not yet the loss condition.
- `slowed`: a qualifying accumulated partial-kill threshold turns Volkare's Round Order token face down. On his next scheduled turn, turn it face up and skip that turn.

Partial kills are only accumulated under the specific timing rule in the official scenario: they can be set aside until another player attacks before Volkare's next turn, then combined to test the threshold. Unused partial kills are discarded when Volkare's turn arrives. Do not carry them indefinitely.

### Wound-card divergence

- Return — Epic/Blitz: a matching Unit in a marked indecisive slot is removed and a gray enemy token is added to Volkare's army.
- Quest: a matching Unit in a marked fearful slot is removed; no enemy token is added.

This is a critical scenario distinction and must be represented as scenario data, not a generic Wound handler.

### Deck exhaustion divergence

- Return — Epic/Blitz: after the deck is exhausted, subsequent turns behave as if a Spell was revealed; resolve two movements/attacks as specified, use blue direction and reroll no die.
- Quest: the deck is not reshuffled; continue revealing one card each Volkare turn across Rounds. Apply Quest's own exhaustion procedure and do not import Return's two-move rule.

### End conditions

Each Volkare scenario has its own victory and defeat predicates. Store these in the scenario data and evaluate only after the relevant player-confirmed event. Never reduce all Volkare scenarios to a single generic “army defeated” or “reaches destination” rule without the scenario context.

## 4. Proxy Player

### State

- Proxy Hero and physical map location;
- Dummy Deed deck count and discard count;
- current objective card, colour, type and Shield count;
- crystal counts by colour;
- Proxy Shielded sites;
- tactic and End of Round status.

### Turn skeleton

1. If Proxy Hero is not on the map, the player places it on the portal.
2. If the deck is empty, announce End of Round.
3. If an objective exists, put a Shield on it and flip three Deed cards (or as many as available).
4. If no objective exists, reveal a new objective card, then flip the next two cards (or as many as available).
5. Resolve the colour-triggered additional flips using Proxy crystals. Additional flips do not chain.
6. Determine the objective and movement allowance.
7. Player resolves the physical path and any forced combat/site action.
8. Resolve the destination action and clear the objective Shield tokens/card when its completion condition is met.

### Decision support boundary

Objective selection depends on which sites are revealed, conquered, recruitable, reachable and closer/farther from the portal. Movement depends on physical adjacency and blocked spaces. The app must ask for or receive player-confirmed facts; it must not pretend to calculate the answer from a map it does not hold.

The lowest-Fame / Round Order tie-break is part of the official procedure for choices during Proxy turns. The companion should surface the choice and record the user's selection rather than choosing silently.

### Compatibility

The official rulebook identifies Proxy Player as working well in Cooperative or Solo Conquest scenarios. Other scenarios may require modifications. The app must default Proxy Player to off and only offer it where compatibility has been explicitly recorded.

## 5. Domain test vectors

These are acceptance cases for future pure domain functions. They are not executable tests and do not replace full source review.

| Engine | Given | Expected result |
|---|---|---|
| Dummy | Deck has 0 cards at turn start | Announce End of Round; flip 0 |
| Dummy | Deck has 2 cards at turn start | Draw 2 without a colour check; announce End of Round on next Dummy turn |
| Dummy | Flip 3; last card colour has 0 crystals | No bonus flips |
| Dummy | Flip 3; last card colour has 2 crystals; 5 cards remain | Flip 2 additional cards; do not chain-check their colours |
| Dummy | Flip 3; last card colour has 3 crystals; only 1 card remains | Flip 1 additional card; next Dummy turn announces End of Round |
| Dummy | New Round removes lowest Advanced Action | Add it to Dummy deck and shuffle |
| Dummy | New Round removes lowest Spell | Return Spell to bottom; add one matching crystal without a cap |
| Volkare Return | Wound removes a Unit from marked indecisive slot | Remove Unit and add one gray enemy to army |
| Volkare Quest | Wound removes a Unit from marked fearful slot | Remove Unit; add no enemy |
| Volkare Return | Deed deck exhausted | Subsequent turns use Return's blue Spell-like two-move procedure, no die reroll |
| Volkare Quest | Partial kills meet slowdown threshold before next Volkare turn | Flip Round Order token down; next turn is skipped |
| Volkare Quest | Volkare is on portal and another movement is triggered | Player loses |
| Proxy | Objective card is Advanced Action | Base movement allowance receives the specified +2 card bonus |
| Proxy | Objective colour matches multiple crystals | Bonus flips equal matching crystal count; additional flips do not chain |
| Proxy | No physical map data supplied | Request player-confirmed objective/path facts; do not generate a route |

## 6. Implementation boundary

Pure domain functions should accept explicit state and a confirmed event, then return a new state plus a list of prompts/effects for the UI. They must not read browser storage, mutate DOM state, access a map service or make random physical-game decisions on the player's behalf.

Dummy Hero selection remains player-controlled. Standard Dummy deck shuffling and card draws are digitally simulated as an explicit, user-approved exception; their state and results are persisted. Physical player-deck draws, dice rolls, map decisions and all Volkare/Proxy physical outcomes remain player-controlled. The app must make the simulated Dummy draw visible so the player can mirror it with the physical components.

## 7. Source and uncertainty policy

- Standard Dummy: Ultimate Edition rulebook, printed pp.14–15.
- Volkare: Lost Legion rulebook, printed pp.6–8 and 14–19.
- Proxy Player: Apocalypse Dragon rulebook, printed pp.16–19.
- Scenario-specific rules override shared opponent behaviour only where the official scenario says so.
- The community Q&A may be used to flag questions but cannot silently alter these state machines.
- If a source does not define a decision, mark it unresolved and ask the player to decide; do not invent an algorithm.
