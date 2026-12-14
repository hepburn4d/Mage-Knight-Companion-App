# Solo Systems Research — Official Content

**Scope:** Official solo rules only. This document records source-backed findings and separates core systems from optional variants and unresolved research.

## 1. Solo opponent models must remain distinct

### Standard Dummy Player
The Apocalypse Dragon scenario book repeatedly specifies a **standard Dummy Player** for its solo scenarios and points to the base-game rulebook for its rules. The Dummy Player is an automated pacing mechanism; it does not act as a second fully managed Mage Knight hero.

Confirmed from official Apocalypse Dragon scenario text:
- Solo scenarios use one standard Dummy Player.
- In the solo tactic procedure, the human player chooses first; the Dummy Player takes one random remaining tactic.
- At the end of each Day or Night, both used tactic cards are removed from the game in the Apocalypse Dragon solo scenario variants that specify this.
- Scenario-specific instructions override the general solo procedure where stated.
- Solo setup in the Apocalypse Dragon scenarios removes the four competitive Spells and the competitive interactive Skill, and uses cooperative interactive Skills if available.

**Implementation boundary:** The app may manage the Dummy Player's automated deck, tactic and round pacing state, but the physical game remains responsible for physical cards, tokens and map state unless a future scope decision explicitly changes that.

### Proxy Player (optional Apocalypse Dragon variant)
Official Apocalypse Dragon rulebook pp.16–19 describes a more active Dummy Player variant. It is not the same engine as the standard Dummy Player.

Confirmed rules:
- Set up as a normal Dummy Player, but also use the proxy Hero figure and Proxy Player reference card.
- The Proxy Player counts as a player for the number of Mana dice in the Source and Units in the Unit offer.
- At the start of its turn, if its Hero is not on the map, place it on the portal.
- If its Deed deck is empty, it announces the End of the Round; other players get one more turn and the Round ends.
- Otherwise, if it has an objective card, put a Shield token on it; flip three Deed cards into its discard pile (or as many as available).
- If it has no objective card, flip one card as its new objective and then two more into the discard pile (or as many as available).
- Check the colour of the last flipped card. If the Proxy Player has crystals of that colour, flip additional cards equal to the number of matching crystals. The colour of these additional cards does not trigger another draw.
- Objective colours determine destination:
  - Green: closest unconquered adventure site.
  - Red: closest unconquered fortified site or non-destroyed monastery.
  - White: closest site where it can recruit a Unit or learn an Advanced Action/Spell, subject to availability and matching crystal requirements.
  - Blue: closest eligible site of the above types that is farther from the portal than the Proxy Hero.
- If no valid site/path exists, it moves toward a space it can explore; if exploration is no longer possible, it seeks an eligible site regardless of distance from portal.
- Movement allowance is based on objective-card type, Shield tokens on the objective card, and a matching mana die / gold die during day. The selected die is rerolled and returned to the Source.
- Movement avoids other Heroes, lakes and mountains; terrain movement cost is irrelevant. Special handling applies when movement would provoke rampaging enemies or cross unconquered fortified sites.
- It may explore, fight rampaging enemies, conquer adventure/fortified sites, burn monasteries, or interact. These actions remove Shield tokens from the objective card and discard it.
- When interacting, it takes the lowest-Influence-cost eligible Unit, Advanced Action or Spell, with tie/priority rules in the rulebook.
- At the start of a new Round, discard any remaining objective card (removing its Shield tokens) and then prepare as for a normal Dummy Player.
- Rulebook says Proxy Player works well in a Cooperative or Solo Conquest scenario from the base game; use in other scenarios may require modifications. Its use in other scenarios is not an official scenario-specific solo mode unless separately specified.

**Product decision:** Keep Proxy Player as a selectable optional opponent engine/variant, clearly labelled as such. Do not silently replace the standard Dummy Player in any solo scenario.

## 2. Campaign between-scenario state

Official Apocalypse Dragon rulebook p.21 and Campaign Book p.2 establish:
- For later scenarios in a campaign, select cards from those still available from the previous scenario instead of drawing a new selection using the normal Starting at a Higher Level procedure.
- Skills are handled as in normal Starting at a Higher Level rules.
- Campaign instructions determine starting level and allowed Faction tokens; crystals may always be bought.
- Wounds are removed from the deck between scenarios.
- Basic Action cards thrown away or stolen during the scenario return to the deck.
- Other thrown-away cards (including disbanded Units, Artifacts used for their strong effect, and thrown-away Deed cards) return to their respective decks.
- Banner Artifacts must start in the deck, not attached to a Unit.
- The Reputation Shield is placed at the same space where the previous scenario ended, then moved three spaces toward the middle, stopping at 0. Apply the next scenario's starting Reputation bonus after this adjustment.

**App implication:** Campaign state must distinguish the player's physical card/Unit inventory at scenario end from the adjusted state entering the next scenario. The app should record choices and prompt for physical confirmation; it should not attempt to digitally own the deck.

## 3. Scenario-specific solo procedures already confirmed in the official Apocalypse Dragon rulebook

| Scenario | Official source | Solo-specific setup / procedure confirmed |
|---|---|---|
| First Reconnaissance, Solo | p.23 | Four rounds; standard Dummy Player; solo tactic choice and standard scenario-specific scoring. |
| Solo Blitz | p.24 | Four rounds; one standard Dummy Player; Blitz rules add one die and one Unit; solo player chooses tactic first, Dummy takes random remaining; remove both used tactics after each Day/Night. |
| For the Council, Solo | p.25 | Standard Dummy Player; friendly city with player and Dummy Shields but no leader; solo player chooses tactic first; remove both used tactics at end of first Day. |
| Against the Apocalypse, Solo | p.28 | Standard Dummy Player; player chooses tactic first; remove both used tactics at end of each Day/Night. |
| Against the Horsemen, Solo | p.30 | Four Horsemen each level 2; standard Dummy Player; player chooses tactic first; remove both used tactics at end of each Day/Night. |
| Against the Dragon, Solo | p.34 | Standard Dummy Player; solo-specific head/Dragon setup; verify all details before modelling. |
| Apocalypse is Here, Solo | p.38 | Seven countryside tiles, two core cities, two core non-city tiles; first city friendly with player and Dummy Shield; second city destroyed; Horsemen level 4; Dragon heads level 5; standard Dummy Player; player chooses tactic first; remove both used tactics after each Day/Night. |
| The Fractured Lands, Solo | p.41 | Standard Dummy Player; seven countryside, one city level 2, two core non-city; solo rules include tactic selection and removal; full scoring/setup requires detailed pass. |
| Solo Conquest Challenge | pp.41–42 | Uses Solo Conquest rules except hero-specific tile, Skill and objective/scoring rules; hero-specific setup must be data-driven. |

The table is an index of findings, not a complete rules transcription. Scenario-specific setup, victory, end and scoring text still needs systematic extraction.

## 4. Official scenario catalogue — provisional

The workbook suggests the following official scenario candidates, but it is only a discovery aid. Primary source verification remains outstanding for base game, Lost Legion and Shades of Tezla:

- Base game: First Reconnaissance; Solo Conquest.
- Lost Legion: Volkare's Return (Epic and Blitz); Volkare's Quest.
- Shades of Tezla: Life and Death, Solo; The Realm of the Dead, Solo; The Hidden Valley, Solo; The Lost Relic, Solo.
- Apocalypse Dragon: First Reconnaissance, Solo; Solo Blitz; For the Council, Solo; Against the Apocalypse, Solo; Against the Horsemen, Solo; Against the Dragon, Solo; Apocalypse is Here, Solo; The Fractured Lands, Solo; Solo Conquest Challenge.

Do not add Solo Blitz Conquest, Solo Mines Liberation, Solo Druid Nights, Solo Dungeon Lords or Solo To Return to the official catalogue until the primary source proves their status. The workbook labels some of these as base-game/expansion scenarios, but that label alone is insufficient evidence.

## 5. Rules not yet modelled

- Base-game Dummy Player exact setup, card-flip algorithm, tactic handling and new-round procedure: retrieve from the official base rulebook.
- Volkare's scenario-specific solo rules: retrieve official Lost Legion scenario book; community Q&A is secondary only.
- Shades of Tezla solo scenario setup/scoring: retrieve official Shades of Tezla scenario book.
- Full Fame/level-up/Command token progression and interaction/modified Reputation: retrieve and reconcile official base/Ultimate Edition rules.
- Exact Solo Conquest Challenge hero-specific setup and objectives: fully transcribe pp.41–42.
- Full setup, end conditions and scoring for every official Apocalypse Dragon solo scenario: systematic transcription required.
