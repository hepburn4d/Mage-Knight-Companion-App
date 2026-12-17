# Lost Legion and Shades of Tezla — Official Solo Scenario Research

**Sources:** Official WizKids rulebooks hosted by MageKnight.net:
- *The Lost Legion Expansion* (2013): https://www.mageknight.net/wp-content/uploads/Mage-Knight-Board-Game-Expansion-The-Lost-Legion-Rules-2013.pdf
- *Shades of Tezla Expansion*: https://www.mageknight.net/wp-content/uploads/Mage-Knight-Board-Game-Expansion-Shades-of-Tezla-Rules.pdf

Only official solo rules are included. Competitive/cooperative variants and fan-made scenarios are excluded. The official PDFs are public and do not need to be re-uploaded to proceed.

## The Lost Legion

### Official scenario status
The official rulebook says its scenarios are designed for cooperative or solo play: Volkare's Return — Epic, Volkare's Return — Blitz, and Volkare's Quest (printed pp.14–19).

### Shared solo opponent distinction
Volkare **replaces** the Dummy Player in these scenarios. He is not the standard Dummy Player. Unlike the standard Dummy Player, Volkare counts toward the number of players for the Source dice and Unit offer, so the solo scenario uses one extra die and one extra Unit (real players +3). Volkare uses his own scenario card, figure, token, deck and army.

### Volkare's Return — Epic (printed pp.14–15)
- Players: 1–4; solo or cooperative; six rounds (three days and three nights).
- Purpose: conquer the city and defend it against Volkare's army; scenario time is measured by enemy progress rather than a Dummy Player.
- Two independent difficulty settings: Combat Level (Daring / Heroic / Legendary) and Race Level (Fair / Tight / Thrilling). The rules explicitly allow interpolation/extrapolation of difficulty values.
- Solo map: Open limited to four columns, Volkare's camp is the leftmost starting tile; 7 Countryside tiles; 1–4 Core non-city tiles depending on player count; 1 Core city at bottom of tile stack. Solo city and Volkare levels are chosen from the Combat Level table.
- Remove four competitive Spells; use cooperative interactive Skills. In solo, randomly choose another Hero and add one of that Hero's Skills to the Common Skill offer after each player level-up.
- Volkare replaces the Dummy Player and counts as a player for Source dice and Unit offer. Use Volkare's Return scenario card, Volkare token and a mana die; prepare Volkare's army/deck as specified by difficulty.
- Volkare's deck includes 16 Basic Action cards of a Hero not in play, the four interactive Spells removed from the Spell deck, and the difficulty-specified number of Wounds. Shuffle thoroughly.
- Mark the difficulty-specified number of Unit offer slots as indecisive with differently coloured crystals. At each Round's Unit offer setup, Units in the marked slots may join Volkare. Volkare's camp tile does not count as a Core tile for Elite Unit offer timing.
- Solo tactics: player chooses first; Volkare takes a random remaining Tactic. At the end of each Day or Night, remove the player's used Tactic; do not remove Volkare's.
- Volkare's deck drives his turns. Wound cards cause him to make camp/rest; roll his mana die and, if the matching marked Unit slot is occupied, remove that Unit and add a gray enemy token to his army. A non-Wound card causes a matching Source die to be rerolled (or a gold die during day if no matching die is available). Action/Spell colours then drive movement/attacks according to the scenario card and rules.
- Volkare's figure moves over the map; his space is unsafe and entering it triggers an attack.
- Full end conditions, phases, combat and scoring must be transcribed from the official pages before app automation. Do not reduce the engine to a generic round timer.

**Solo difficulty table (from official rulebook):**

| Combat level | City level | Volkare level |
|---|---:|---:|
| Daring | 4 | 5 |
| Heroic | 6 | 8 |
| Legendary | 10 | 12 |

| Race level | Wounds in Volkare deck | Indecisive Units |
|---|---:|---:|
| Fair | 18 | 1 |
| Tight | 15 | 2 |
| Thrilling | 12 | 3 |

### Volkare's Return — Blitz (printed p.16)
- Same rules as Epic except:
  - Time limit is two days and two nights.
  - Same map shape with fewer tiles.
  - Uses a different difficulty table.
  - Blitz rules apply: one extra Source die and Unit, start with 2 Reputation and 1 Fame, gain 1 Fame each time you gain a level.
- Solo map: 5 Countryside tiles plus Volkare's camp; 1 Core non-city; 1 Core city, at the bottom of the tile stack.
- Solo difficulty:

| Combat level | City level | Volkare level |
|---|---:|---:|
| Daring | 3 | 4 |
| Heroic | 4 | 6 |
| Legendary | 5 | 8 |

| Race level | Wounds in Volkare deck | Indecisive Units |
|---|---:|---:|
| Fair | 16 | 1 |
| Tight | 13 | 2 |
| Thrilling | 10 | 3 |

### Volkare's Quest (printed pp.17–19)
- Players: 1–4; solo or cooperative; six rounds (three days and three nights).
- Purpose: avoid Volkare initially, then pursue and stop him before he enters the portal.
- Two independent difficulty settings: Combat Level and Race Level; official rules permit interpolation/extrapolation.
- Solo Combat Level table:

| Combat level | City level | Volkare level |
|---|---:|---:|
| Daring | 3 | 8 |
| Heroic | 4 | 10 |
| Legendary | 4 | 14 |

| Race level | Wounds in Volkare deck | Indecisive Units |
|---|---:|---:|
| Fair | 20 | 1 |
| Tight | 16 | 2 |
| Thrilling | 12 | 3 |

- Solo map is predefined: 8 Countryside tiles; 4 Core non-city tiles; 2 Core city tiles plus Volkare's camp. Portal tile, camp and three adjacent tiles begin face up; other tiles face down.
- Remove competitive Spells; use cooperative interactive Skills. In solo, randomly choose another Hero and add one of that Hero's Skills to the Common Skill offer after each level-up.
- Volkare replaces the Dummy Player, counts for Source dice and Unit offer, and uses his own token, scenario card, figure, army and deck.
- Prepare deck with 16 Basic Action cards of an unused Hero, four interactive Spells, and Wounds according to Race Level. Mark fearful Unit offer slots with differently coloured crystals.
- Solo tactics: player chooses first; Volkare takes a random remaining Tactic. At the end of each Day or Night, remove the player's used Tactic, not Volkare's.
- Volkare's movement is driven by the top card of his deck. Wounds cause a rest and may remove a marked Unit from the offer; unlike Return, this does not add an enemy token to his army. Non-Wound cards cause a matching Source die to be rerolled. Green/white/blue Action cards move him one space according to his scenario card; green/white/blue Spells act like two such Action cards. Red Action cards make him attack an adjacent Mage Knight; red Spells can reach two spaces.
- Volkare never announces End of Round; when the player announces it, Volkare does not take another turn. His deck is never reshuffled.
- If Volkare reaches within three spaces of the portal, the Council closes it; a player on the portal is eliminated. Volkare reaching the portal under the specified card movement conditions wins the scenario.
- Attacked player may retreat (taking Wounds based on current Day/Night) or fight Volkare's entire army. Exact combat and remaining end/scoring rules are retained in the official source and require full scenario-level extraction before implementation.

## Shades of Tezla

### Life and Death — Solo (printed pp.6–7)
- Six rounds (three days and three nights).
- Setup: Wedge; 6 Countryside tiles (exactly 3 with Magical Glades); 3 Core city tiles (Green City, Red City and one other); 2 Core non-city tiles; Dark Crusader and Elementalist leader tiles, each starting at level 6.
- One standard Dummy Player.
- Remove four competitive Spells. If Lost Legion is owned, use cooperative interactive Skill tokens; otherwise remove interactive Skills from both player and Dummy Hero Skill decks.
- Third city is friendly; player and Dummy each place one Shield token; neither is leader.
- Solo tactics: player chooses first; Dummy chooses a random remaining card. At end of each Day or Night, remove both used Tactics. Each Tactic is picked exactly once.
- End: both faction leaders defeated; player gets one last turn, Dummy does not.
- Victory: defeat both avatars.
- Score: Fame base plus standard Achievements, no titles; +10 per avatar defeated; +15 for defeating both; +30 per Round finished before limit; +1 per unflipped card remaining in Dummy deck; +5 if End of Round was not announced in final Round.

### The Realm of the Dead — Solo (printed pp.9–10)
- Four rounds (two days and two nights).
- Setup: Wedge; 5 Countryside tiles (exactly 2 with Magical Glades); 2 Core city tiles (Blue City and Green City); 1 Core non-city tile; Dark Crusader leader tile representing the Necromancer, starting level 4.
- One standard Dummy Player.
- Remove competitive Spells. If Lost Legion is owned, use cooperative interactive Skills; otherwise remove interactive Skills from each player's Skill deck.
- Green City is friendly; player and Dummy each place one Shield token; neither is leader.
- Solo tactics: player chooses first; Dummy chooses random remaining; at end of each Day or Night remove both used Tactics.
- End: both Graveyards sealed and Necromancer defeated; player gets one last turn, Dummy does not.
- Victory: seal both Graveyards and defeat Necromancer.
- Score: Fame base plus standard Achievements, no titles; +5 per Graveyard sealed; +10 for defeating Necromancer; +10 extra if both Graveyards sealed and Necromancer defeated; +30 per Round finished before limit; +1 per unflipped Dummy Deed card; +5 if End of Round was not announced in final Round.

### The Hidden Valley — Solo (printed pp.10–11)
- Four rounds (two days and two nights).
- Setup: Wedge; 5 Countryside tiles; 2 Core city tiles (White City and Green City); 1 Core non-city tile; Elementalist leader tile representing the high priestess, starting level 4.
- One standard Dummy Player.
- Remove competitive Spells. If Lost Legion is owned, use cooperative interactive Skills; otherwise remove interactive Skills from each player's Skill deck.
- Green City is friendly; player and Dummy each place one Shield token; neither is leader.
- Solo tactics: player chooses first; Dummy chooses random remaining; at end of each Day or Night remove both used Tactics.
- End: high priestess defeated; player gets one last turn, Dummy does not.
- Victory: defeat the high priestess.
- Score: Fame base plus standard Achievements, no titles; +20 for defeating high priestess; +30 per Round finished before limit; +1 per unflipped Dummy Deed card; +5 if End of Round was not announced in final Round.
- The shared scenario overview also defines Elementalist enemy sorting, Ambush on rampaging Elementalist enemies except those on setup tiles, triple Move cost for exploring (Influence may be used as Move for exploring), and placing the Hidden Valley tile over the White City. These are scenario rules and should be included in the full scenario guide.

### The Lost Relic — Solo (printed pp.12–13)
- Two rounds (one day and one night).
- Setup: Open limited to 3 columns; 6 Countryside tiles; 2 Core city tiles; 1 Core non-city tile.
- One standard Dummy Player.
- Remove competitive Spells. If Lost Legion is owned, use cooperative interactive Skills; otherwise remove interactive Skills from each player's Skill deck.
- Solo tactics: player chooses first; Dummy chooses random remaining; at end of each Day or Night remove both used Tactics.
- End: all relic pieces collected; player gets one last turn, Dummy does not. If Round ends during this, game ends immediately.
- Victory: find all relic pieces.
- Score: Fame base plus standard Achievements, no titles; +5 per relic piece found; +10 extra if all pieces found; +1 per unflipped Dummy Deed card; +5 if End of Round was not announced in final Round.
- The scenario's shared overview adds special starting-level-3 setup, Fame/level bonuses and relic placement rules; these must be included in the full scenario guide.

## Data implications
- Standard Dummy Player is used by the Shades solo scenarios; Volkare replaces it in the Lost Legion solo scenarios.
- Volkare requires a separate scenario engine, with deck-driven behaviour, difficulty tables, army size, Unit offer interactions, portal/city/map progress and attack outcomes. Do not treat him as a Dummy Player skin.
- Shades scenarios share a repeated solo setup/tactic pattern, but each has unique site/faction/leader conditions and scoring. Store common solo setup as reusable references and scenario-specific exceptions separately.
- The Lost Relic's special higher-level starting procedure and The Hidden Valley's explore/Influence interaction rule are not global rules.
- Campaign Book references Life and Death, The Realm of the Dead, and The Hidden Valley solo variants by their official names. Its own campaign score-to-star table takes precedence for campaign star awards; scenario scoring still applies where the Campaign Book instructs it.


## Checkpoint 109 — Shades of Tezla dedicated solo scenarios

**Primary source:** supplied official *Shades of Tezla Expansion* rulebook, printed pp.6–7, 9–11 and 12–13. The four dedicated solo scenarios were checked end-to-end: setup, map, tile counts, leaders, Dummy Player, friendly city, cards/Skills, Tactics, faction enemies, scenario effects, starting modifiers, end timing, victory and scoring. The shared solo rules on the relevant scenario pages were cross-checked against the scenario records.

### Shared solo procedure

- All four scenarios use one standard Dummy Player.
- Remove competitive Spells 17–20.
- If Lost Legion is owned, use cooperative interactive Skill tokens instead of competitive ones; otherwise remove the interactive Skills as specified (including the Dummy Player where the scenario says so).
- The human player chooses Tactics first; the Dummy Player takes one random remaining Tactic. At the end of each Day or Night, remove both used Tactics so each is selected exactly once.
- At the scenario objective, the human takes one last turn and the Dummy Player does not. If the Round ends during that final-turn sequence, the game ends immediately.
- The friendly Green City in Life and Death, Realm of the Dead and Hidden Valley receives one Shield from the human and one from the Dummy Player; nobody is leader.

### Life and Death — Solo (printed pp.6–7)

- Six Rounds; Wedge; six Countryside tiles, exactly three with Magical Glades; three Core city tiles (Green, Red and one other); two Core non-city tiles; Dark Crusader and Elementalist leaders each start at level 6.
- Sort green, brown and red enemy tokens by faction. Rampaging enemies use Dark Crusader tokens in northern areas, Elementalist in southern areas and a random faction in intermediate areas. Magical Glades receive the corresponding face-up faction enemies; a northern Glade is covered by a Graveyard.
- Green City cannot be placed north and Red City cannot be placed south; an illegal draw is replaced by the next Core tile and the city is shuffled back into the remaining Core tiles. Green City is covered by Hidden Valley; Red City by Necropolis. Their faction leader and followers are placed face up at the leader's starting level.
- Both locations must be entered to attack their leaders and followers; they are not safe spaces. Night rules apply in Graveyard and Necropolis, but other location effects are unavailable until liberation.
- Liberating a Magical Glade or Graveyard is an Action and requires fighting both enemies. Defeating the last enemy grants an Artifact (Glade) or Spell (Graveyard), a Shield and +1 Reputation.
- Defeat both faction leaders. Score Fame plus standard Achievements without titles; +10 per avatar defeated, +15 for defeating both, +30 per Round finished early, +1 per unflipped Dummy Deed card, and +5 if End of Round was not announced in the final Round.

### The Realm of the Dead — Solo (printed pp.9–10)

- Four Rounds; Wedge; five Countryside tiles, exactly two with Magical Glades; Blue and Green City; one Core non-city tile; Dark Crusader Necromancer at level 4.
- Sort Dark Crusader enemies by type. Rampaging enemies use that faction pile; when an enemy is placed due to exploration, mark it with the exploring player's Shield. From the following turn it gains Pursuit against that player only while remaining rampaging against everyone.
- Each Countryside Magical Glade becomes a Graveyard. Place face-down Dark Crusader enemies in order: first Graveyard two green; second one green and one brown; third one red; fourth one green and one red. Graveyards follow Night rules; their other effects wait until liberation.
- Liberating a Graveyard is an Action to fight all enemies; survivors remain. Rewards by placement order are Advanced Action, Spell, Unit (using Ruins-token Unit reward rules), then Artifact. A player on a liberated Graveyard may seal it by paying one mana (not an Action), gain +1 Reputation and place a Shield. Only one player may seal each; sealing is unavailable if another Hero is there.
- Blue City is covered by Necropolis with the Necromancer and relevant face-up enemies; entering Necropolis is required to attack and it is not safe.
- Start with 1 Fame and gain +1 Fame whenever crossing a Fame-track line; +2 Reputation (a +1 interaction modifier); add one Source die and one Unit to the offer.
- Seal both Graveyards and defeat the Necromancer. Score Fame plus standard Achievements without titles; +5 per Graveyard sealed, +10 for the Necromancer, +10 for both objectives, +30 per Round finished early, +1 per unflipped Dummy Deed card, and +5 if End of Round was not announced in the final Round.

### The Hidden Valley — Solo (printed pp.10–11)

- Four Rounds; Wedge; five Countryside tiles; White and Green City; one Core non-city tile; Elementalist high priestess at level 4.
- Sort Elementalist enemies by type. Rampaging enemies use the Elementalist pile; those not placed during setup gain Ambush.
- Exploring costs triple normal Move. Apply abilities that modify exploration cost before tripling; Influence may be used as Move for exploring. When a rampaging Elementalist enemy is defeated, its victor may add a map tile as if exploring; the tile need not be adjacent to the Hero.
- White City is covered by Hidden Valley with the high priestess and followers face up at the starting leader level. Entering Hidden Valley is required to attack; it is not safe. The White City keep is defended by two green Elementalist enemies instead of the normal grey enemy; if attacked after another player has conquered it, use a random grey enemy as usual. Hidden Valley effects are unavailable until liberated.
- Start with 1 Fame and gain +1 Fame whenever crossing a Fame-track line; +2 Reputation (a +1 interaction modifier); add one Source die and one Unit to the offer.
- Defeat the high priestess. Score Fame plus standard Achievements without titles; +20 for the high priestess, +30 per Round finished early, +1 per unflipped Dummy Deed card, and +5 if End of Round was not announced in the final Round.

### The Lost Relic — Solo (printed pp.12–13)

- Two Rounds; Open limited to three columns; six Countryside tiles; two Core city tiles and one Core non-city tile; standard Dummy Player. Start at level 3 with 9 Fame.
- Use the official Starting at a Higher Level procedure before map setup and offer dealing. Start with appropriate Command tokens; for each odd-numbered level after the first draw two Skills and choose one; draw Advanced Actions, Regular Units, Spells and Artifacts according to the printed table; take one free Advanced Action per odd level after first; spend 6 Influence per starting level on purchases; if any Influence remains, gain 1 Fame; return unselected cards and prepare the Deed deck; take two crystals matching the Hero card.
- Gain 1 Fame for each newly revealed map tile and an additional 1 if it is a ruined city. Replace rampaging Draconum on Core tiles with rampaging green enemies. Cities are destroyed: no city figures or City cards; each destroyed-city space costs 2 Move, holds one character and contains one relic piece.
- On revealing a destroyed city, put a Draconum face down there. Reveal it when a player is adjacent (Day or Night); it is not rampaging. Entering starts combat; on success take the relic and mark the space with a Shield.
- Add one Source die and one Unit to the offer. Remove all Elite Units that can only be recruited in cities.
- Collect all relic pieces. The human takes one last turn, not the Dummy Player; if the Round ends during that sequence, the game ends immediately.
- Score Fame plus standard Achievements without titles; +5 per relic piece, +10 for all pieces, +1 per unflipped Dummy Deed card, and +5 if End of Round was not announced in the final Round.

### Audit conclusions and scope notes

The structured records already contained the principal scenario setup, objective and scoring data. The audit metadata previously marked only end condition, victory and scoring as verified; it now records full targeted coverage across setup, map, leader, Dummy/friendly city, cards/Skills, Tactics, faction enemies, special rules, starting modifiers, end timing and scoring. The Realm of the Dead's Graveyard enemy sequence has also been clarified so the first and second Graveyard placements cannot be misread.

The official shared solo rules are kept separate from scenario-specific rules. The Lost Relic's higher-level character preparation is part of its required setup and remains transcribed; it is not a general requirement for the other three scenarios. No gameplay automation was added.

Regression coverage now checks all four scenario audit statuses and dimensions, common solo procedure, each scenario's round/map/leader/starting modifiers and scoring, and the Lost Relic higher-level preparation data.
