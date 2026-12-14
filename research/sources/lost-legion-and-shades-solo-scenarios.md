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
