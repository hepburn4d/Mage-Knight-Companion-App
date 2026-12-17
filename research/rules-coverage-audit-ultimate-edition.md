[object Object]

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
