# Core Solo Systems — Base Rulebook Research

**Primary source:** *Mage Knight Board Game* English rulebook, supplied as `MK_rulebook_EN.pdf`.
**Edition evidence:** PDF metadata identifies `MK_rulebook_ENG_06-web.indd`, created 6 October 2011. It is the original base-game rulebook, so later Lost Legion / Ultimate Edition updates must be reconciled before implementation.
**Relevant printed pages:** Dummy Player pp.12–13; Fame/level and Command token rules pp.3–4, 7, 9; solo scenario references pp.15–17.

## 1. Dummy Player — official base rules (pp.12–13)

The rulebook describes one automated Dummy Player in cooperative or solo missions to set the pace of play.

### Setup
- After players choose Heroes, randomly choose a Hero not in the game as the Dummy Player Hero.
- Only use its Hero card, Round Order token and starting deck of 16 Basic Action cards.
- Give it three crystals matching the three coloured dots at the bottom of its Hero card, one crystal for each dot. The rulebook explicitly notes that this crystal setup applies to the Dummy Player; human characters start with no crystals.
- Shuffle that Hero's Deed deck.

### Tactics
- The scenario description determines how the Dummy Player chooses a Tactic.
- The Dummy Player does not benefit from the Tactic; it only determines its position in Round Order.

### Dummy Player turn
- If its Deed deck is empty, it announces the End of the Round. Other players have one more turn, then the Round ends.
- Otherwise, flip three cards from its Deed deck into its discard pile.
- Check the colour of the last flipped card (topmost card of the discard pile):
  - If the Dummy Player has no crystal of that colour, its turn ends.
  - If it has one or more crystals of that colour, flip additional cards equal to the number of crystals of that colour. The colours of these additional cards do not trigger further flips.
- If there are not enough cards to complete the required flips, flip as many as possible. On its next turn, the Dummy Player announces the End of the Round.

### Preparing a new Round
- When removing the lowest card from the Advanced Action offer, add it to the Dummy Player's deck instead, then shuffle the deck.
- When removing the lowest card from the Spell offer, return it to the bottom of the Spell deck as usual, and add one crystal matching that Spell's colour to the Dummy Player's Inventory.
- The Dummy Player may have more than three crystals of the same colour.

### Skills in a solo game
- The rulebook instructs the solo player to use the ten Skills belonging to the Dummy Player's Hero: shuffle them and place them face down next to its Hero card.
- Whenever the human Hero gains a Skill token, reveal one Skill from the Dummy Player's Hero and place it in the Common Skill offer. It becomes available the next time the human player may gain a Skill token.
- If the player chooses that revealed Skill from the Common Skill offer, they must take the lowest Advanced Action card as with normal Level Up rules.

## 2. Fame, level and Command tokens — base rules (pp.3–4, 7, 9)

- At setup, place a Shield token on the 0 space of the Fame track and one on the central 0 space of the Reputation track.
- The starting Level token shows the Hero's Armor and Hand limit. The starting Unit area contains one Command token, so the Hero can initially have one Unit.
- Each Unit in the Unit area requires its own Command token. A Unit is available/ready depending on the Command token's position as described in the rules.
- On an odd-numbered level, the Hero gains another Command token, increasing the maximum number of Units they may have.
- When Fame crosses one or more lines on the Fame track, the Hero gains one level for each line crossed. Level Ups are processed at the end of the turn, not immediately when Fame is gained.
- Fame is therefore the tracked progression value used to determine level-ups. The supplied base rulebook does not define a separate generic XP counter.

**App implication:** Track current Fame and derive the current level from the official Fame-track thresholds. Track Command-token capacity as a consequence of level, but do not model the physical Unit cards as owned by the app. The full row-start sequence has since been visually transcribed from a photograph of the physical board and stored in `data/progression/core-progression.json`; it remains pending cross-check against the owner's physical board before implementation.

## 3. Reputation and interaction — base rules (p.6)

- The Reputation track position modifies Influence during interaction.
- The modifier is added to the player's Influence total.
- If the Shield token is on the X space, the player cannot interact.
- When interacting in a conquered city, add 1 Influence for each of the player's Shield tokens on that City card.

**App implication:** Reputation should be represented as a track position / modifier, not just an isolated numeric score. The app may calculate the modifier if the player enters the exact track space, but must preserve the distinction between spaces that share the same printed modifier if later campaign rules require it.

## 4. Distinguishing standard Dummy Player from Proxy Player

The standard Dummy Player is a pacing engine: its turn advances through a Deed deck and may end the Round. It does not move a Hero figure or interact with map sites.

The Apocalypse Dragon rulebook's Proxy Player (pp.16–19) is a separate optional variant that adds a moving Hero, objective cards, map exploration, site actions and interaction. It counts as a player for Source dice and Unit offer size, unlike the standard Dummy Player. Keep the two models separate in both data and UI.

## 5. Important versioning caveat

The base PDF is the original 2011 rulebook. The community Q&A compendium says its clarifications presuppose Lost Legion component/rule updates and that some answers may appear wrong without those updates. The Ultimate Edition / Lost Legion rules may supersede or clarify original base wording. Before implementation:
- Compare the Dummy Player rules with the official Lost Legion and Ultimate Edition materials.
- Apply Apocalypse Dragon scenario-specific solo procedures where they override general setup.
- Keep unresolved differences marked as requiring source verification; do not silently merge editions.
