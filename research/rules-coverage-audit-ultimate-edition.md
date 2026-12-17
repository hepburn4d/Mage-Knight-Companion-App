## 48. Apocalypse Dragon solo scenario audit — Against the Horsemen and Against the Dragon

**Build:** v0.5.166  
**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.30 and 34 (with the Horsemen overview and shared map procedure on pp.28–29, and the Dragon overview/rules on pp.31–32).  
**Scope:** Solo scenario setup, round limit, special rules, scenario end, victory and scoring fields.

### Against the Horsemen — Solo

- Confirmed the four-round limit and four Horsemen at level 2 each.
- Confirmed the predefined map counts and placement, including the central magical glade/portal, six surrounding Countryside tiles and the outer Countryside/Core non-city/City layout; each Horseman starts face down on a Core non-city tile six spaces from the glade.
- Confirmed the Horsemen move two spaces toward the glade at the end of each Round except the last, with the listed terrain/figure exceptions and lowest-numbered Tactic tie-break.
- Confirmed that surviving Horsemen enter the glade and begin the ritual at the end of Round 3; the space ceases to be a portal and safe space, and entering it requires fighting all undefeated Horsemen as an Action. Forced Withdrawal applies while any remain.
- Confirmed the scenario ends when all Horsemen are defeated; the human player receives one last turn and the Dummy does not. Victory requires all four defeated before the ritual is completed.
- Confirmed scoring: 4 per Horseman, +15 for all four, +30 per Round finished early, +1 per unflipped Dummy Deed card, and +5 if End of Round was not announced in the final Round. No titles.
- The optional Horsemen's Horses variant is explicitly identified as optional in the scenario rules; the data keeps it in special rules and separately notes its campaign-path requirement where applicable.

### Against the Dragon — Solo

- Confirmed the four-round limit, Wedge map, 5 Countryside, 1 City and 2 Core non-city tiles including tile *3*; friendly City with one Shield each for the human and Dummy, neither leader; Dragon heads level 4.
- Cross-checked the solo Dragon turn sequence, site-destruction eligibility/targeting and tie-breaks, player targeting, the attacked-player response, head attack level and site-protection rules, and the lair placement details against the source. These are represented in the scenario record; no additional rule text was inferred.
- Confirmed the Dragon takes no further turns after End of Round is announced or after it is attacked in its lair for the first time.
- Confirmed the scenario ends when the Dragon is defeated; the human player receives one last turn and the Dummy does not. Victory requires defeating the Dragon.
- Confirmed scoring: 5 per defeated head except Control, +15 for defeating all heads, +30 per Round finished early, +1 per unflipped Dummy Deed card, and +5 if End of Round was not announced in the final Round. No titles.

### Outcome

No scenario-data correction was required: the existing records already represented the checked setup, special rules, end conditions, victory conditions and scoring. Added regression assertions for the round limits, final-turn rules, victory criteria and key scoring values. This increment strengthens validation rather than changing gameplay data.

**Source limitation:** The rulebook's predefined Horsemen map diagram and individual Horseman card faces carry visual/card-specific information. This audit validates the text and structured map summary; it does not claim a pixel-level or card-face transcription audit.


## 49. Apocalypse Dragon optional variants audit — printed pp.43–45

**Build:** v0.5.167  
**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.43–45.  
**Scope:** Variant rules with direct relevance to the solo companion's searchable expansion reference.

### Added structured official-variant records

- **Greatest Quester (p.43):** each player scores 1 Fame per Quest point; the highest Quest-point total gains +3 Fame, or +1 each when tied.
- **Apocalypse Dragon in Place of a City (p.43):** captured both the guaranteed and chance-based placement options, the black-mana trigger and stopping further rolls once placed, the three-space figure placement, site removal, terrain treatment, scenario city-level head setup and the special fortification rule for the player entering the City space.
- **Randomized Levels of Heads (p.43):** recorded the initial -1 level adjustment, four mana-die rolls, rerolling black/gold, colour-to-head mapping, Control-head rule and the three permitted timing choices.
- **Alternatives When Gaining a Random Mana Crystal (p.45):** captured the three eligible situations, the alternative reward choices, pre-game faction selection and the irreversible decision to allow other players to progress a gained Quest.

### Explicitly scoped or deferred

- **Order of Choosing Tactic Cards (Competitive) (p.44):** excluded from the solo rules catalogue because the rulebook labels it competitive and its procedure depends on multiple human players choosing/pass ordering. It does not replace the solo tactic-selection rule.
- **Mage Knight in a City (pp.43–44):** identified as a substantial hero-specific city-garrison variant. Its detailed Arythea, Goldyx, Norowas, Tovak, Wolfhawk, Krang, Braevalar and Coral effects require a dedicated transcription and cross-check against the relevant Hero/expansion components. This increment does not flatten those card-specific effects into a partial generic rule.
- The Multiple Dummy Players variant on p.45 was already audited and recorded in the earlier increment; it was not duplicated.

### Outcome

Added four distinct official_variant records to data/rules/apocalypse-dragon-reference.json, preserving printed-page provenance and links to the underlying Quest, Faction-token and Dragon-head rules. No base-game or scenario rules were changed. The source presents these as optional variants; the companion must not silently apply them by default.


## 50. Mage Knight in a City variant audit — printed pp.43–44

**Build:** v0.5.168  
**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.43–44.  
**Scope:** Full transcription of the official Mage Knight in a City variant into a searchable expansion-reference record.

### General procedure verified

- Shuffle all Hero cards not being used at the start of the game.
- Reveal one unused Hero card at random when each city's garrison is first revealed; that Hero rules the city and applies its effects.
- If the number of Mage Knight cards is insufficient for the cities, reshuffle and allow a Mage Knight to rule more than one city.
- If all Heroes are already in use in the specified four-player cooperative/no-other-expansions case, use the Dummy Player as ruler of each city.
- For tied highest, second-highest or lowest Fame defenders, the player who revealed the garrison chooses the tied defender that receives the bonus.

### Hero-specific effects transcribed

- **Arythea:** highest-Fame defender; Ice Resistance; attacks +2 and gain Fire, except attacks already Fire/Cold Fire receive +3 instead.
- **Goldyx:** highest-Fame defender; +1 Armor, plus Source-colour bonuses (Green +1 Armor, Blue adds Ice to attacks, Red +1 Attack, White Swift). Bonuses change with the Source.
- **Norowas:** add a defender matching the second-highest-Fame defender, or gray if there is only one; mark the added defender; its attacks +1.
- **Tovak:** highest-Fame defender; +2 Armor, Fire Resistance, attacks +1.
- **Wolfhawk:** highest-Fame defender; +1 Armor and attacks +1, or attacks +2 if it is the only defender.
- **Krang:** each city attack summons a copy of the highest-Fame defender's enemy type at the start of Block; mark it, halve its attacks rounding up, then discard it at the end of Assign Damage.
- **Braevalar:** highest-Fame defender; +2 Armor; attack bonus depends on the terrain adjacent to the city from which it was assaulted, with the Plains/Hills, Forest, Desert, Wasteland/Swamp, and Lake/Mountain distinctions recorded in the data.
- **Coral:** lowest-Fame defender; +3 Armor and attacks +3.

### Attack-type clarifications

The rulebook explicitly says attack-type changes do not remove the city's attack bonus: an attack gaining an elemental type still receives the Blue city's Attack bonus according to the token's printed Attack, and a physical attack gaining an elemental type still receives Brutal or Poison in the Red or Green city. These clarifications are retained as exceptions in the record.

### Outcome and limits

Added one `official_variant` record with page provenance, all eight Hero-specific effects, tie handling, Hero-card reuse/fallback and attack-type clarifications. This is an optional variant, not a default city rule. The audit transcribes the rulebook's named effects; it does not claim to reproduce every Hero card's artwork or other card text beyond the variant instructions.


## 51. Apocalypse Dragon FAQ and Mage Knight in a City correction — printed pp.44, 47

**Build:** v0.5.169  
**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.44 and 47.  
**Scope:** Card-specific Quest FAQ clarifications and a completeness check of the previously transcribed Mage Knight in a City variant.

### Quest-card FAQ record added

Added `apocalypse-dragon-quest-card-faq` with the printed FAQ clarifications:

- **Quest 5 — Prove Yourself:** Magic Familiars cannot be recruited through the Quest; continue revealing from the Regular Units deck until a different Level II Unit is found. Steps 2 and 3 may be completed in one turn when fighting multiple enemies and at least one is worth 4 or more Fame.
- **Quest 7 — Random Objects:** the FAQ provides a diagram for the straight-line spatial example. The record deliberately points users to the printed diagram rather than pretending a text summary fully captures it.
- **Quest 10 — Free Wine:** the Wound added to the hand in step 1a does not count towards Knock Out.
- **Quest 12 — A Very Personal Quest:** Magic Familiars cannot be recruited through the Quest.
- **Quest 13 — The Burned Monastery:** a Monastery bearing a Destroyed Site token may be restored through the Quest.
- **Quest 15 — Under Siege:** Volkare may still attack the player; the mob lets him through.

### Mage Knight in a City correction

The page 44 continuation includes a Wolfhawk-specific token transfer omitted from the first transcription. When the defender bearing Wolfhawk's Shield token is defeated, move that token to the remaining highest-Fame defender at the end of combat, if any. Added this as an explicit procedure step to the existing variant record.

### Outcome and limits

Added a separate official FAQ record for individual Quest clarifications and a regression check for each named Quest. Corrected the Wolfhawk city-variant omission. The Quest 7 spatial example remains intentionally diagram-referenced because its exact geometry is communicated visually on p.47.


## 52. Apocalypse Dragon general FAQ audit — printed pp.46–47

**Build:** v0.5.170  
**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.46–47.  
**Scope:** Remaining general FAQ entries not covered by the prior Quest-specific increment.

### Clarifications added

- **Coral — Tempered Steel:** basic Attack effect timing and the PvP Block/Attack alternatives.
- **Coordinated Attack:** compare original Attack values before bonuses; the Skill's own Attack 1 counts, so a sideways Attack 1 does not receive +1.
- **Combat Healer:** a Unit can be wounded to provide Block, healed by the Skill, and later assigned damage in that combat; it still cannot be assigned damage twice.
- **Commandeer Vessel:** coastline-space definition and the differences/similarities to Wings of Wind, including repeat movement and exploration between movements.
- **Improve Fate / Change Fate:** the discarded card cannot be a Wound.
- **Possessed Enemies and Psychic Attack:** retained the FAQ's Elusive Armor, Puppet Master, damage-ignore and Unit-resistance clarifications.
- **Faction tokens / Scroll of Seeking:** “player” on a Quest means a real player, not a Dummy Player; inhabited sites include villages, monasteries, keeps, Mage Towers, cities, Oases and Refugee Camps.
- **Quest cards:** individual card clarifications from p.47 are retained in the comprehensive FAQ record as well as the narrower Quest-specific record.
- **The Fractured Lands:** Teleporting is not moving and does not trigger Savage Harvesting.

### Validation issue discovered and corrected

The v0.5.169 GitHub Actions run failed in tests/campaigns.test.mjs because the Greatest Quester assertion expected the sole-winner and tie bonuses to appear in the same procedure sentence. The structured source correctly stores them as separate steps. Corrected the test to assert each bonus independently; no game-rule data was changed for this fix.

### Outcome and limits

Added apocalypse-dragon-general-faq with printed-page provenance and explicit card/scenario terminology. Regression checks cover the distinct FAQ topics. Diagram-dependent coastline and Quest 7 examples remain explicitly linked to their printed illustrations rather than being reconstructed from text alone.


## 53. Rules-data validation repair — duplicate Elusive Enemies records

**Build:** v0.5.171  
**Scope:** Resolve a repository-wide duplicate record ID discovered by the v0.5.170 validation run.

The structured-data validator found two records with the same ID, `elusive-enemies`, in the Lost Legion reference file. Both described the same rule but carried complementary detail and different printed-page provenance (p.5 and p.20). Consolidated them into one record, retained both page references, and merged the exceptions. This preserves the fuller final-Attack/Cumbersome and “prevented from attacking” details while restoring unique IDs across the combined rule catalogue.

The v0.5.170 workflow had already passed JavaScript syntax checks, Dummy Player, Volkare, scenario-guide, Proxy Player, campaign and session-store tests. Its structured-data validation failed specifically on this duplicate ID. The duplicate has now been removed; final validation is pending for v0.5.171.
