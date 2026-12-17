# Rules Reference Coverage Audit — Ultimate Edition

**Audit status:** First-pass audit completed; reference is not complete.  
**Application build at audit start:** v0.5.118  
**Primary source:** *Mage Knight Board Game: Ultimate Edition Rulebook*, September 2018, supplied project PDF.  
**Scope:** Solo-play companion. Competitive Player-versus-Player and cooperative city-assault procedures are not required as playable guides, but shared rules that affect solo play remain in scope.

## 1. What counts as complete

The Ultimate Edition rulebook explicitly divides rules authority across three physical sources:

1. The Rulebook supplies general rules and phase procedures.
2. Site Description cards supply the specific rules for individual map sites.
3. The Scenario Book supplies scenario setup, special rules, end conditions and scoring.

Therefore, this audit must not treat the Rulebook's table of contents as the whole game. A complete solo reference must also account for solo-relevant site rules and official solo scenario rules. Where a site or scenario card/book owns the rule, the searchable reference should point to that source rather than duplicate or flatten its exceptions.

## 2. Current data baseline

At the start of this audit the repository had 58 topics and 50 rule records. The current repository now has 63 catalogue topics and 55 rule records across four files:

| Data file | Records | Coverage |
|---|---:|---|
| `core-reference.json` | 21 | Core and shared rules; partial |
| `lost-legion-reference.json` | 16 | Expansion rules; partial |
| `shades-reference.json` | 6 | Expansion rules; partial |
| `apocalypse-dragon-reference.json` | 12 | Expansion rules; partial |
| **Total** | **55** | **Not complete** |

The base-game file currently covers Game Flow, full-game setup, round sequence, Deed cards, Units, Skills, mana, Player Turn, Movement, Interaction, Combat, End of Turn, Wounds and Healing, Fame/Level Up, Reputation/Influence and Starting at a Higher Level. The Deed Cards record has since been expanded against the complete printed Rulebook section on p.4 (the printed page header labels the section Basic Game Concepts, p.5 in the running contents/page references used by the catalogue). It now distinguishes Action, Spell, Artifact and Wound handling, sideways play, cumulative effects, end-of-turn card disposition and additional costs.

These are useful summaries, but the number of records is not proof of completeness. Several records combine multiple distinct rules, and the current Deed Cards record is notably broader than the detail it actually captures.

## 3. Rulebook audit matrix

Status definitions:
- **Covered — verify depth:** a record exists, but it still needs detailed rule-by-rule validation.
- **Partial — expand:** a record exists but omits identifiable sub-rules or cross-references.
- **Missing — add:** no suitable standalone searchable record was found.
- **Out of solo scope:** multiplayer-only procedure; do not add as a solo flow, but retain any shared mechanics needed elsewhere.

| Rulebook section | Printed pages | Existing coverage | Status / action |
|---|---:|---|---|
| Game Flow | 1 | Game Flow | Covered — verify solo-specific framing and scenario precedence. |
| Game Setup for the Full Game | 3 | Game Setup for the Full Game | Partial — validate every shared pile, offer, Source, map, Hero area and solo setup exception. |
| One Round of the Game (Day or Night) | 4 | One Round of the Game | Partial — check offer refresh order, Unit offer alternation, Tactics, Round Order, last turns and scenario-end timing. |
| Basic Game Concepts — Deed Cards | 4–5 | Deed Cards | Partial — expand card-type play rules, sideways play restrictions, discard versus throw away, costs and timing. |
| Basic Game Concepts — Using Units | 4–5 | Using Units | Partial — verify disbanding, readiness, activation, banners, wounds, Unit effects and recruitment interactions. |
| Basic Game Concepts — Using Skills | 4–5 | Using Skills | Covered — verify all timing symbols, persistent Skills and solo handling of interactive Skills. |
| Basic Game Concepts — Using Mana | 4–5 | Using Mana | Covered — verify all Source, pure-mana, crystal and Day/Night restrictions. |
| Basic Game Concepts — Effects | 5 | No distinct record | Missing — add general effect timing, duration and interaction principles. |
| Basic Game Concepts — Composite Effects | 5 | No distinct record | Missing — add rules for resolving multiple effects as one effect and preserving limitations/colour. |
| Basic Game Concepts — Gain Effects | 5 | No distinct record | Missing — add gaining mana, crystals and cards, including offer replenishment timing. |
| Basic Game Concepts — Discarding and Throwing Away | 5 | Partial wording inside Deed Cards / Wounds | Partial — add a dedicated record distinguishing discard, throw away, Wounds and card removal. |
| Basic Game Concepts — Reverting | 5 | No distinct record | Missing — add take-back limits, especially the point at which revealed information or another player's reaction makes decisions irreversible. |
| A Player's Turn | 6 | A Player's Turn | Partial — verify pre-turn effects, face-down Round Order token, forfeit rules, Rest variants, mandatory/voluntary actions and effect windows. |
| Movement | 7 | Movement | Partial — check terrain costs, map exploration and placement, accessibility, rampaging enemies, safe spaces, special movement and site entry. |
| Interacting with Locals | 8 | Interacting with Locals; Reputation and Influence | Partial — interaction options are partly on Site Description/City cards; verify all modifiers, purchase timing and restrictions. |
| Combat with Enemies | 8–10 | Combat with Enemies | Partial — validate all four phases, attack/block efficiency, resistance, damage assignment, Knock Out, retreat, fortified sites and combat outcomes. |
| End of the Turn | 11 | End of the Turn | Partial — verify exact order for dice, Forced Withdrawal, space benefits, combat rewards, level-up, discard and draw. |
| Wounds and Healing | 11 | Wounds and Healing | Covered — verify all distinctions between Hero Wounds, Unit Wounds, Rest, healing and special site effects. |
| Player versus Player Combat | 12–13 | No solo reference | Out of solo scope — do not add a multiplayer guide. Shared effects already used in solo remain in their owning records. |
| Cooperative City Assault | 13 | No solo reference | Out of solo scope — do not add a cooperative procedure. |

## 4. Specific base-game gaps identified

The five previously identified omissions within Basic Game Concepts have now been added as independently searchable records: Effects, Composite Effects, Gain Effects, Discarding and Throwing Away, and Reverting. Each is sourced to Ultimate Edition Rulebook p.5 and cross-linked to related rules. The Deed Cards record remains broader than the full card-type detail it needs; the new records close the standalone topic gaps but do not complete the whole Basic Game Concepts audit.

Other areas require a depth check rather than an entirely new top-level record:

- **Setup:** the record should be checked line by line against the shared game area and player area setup. Solo setup rules and scenario overrides must remain explicit.
- **Round sequence:** ensure the full sequence includes the first-round exception, Source reset, Unit offer composition, offer refresh, Tactic selection, order and the end-of-round/scenario-end interaction.
- **Player turn:** verify the before-turn/other-player-turn effect window, face-down Round Order token, empty-deck decision, mandatory actions, Rest and Slow Recovery, and the restriction on effects after the last turn.
- **Movement:** verify terrain and Day/Night costs, tile placement rules, legal exploration positions, rampaging enemies, fortified sites and movement exceptions.
- **Interaction:** distinguish the general Influence/Reputation procedure from site-specific purchase options supplied by Site Description cards.
- **Combat:** validate each phase and the detailed enemy abilities. The printed summary on page 24 is a useful checklist, not a replacement for the full combat rules.
- **End of Turn:** verify the complete sequence and the ordering of rewards, level-ups, discards and drawing.
- **Wounds and Healing:** preserve the different handling of Hero Wounds, Wounded Units, Rest, healing points and special site effects.

## 5. Rules that live outside the generic Rulebook

### Site Description and City cards

The Rulebook directs players to these cards for the rules of particular map sites. The audit must inventory the solo-relevant sites and verify that each has an accessible reference or a clear pointer to its physical card. General rules should not duplicate every site-specific effect.

### Scenario Book

The Scenario Book has three parts: General Principles, Variants and Scenario List. For this solo companion:
- General principles that affect solo map construction or play need a searchable reference.
- Official solo variants need to be represented accurately and distinguished from general rules.
- Scenario-specific setup, special rules, end conditions and scoring should remain attached to the individual scenario records.

The existing solo scenario catalogue and scenario data cover many scenario procedures, but that is a separate coverage check from the generic Rulebook audit.

## 6. Recommended order of remediation

1. **Completed:** add dedicated records for Effects, Composite Effects, Gain Effects, Discarding/Throwing Away and Reverting.
2. Expand and validate the existing setup, round, turn, movement, interaction, combat and end-of-turn records against their complete printed sections.
3. Create a solo-relevant enemy-ability checklist using the Rulebook's combat ability summary and verify each ability against its authoritative source.
4. Audit Site Description and City cards for every solo-relevant site; add references or source-linked records where needed.
5. Audit Scenario Book General Principles, Variants and all official solo scenarios separately.
6. Repeat the audit against the Lost Legion, Shades of Tezla and Apocalypse Dragon sources, preserving edition precedence and avoiding duplicate rules.

## 7. Completion criteria

The Rules reference can be called complete for solo play only when:
- Every solo-relevant general rule in the integrated Ultimate Edition Rulebook has a record or an explicit, useful source pointer.
- Every omitted multiplayer-only section is documented as out of scope rather than silently forgotten.
- Every solo-relevant site rule has a verified reference to its Site Description/City card or a source-linked summary.
- Every official solo scenario's setup, special rules, end conditions and scoring are covered in its scenario data.
- Every expansion rule is checked against the correct official expansion source, with integrated Ultimate Edition wording taking precedence where applicable.
- Search terms, terminology, exceptions and cross-links have been checked.
- Data validation and app-level search tests pass.

**Conclusion:** the current Rules section is a useful partial reference, not a complete solo rules reference. This document records the first-pass gaps; it does not claim the site-card and scenario-book audits are finished.


## 8. Second-pass audit — official solo scenarios and site-card material

**Status:** Scenario-data inventory completed against the repository catalogue and the supplied official rulebooks. Individual scenario text still needs line-by-line verification before the Rules section can be called complete.

### Official solo scenario inventory

The repository's `official-solo-catalog.json` lists 17 dedicated official solo entries:

| Source / expansion | Entries | Data coverage |
|---|---:|---|
| Base Game / Ultimate Edition | 2 | Both have setup, special rules, end condition and scoring in `base-game-solo.json`. |
| The Lost Legion | 3 | Epic and Quest have structured phases/end conditions/scoring. Blitz is abbreviated and relies on inheritance from Epic; verify that the app resolves every inherited rule and scoring field. |
| Shades of Tezla | 4 | All four records contain setup, special rules, end condition, victory condition and scoring. |
| Apocalypse Dragon | 8 | All eight records contain setup, special rules, end condition and scoring; most also specify victory conditions, with scenario-specific exceptions. |
| **Total** | **17** | Catalogue coverage exists; content-level validation remains open. |

The catalogue correctly distinguishes dedicated solo scenarios from the Ultimate Edition's general permission to convert other missions using Solo Conquest-style modifications. That permission must not be presented as an official dedicated solo write-up or as a balance guarantee.

### Scenario-data findings requiring follow-up

- **First Reconnaissance — Solo:** the Ultimate Edition's solo variant is four rounds with a Dummy Player and no titles. The repository notes that later Apocalypse Dragon material has a solo summary; confirm that the app does not combine the two sources in a way that obscures which scoring text is being used.
- **Solo Conquest:** the base-game record has the standard setup, removed competitive cards, Tactic procedure, last-turn rule and scenario scoring. Verify every number and timing against printed p.19 and the scoring card.
- **Volkare's Return — Blitz:** the data record is an abbreviated variant with `inherits: volkares_return_epic` and no standalone end/scoring fields. Inspection of `js/scenario-guide.js` confirms that the guide finds and renders the selected record's own fields only; it does not resolve `inherits`. The UI therefore omitted the inherited Epic rules, phases, end conditions and scoring when this Blitz scenario was opened. This defect is now fixed: the guide resolves parent records recursively, applies Blitz overrides while retaining unspecified shared fields, and displays the inherited Volkare map, difficulty, phases, turn algorithm, shared rules, end conditions and scoring. Regression tests cover inherited content, Blitz overrides, missing parents, circular inheritance and the displayed guide sections.
- **Volkare scenarios:** these use a different opponent engine, not the standard Dummy Player. Verify the shared Volkare setup, Unit/Source count changes, deck exhaustion, combat phases, and each scenario's end/scoring conditions against The Lost Legion source.
- **Shades of Tezla:** four dedicated solo records are present. Check all starting modifiers, faction-specific rules, and any optional/higher-level setup notes against the expansion book; do not silently treat variants as mandatory.
- **Apocalypse Dragon:** eight dedicated solo records are present. Check the detailed turn algorithms and exceptional end conditions carefully, particularly For the Council, Against the Apocalypse, Against the Horsemen, Against the Dragon, Apocalypse is Here, The Fractured Lands and Solo Conquest Challenge. Confirm campaign-only variants are clearly labelled as such.

### Site Description and City cards

The supplied `City_Reference_Cards.pdf` is a single-page visual reference showing the four city garrison-level tables. It is not the set of 14 Site Description cards described by the official walkthrough. The supplied Ultimate Edition walkthrough states that there are 14 Site Description cards and that each provides the rules for its corresponding map location. The generic rulebook also directs players to those cards for site-specific rules.

Consequently, the current project materials do not provide a complete, readable inventory of all 14 site descriptions. The city-level reference page is useful supporting material, but it does not close the site-card audit. Until the actual Site Description cards (or a verified complete transcription) are available, the following remain open: site-by-site costs and rewards, interaction options, combat/setup exceptions, and any expansion-specific site variants. The companion should retain a clear pointer to the physical card wherever the card remains the authority; do not infer missing site text from summaries or fan-made aids.

### Revised audit conclusion

The repository already has broad structural coverage of the 17 dedicated official solo scenarios, but structural presence is not the same as verified accuracy. Volkare's Blitz inheritance is a specific implementation check. The site-card layer remains materially incomplete because the uploaded City Reference Cards file contains only the four city-level tables, not the 14 Site Description cards. The Rules reference therefore remains **not complete** for solo play.

### Next verification order

1. Inspect the scenario-loading code and test inherited Volkare Blitz data against Epic plus Blitz overrides.
2. Verify the 17 scenario records against their cited official printed pages, including exact scoring and last-turn timing.
3. Obtain or locate the full 14 Site Description cards; then audit every solo-relevant site against them.
4. Complete the generic Rulebook depth checks and missing Basic Game Concepts records already listed above.


## 9. Base Rules Audit — first remediation increment (v0.5.121)

**Status:** Five missing Basic Game Concepts topics have been added to the searchable rules data. This is a content increment, not a declaration that the base-game audit is complete.

### Records added

| New record | Official source | Coverage added |
|---|---|---|
| Effects | Ultimate Edition Rulebook, p.5 | Effect sources, shorthand effects, rule/value modifications and default duration. |
| Composite Effects | p.5 | Single-effect resolution, retained restrictions and colour for resistance, Time Bending special case. |
| Gain Effects | p.5 | Mana and crystal destinations, three-crystal limit, Deed deck destination and offer replenishment timing. |
| Discarding and Throwing Away | p.5 | Discard pile versus removal from game, including Wound exceptions and destination. |
| Reverting Actions and Decisions | p.5 | Take-back permission and irreversible boundaries for revealed information, die rolls and player reactions. |

The five records are in `data/rules/core-reference.json` and indexed in `data/rules/catalog.json`. The catalogue now contains 63 topics; the four rule data files contain 55 records in total (21 core records). They are marked as official-rule summaries with printed-page provenance and related-rule links.

### Remaining base-game audit work

The following are still open and must be checked against the complete official sections, not inferred from the quick-reference summaries:

- **Deed Cards — first pass completed:** the record now covers Action (Basic/Advanced), Spell and Artifact play/powering, Wounds, sideways effects and restrictions, cumulative effects, end-of-turn disposition and additional costs. Still cross-check expansion-specific changes and card interactions when the expansion audit is performed.
- **Units — first pass completed:** expanded the record to cover Unit area and Command token states, recruitment/disbanding, activation and mana costs, readying effects, ability-modification limits, Banner assignment and Round-end handling. Cross-check expansion-specific Unit and Banner rules during the expansion audit; Unit Wound detail remains cross-linked to Wounds and Healing.
- **Skills — first pass completed:** expanded token timing, once-per-Round and persistent Skills, Motivation's other-player-turn exception, and the once-per-turn default. Character-specific ability text remains on the Skill Description cards; solo-specific handling and expansion additions remain to be checked.
- **Mana — first pass completed:** expanded pure mana and crystals, storage limits, conversion, gold/black restrictions, Source die timing and depletion. Cross-check effect-specific exceptions and expansion changes in later passes.
- **Mana:** verify pure mana, crystals, Source die timing, depleted dice and Day/Night restrictions.
- **Setup — first pass completed:** expanded the shared component/deck/offer preparation, Source composition, map tile construction, Hero area and solo scenario override handling.
- **Round Sequence — first pass completed:** expanded Round reset, Unit/Advanced Action/Spell offer refresh, monastery cards, Banner/Skill reset, Unit readiness, deck rebuild, hand drawing, Tactic selection, Round Order, end-of-round and scenario-end timing. Scenario-specific final turns remain governed by each scenario record.
- **Player turn and movement:** validate start-of-turn windows, deck exhaustion, Rest, mandatory actions, map exploration, legal placement, terrain costs and special movement.
- **Interaction and combat:** validate all options/modifiers, combat phase details, resistances, enemy abilities, damage assignment, Knock Out and site-specific outcomes.
- **End of Turn, Wounds and progression:** verify exact resolution order, rewards, hand limit, Forced Withdrawal, healing and level-up timing.

**Audit conclusion:** the five standalone topic omissions are closed at the data level. Base-game coverage remains partial pending the depth checks above and the separate Site Description/City card audit.


## 10. Deed Cards — source verification increment (v0.5.122)

**Status:** The generic Deed Cards summary has been expanded against the complete Deed Cards section in the supplied Ultimate Edition Rulebook. The rulebook's printed page number for this section is 4; it sits within Basic Game Concepts (catalogue references may group the broader concept material under page 5).

The record now explicitly covers:

- The Deed-card family: Basic and Advanced Action cards, Spells, Artifacts and Wounds.
- Playing a card from hand into the Play area.
- Action-card basic and strong effects, and how the Action card's colour is determined.
- Spell basic/strong effects, Night restriction and mana requirements, and Spell colour.
- Artifact basic effect versus throwing it away for its strong effect.
- Wounds being unplayable, and the four permitted sideways effects for other Deed cards.
- Sideways restrictions: no Ranged Attack, Siege Attack or elemental Attack/Block.
- Combining similar effects cumulatively, including across different card types.
- Played-card discard and unplayed-card retention at turn end.
- Additional mana, discard and throw-away costs, including the Wound exception.

The entry is cross-linked to Effects, Composite Effects, Gain Effects, Discarding and Throwing Away, Mana, Wounds and Healing, Player Turn and End of Turn. This closes the generic Deed Cards first-pass gap; expansion-specific differences and card-by-card interactions remain for the later expansion audit.

**Source boundary:** the supplied Walkthrough adds useful component taxonomy and setup context, but the record above is based on the Rulebook's own Deed Cards section. The fan-made player aid and Q&A compendium were not used as authority for these statements.


## 11. Using Units — source verification increment (v0.5.123)

**Status:** The Using Units record has been expanded against the official Ultimate Edition Rulebook's Using Units section (printed p.4).

The updated entry now covers:

- Regular and Elite Unit decks and the fact that card backs no longer matter once Units are in play.
- Recruited Units remaining in the Unit area, outside the Deed deck, hand and discard pile.
- One Command token per Unit and the Ready, Spent and Wounded states.
- The Command-token limit on the number of Units controlled.
- Newly recruited Units entering Ready and unwounded, including when a Unit must be disbanded to make room.
- Activating one ability, paying any required mana first, and combining Unit effects with other effects.
- Ready-a-Unit effects and the restriction that an effect can modify only an ability the Unit possesses.
- Banner assignment, its basic-only effect while attached, discard when the Unit is destroyed/disbanded or another Banner replaces it, and the Round-end keep-or-return choice.
- The rule not to discard or Ready a Spent Unit at the end of the player's turn; Units Ready automatically at Round end.

The entry links to Fame/Level Up, Round Sequence, Wounds and Healing, Gain Effects and End of Turn. The Unit Wound treatment is still shared with the Wounds and Healing record rather than duplicated here. Expansion-specific Unit and Banner changes remain to be checked against their expansion rulebooks.


## 12. Using Skills and Using Mana — source verification increment (v0.5.124)

**Status:** Both records have been expanded against the corresponding sections of the official Ultimate Edition Rulebook (printed p.5).

### Using Skills

The entry now distinguishes the three timing types shown by Skill-token symbols:

- Once per Round, normally usable on your turn and flipped face down after use.
- Persistent until the start of your next turn, announced and placed in the centre of the table; this can affect other players while active and expires at Round end if that comes first.
- No special timing symbol: usable once each turn.

It also records the stated Motivation exception, which can be used during another player's turn but not after your last turn of the Round. The record makes clear that token icons determine timing while the matching Skill Description card supplies the actual ability. Skill acquisition and choice during Fame level-up remain owned by the Fame/Level Up record and need their own depth check.

### Using Mana

The entry now distinguishes:

- Four basic colours and their pure-mana/crystal forms.
- Pure mana's Play-area location and end-of-turn expiry.
- Crystal storage in the Inventory, the three-per-colour limit and conversion to pure mana.
- Gold and black as special pure-only colours.
- Gold's Day substitution for a basic colour and black's Night-only amplification role.
- Taking Source dice only at the moment the mana is to be spent, with no option to take and leave unused.
- Rerolling and returning Source dice at turn end, and the Day/Night depletion rules.

The entry cross-links to Gain Effects, Deed Cards, Round Sequence, Player Turn and End of Turn. Exact exceptions printed on individual cards, and expansion-specific changes, remain subject to the later card/expansion audit.

**Source boundary:** These summaries use the official Ultimate Edition Rulebook's own Skills and Mana sections. The supplied Walkthrough and fan-made reference were used only as secondary cross-checks, not as authority for the rule wording.


## 13. Game Setup and Round Sequence — source verification increment (v0.5.125)

**Status:** The two existing records have been expanded against the official Ultimate Edition Rulebook's Game Setup for the Full Game (printed p.3) and One Round of the Game (Day or Night) (printed p.4).

### Game Setup

The expanded record now covers the shared Fame/Reputation board, enemy and Ruin piles, Artifact and Wound supplies, Spell and Advanced Action offers, Common Skill area, Regular/Elite Unit decks, initial Unit offer, Day-side board, Source dice and colour condition, Day Tactics, Round Order, scenario-driven tile deck and starting map, Site Description/Scoring references, Hero starting components and the initial Deed hand.

It explicitly leaves map composition and solo-specific setup to the scenario, and distinguishes actual players from the standard Dummy Player when determining initial Source dice and Unit offer size. Site-specific rules remain on the Site Description cards.

### Round Sequence

The expanded record now follows the official preparation sequence: Day/Night flip, Source reset, Unit offer return/refill and Regular/Elite composition, monastery Advanced Actions, Advanced Action and Spell offer refresh, Tactic display, Banner/Skill reset, optional Banner return, Unit readiness (including Wounded Units, which are not healed), deck shuffle and new hand, Keep/City hand-limit bonuses, Tactic selection, Round Order rearrangement and unclaimed Tactic handling.

It also records turn order, empty-deck End of Round timing, scenario-end checks, final-turn precedence, the prohibition on effects after a player's last turn of the Round, and carry-over of next-draw Hand limit effects from a final turn.

**Important solo boundary:** generic setup counts actual players; scenario-specific solo rules determine the Dummy Player and any special components or card removals. The standard Dummy Player does not automatically increase the initial Unit offer or Source dice. Individual scenario end conditions and final-turn rules remain authoritative over the generic Round sequence.

**Source boundary:** these are summaries of the official Rulebook sections, not fan player-aid procedures. The Scenario Book and Site Description cards remain separate authorities for scenario and site exceptions.


## 14. Player Turn and Movement — source verification increment (v0.5.126)

**Status:** The existing Player Turn (printed p.6) and Movement (printed pp.6–7) records have been expanded against the official Ultimate Edition Rulebook.

### Player Turn

The expanded record distinguishes pre-turn effects, the Regular turn and Rest options, the Movement and Action phases, mandatory combat/action interruptions, the minimum-card-play/discard requirement, Standard Rest, Slow Recovery, and the turn-closing Source-die and End of Turn sequence. It makes clear that Resting removes the Movement and Action phases but does not prohibit all Special Effects, Healing effects, eligible Skills/Unit abilities or applicable end-of-turn space benefits. Standard Rest and Slow Recovery discard cards to the discard pile; neither is Healing.

The record also cross-references the empty-Deed-deck End of Round rule, and the special exception for an empty hand when the Deed deck was not empty at the beginning of the turn. Competitive/cooperative Round Order token flip rules are not treated as solo procedures.

### Movement

The expanded record captures destination-terrain movement costs, Day/Night values, inaccessible terrain, the City cost, tile exploration cost and placement/orientation constraints, the ability to interleave movement and exploration, and the restriction on repowering cards after a tile reveal. It distinguishes rampaging enemies from fortified sites and adventure-site spaces, and records the movement-ending consequences of provoking or assaulting.

Movement-cost reductions, directly granted movement and the safe-space/Forced Withdrawal boundary are linked to the relevant effects and End of Turn rules rather than replacing those sections.

**Scope note:** The official Rulebook's generic Movement section does not contain the full rules for every individual site or scenario-specific enemy. Site Description cards and Scenario Book instructions remain authoritative for those cases. The supplied walkthrough is supplementary explanation, not the authority for these records.


## 15. Interaction and Combat — source verification increment (v0.5.127)

**Status:** The existing Interacting with Locals and Combat with Enemies records have been expanded against the official Ultimate Edition Rulebook (Interaction and Combat sections, printed pp.8–10). The expansion focuses on general procedures; site and enemy-token-specific details remain in their authoritative references.

### Interaction

The record now states the red-X Reputation restriction, the once-per-interaction Reputation modifier, Influence generation, the sideways-card rule, the conquered-City Shield-token bonus, the ability to alternate Influence generation and spending, and the fact that multiple purchases can be made where affordable. It explicitly defers available goods, prices, recruitment eligibility and delivery timing to the relevant Site Description or City card.

### Combat

The record now lays out the four combat phases in order and distinguishes their attack types and constraints. It records the one-combat-per-turn rule, multiple enemies in a single combat, the fortified-site restriction in the Ranged and Siege Attack phase, the final Attack phase's broader attack eligibility, and the timing of Summon. It also flags special enemy abilities and the different resistance rules for enemies and Units rather than flattening them into one generic damage rule.

**Accuracy boundary:** the combat procedure is a navigational summary, not an exhaustive substitute for every enemy ability, Unit resistance, Site Description card or scenario rule. The detailed ability reference and card/token text must be consulted for specific effects. Multiplayer-only Player-versus-Player combat is outside this solo audit.


## 16. End of Turn, Wounds and Healing — source verification increment (v0.5.128)

**Status:** Existing End of the Turn and Wounds and Healing records expanded against the official Ultimate Edition Rulebook, printed p.11 and the related combat wound rules. The End of Turn mana-return wording also reflects the supplied FAQ/errata clarification.

### End of Turn

The sequence now separates Source die return, Forced Withdrawal, Play-area cleanup, space benefits, combat rewards, Level Ups and hand management. It records the distinction between Forced Withdrawal and retreat after a failed fortified-site assault; the Magical Glade and Crystal Mine benefits; reward/Command-limit handling; and modified Hand limit bonuses. The mana cleanup wording uses the FAQ clarification that mana tokens, not mana crystals, are returned to the bank.

### Wounds and Healing

The record now distinguishes Hero Wounds in hand, Unit Wounds on Unit cards, discarding Wounds to the discard pile, and throwing Wounds away to the Wound pile. It documents Unit readiness while wounded, healing costs, when Healing is permitted, the combat restriction, and the loss of unspent Healing points when combat begins. The Combat record now also calls out the Knocked Out threshold based on Wounds taken into hand during a single combat.

**Accuracy boundary:** The audit does not attempt to enumerate every card-specific healing or Wound-discard effect. Site-specific Healing purchases remain governed by the relevant Site Description cards. The Magical Glade effect is deliberately kept separate from Healing points.


## 17. Fame, Level Up and Reputation — source verification increment (v0.5.129)

**Status:** Existing Fame and Level Up and Reputation and Influence records expanded against the official Ultimate Edition Rulebook (Fame/Level components, printed pp.3 and 5; End of Turn, p.11; Interacting with Locals, p.8; Combat outcomes, p.9). The walkthrough is used only as supplementary explanation, not as the authority for the procedures.

### Fame and Level Up

The record now distinguishes the odd-numbered Command/Level rewards from the even-numbered Skill rewards and describes the two Skill-choice paths. Choosing one of the two newly revealed Skills allows any Advanced Action from the offer; choosing a Common Skill instead requires taking the lowest-position Advanced Action. The gained card is placed on top of the Deed deck and the offer is replenished. It also records the paired-level role of the five Level tokens and the correct timing after combat rewards and before drawing.

### Reputation

The record now captures the starting central 0 position, Reputation gains for defeating rampaging Orc Marauders and Draconum, the Reputation cost of assaulting a fortified site and burning a monastery, and the X-space interaction prohibition. It reiterates that the modifier is applied when interaction begins and is not recalculated after later Reputation changes that turn.

**Accuracy boundary:** Exact numeric labels on every Reputation space and the Fame track thresholds are not enumerated in the rulebook's extracted text. Those values remain marked as visual component transcriptions pending confirmation against the physical board; the audit does not convert walkthrough examples or unverified image readings into authoritative numeric tables. Fame beyond the printed track and the maximum-level edge case remain outside this expansion pending a focused check of the supplied FAQ and component wording.


## 18. Reference Map Icons — site-description audit (v0.5.130)

**Status:** Existing Reference content inspected and reconciled with the official source hierarchy. This increment corrects one clear transcription error and records remaining accuracy checks; it does not create duplicate site-description rules records.

### Existing implementation

The production Reference view renders the exported `referenceCardGroups` in `js/reference-cards.js`. Its **Map icons** group contains 12 entries:

- Crystal Mines
- Magical Glade
- Monastery
- Monster Den
- Spawning Grounds
- Tomb
- Village
- Walls
- Deep Mines
- Refugee Camp
- Maze
- Labyrinth

The separate **Tokens** group holds Ancient Ruins, Hidden Valley, Necropolis, Graveyard, Marauding Orcs, Mage Tower, Keep, Dungeon and Draconum. The **Cities** group holds the four city garrison tables. City-specific reference data is therefore already represented and must not be duplicated as new Rules topics.

### Source authority and intended division

The Ultimate Edition Rulebook's Player Turn section identifies the inhabited sites and adventure sites and directs users to the relevant Site Description cards for their site-specific options. The Lost Legion Rulebook's New Map Features section explicitly says the Site Description cards provide the complete rules for each site, with further explanation in the expansion rulebook. The rulebook remains the authority for shared procedures; Site Description cards own local site options, costs, restrictions and rewards; City cards own their garrison details; scenario books can override these for a particular scenario.

The repository Reference implementation is therefore the correct home for the existing site descriptions. Rules records should link to these entries rather than restate them.

### Findings from the implementation review

1. **Tomb — clear text correction:** the conquered-site paragraph currently says “enter a conquered dungeon” and “random brown enemy token”. This is inconsistent with the Tomb entry's own red Draconum enemy and with the Tomb-specific reference in the supplied official rules material. Corrected to “conquered tomb” and “random red Draconum enemy token”.
2. **Map icon inventory:** all twelve entries listed above exist in the Map icons group. Do not treat the City tables, Tokens group or enemy ability groups as missing site descriptions.
3. **Solo scope:** some descriptions preserve multiplayer wording (for example, plundering a Village during another player's turn, and other-player access to Maze/Labyrinth paths). These clauses are not actionable in solo play, but have not been silently rewritten or deleted. Keep the source-faithful wording; where a solo-facing explanation is added later, label multiplayer-only clauses as not applicable in this companion.
4. **Walls:** this is a map feature rather than an inhabited/adventure site. Its presence in Map icons is appropriate and its rules should remain cross-linked to Movement and Combat.
5. **City data:** the four colour-specific City entries and their garrison levels are already rendered in a dedicated Cities group. The City Reference Cards PDF supports those garrison tables only; it is not a substitute for the broader Site Description cards.

### Remaining verification boundary

The code review confirms the entries and their rendering, but does not by itself prove every cost, restriction and reward is a verbatim/complete transcription of the physical Site Description cards. The supplied Lost Legion rulebook confirms that its three replacement Site Description cards cover Monster Den/Spawning Grounds, Keep/Mage Tower and Ruins/City, and provides additional explanation for several map features. The Ultimate Edition rulebook and supplied source material provide the general site procedures. A card-by-card visual check of all physical Site Description cards and City cards remains a separate accuracy task; do not infer missing text from fan player aids.

### Result and next audit direction

No new site-description rule records are required. The Reference section already owns these details. Future rules work should focus on the shared Interaction and Combat procedures, cross-links into the existing Reference entries, and expansion/scenario exceptions. Site-description transcription completeness remains open until each relevant official card has been visually checked.


## 19. Interaction and Combat — procedural accuracy increment (v0.5.131)

**Status:** Existing core records revised after checking the official Ultimate Edition Rulebook's Interacting with Locals (printed p.8), Combat with Enemies (printed pp.8–10) and enemy/Unit ability summary (printed p.24). The supplied December 2026 Compendium of Questions and Answers was used as a secondary clarification source where the Rulebook summary is terse; it does not override the Rulebook.

### Interaction

The record now makes a key distinction between generating Influence and receiving the Interaction bonuses:

- Influence effects may be played whenever their own timing permits, including outside an Interaction.
- Reputation modifies Influence only when Interacting with Locals is the chosen Action for the turn.
- The Reputation modifier is applied immediately when the Interaction is declared; later Reputation changes do not alter it.
- The Reputation modifier and conquered-City Shield bonus are each applied only once per turn, not once per purchase.
- The red X prevents the Interaction Action, not every possible action that might reduce Reputation.
- Unspent Influence disappears when the player moves from Movement to Action.
- The record now includes immediate use of a recruited Unit, with the restriction that the new Unit's own Influence ability cannot pay for its recruitment.
- Site-specific purchases and prices remain delegated to the Site Description or City card. The record does not invent a universal purchase menu.

### Combat

The record now makes the phase structure more explicit:

- The four phases are resolved exactly once and in order. The Assign Damage phase is mandatory when unblocked enemy attacks remain; the other phases are optional.
- Each separate enemy attack is handled individually during the Block phase, including multiple attacks from one enemy.
- A Unit can be assigned damage only once during a combat, even if its resistance prevents it from taking a Wound.
- Damage assigned to a resistant Unit is reduced by its Armor once without a Wound; if damage remains, the Unit is Wounded and its Armor reduces the remaining damage again.
- A Summon ability is ignored if its enemy is defeated in the Ranged and Siege Attack phase; otherwise the summoned token replaces it for Block and Assign Damage and is then discarded.
- The combat summary distinguishes an assault's return to its origin space from Forced Withdrawal, while retaining the assault's Reputation cost regardless of outcome.

### Source and scope boundary

The Rulebook remains the primary authority. The Compendium clarifies the once-only phase sequence, mandatory damage assignment and one-damage-assignment-per-Unit rule. Walkthrough examples are explanatory only. Enemy-specific abilities, resistance icons, Site Description cards, City cards and scenario overrides remain authoritative for individual cases. Player-versus-Player and cooperative City Assault procedures remain outside the solo companion's playable scope.

**Result:** The two existing records are more precise, but this does not complete the full combat audit. Remaining work includes a systematic ability-by-ability cross-check across base and expansion enemy tokens, and verification of all site-specific combat outcomes against the physical Site Description cards.


## 20. Enemy abilities, attack types and movement traits — cross-expansion audit (v0.5.132)

**Status:** The existing Reference card groups were checked against the Ultimate Edition Rulebook's Enemy Token Abilities reference (printed p.24), The Lost Legion rules (new attack types and faction enemy rules), Shades of Tezla rules (new enemy abilities and Ambush/Pursuit traits), and The Apocalypse Dragon rulebook (Psychic Attack). The December 2026 Compendium of Questions and Answers was used only as secondary clarification.

### Structural corrections

The Lost Legion rules explicitly clarify that Fire Attack, Ice Attack, Cold Fire Attack, Summon Attack and Multiple Attacks are attack types/properties, not offensive abilities. These entries have been moved into a separate **Attack types and combat properties** group. The **Offensive abilities** group now contains Swift, Brutal, Poison, Paralyze, Assassination, Cumbersome and Vampiric.

The defensive entry previously labelled **Defense** is now labelled **Defend**, matching the official ability name. Its description now explains that Defend may protect the enemy itself or another enemy, each Defend ability applies to only one attacked enemy, the player chooses its recipient, and a Defend ability is ignored if its source enemy is defeated before it is applied. The Compendium provides further timing examples; those are not presented as new official card text.

### Attack types and properties

- Fire, Ice and Cold Fire Attack entries now describe Block efficiency in terms of the attack type.
- Summon Attack now avoids assuming every Summon draws a brown token: faction rules and scenarios can specify the summoned token. It records that the Summon ability is ignored if the summoner is defeated in the first combat phase, and that the summoner cannot be targeted while the summoned enemy is present.
- Multiple Attacks is now grouped with attack properties, not Unit resistances. It states that each attack is handled separately and that an enemy is successfully blocked only when all its attacks are blocked.
- Psychic Attack is added from The Apocalypse Dragon rulebook. It is neither physical nor elemental, gains no offensive enemy-ability bonuses, is efficiently blocked only by Psychic Block, allows Influence to be spent as Psychic Block, and uses Unit level as Armor when assigning Psychic damage to a Unit.

### Defensive and offensive abilities

The existing resistance, Fortified, Elusive, Unfortified and Arcane Immunity entries were retained, with their meanings checked against the official enemy-ability summary. Defend is clarified as above. Offensive ability descriptions were checked against the Rulebook and expansion reference: Swift changes the Block requirement; Brutal doubles unblocked damage; Poison and Paralyze alter Wound consequences; Assassination prevents assigning that attack's damage to Units; Cumbersome can be reduced with Movement points during the Block phase; Vampiric increases Armor for the rest of combat as its attacks wound Units or add Wounds to a player's hand.

### Enemy movement traits

Ambush and Pursuit from Shades of Tezla are now represented in a separate **Enemy movement traits** group, rather than being mixed with combat-token abilities. Their descriptions summarise the movement and attack triggers, Wall interactions, safe locations and the fact that scenario instructions determine which Hero is pursued. The Pursuit entry intentionally directs players to the scenario for the target and any scenario-specific movement rules.

### Accuracy boundaries

- The app's compact reference is not a substitute for the printed enemy token, scenario card or expansion rules.
- The Compendium contains detailed interpretations and examples for grouped attacks, Defend timing, Pursuit edge cases and Summon targeting. These have not all been encoded as general rules because some are clarifications or interpretations rather than concise base rules.
- Apocalypse Dragon possessed enemies can modify Armor, attacks and Fame, and may add Psychic Attacks; the possessed-token and Apocalypse Dragon head procedures remain in the Apocalypse Dragon rules reference and scenario data rather than being duplicated here.
- The existing Unit resistance entries remain separate from enemy-token abilities. Player-versus-Player-only resistance details are not expanded in this solo-focused reference.

**Result:** The enemy reference now distinguishes abilities, attack types and movement traits; corrects the Defend label and adds the Apocalypse Dragon Psychic Attack. A further card-by-card inventory of every faction token and scenario-specific enemy remains outside this general-reference increment.


## 21. Apocalypse Dragon possessed enemies and head combat — focused expansion audit (v0.5.133)

**Status:** The existing Apocalypse Dragon reference records were checked against the supplied Apocalypse Dragon Rulebook, especially the possessed enemy rules (printed p.7) and Apocalypse Dragon head/combat rules (printed pp.10–11). The Psychic Attack reference (printed p.8) was cross-checked because possessed tokens and the Control head can introduce Psychic Attacks.

### Possessed enemy tokens

The record now distinguishes the two physical tokens and makes the modifier application explicit:

- The normal circular enemy token sits on top and determines the enemy type and its printed abilities.
- The possessed token supplies the indicated Armor, topmost Attack and Fame modifiers, and may add an additional attack such as a Psychic Attack.
- The Attack modifier applies to the normal enemy's topmost Attack only. If that topmost Attack is Summon, the modifier instead applies to the summoned enemy's topmost Attack.
- Defeating the possessed enemy grants the Apocalypse Faction token specified by the effect that caused it to be drawn, in addition to other combat rewards.
- If all possessed enemy tokens are already in use, use the indicated normal enemy without placing a possessed token beneath it.

This replaces the shorter prior wording that could be read as applying the Attack modifier to all attacks, or as allowing a possessed token to be reused when the pile is exhausted.

### Apocalypse Dragon heads

The head procedure now includes several operational details that were too compressed in the previous summary:

- The Dragon figure covers the three spaces specified by the scenario; they are not safe spaces. A Hero must move into one of those spaces to attack the Dragon.
- Each head is a separate enemy with Arcane Immunity and its own level-dependent Armor and Attack values.
- The Control head follows the highest level among the other four heads and can never be attacked.
- A successful attack reduces a non-Control head by one level when its total Attack reaches the current Armor. A multiple of that Armor can reduce multiple levels.
- Mark every level reduced with the player's Shield token, starting at the current level. Do not move the neutral level marker until combat has ended. All Attack abilities against one head must be committed together in the same attack during that combat phase.
- Other enemies, including other Dragon heads, may be included in the same attack. Fortification and resistance restrictions apply normally.
- The Control head's special levels are now explicit: at levels 4, 8 and 12 it adds its indicated bonus Attack to each other head's attacks; at levels 3, 7 and 11 it summons Apocalypse possessed enemies. At other levels, resolve its attack from the token as normal.
- Control-summoned enemies are discarded after blocking or assigning damage and award no Fame or Faction tokens.
- Head level markers move only after all combat is over. The Control head is then adjusted to the highest remaining level; it is never awarded Fame.
- A head marked at level 1 does not attack. The Control head also does not attack when all four other heads have level 1 marked.

### Scope and source boundaries

The work updates only the existing two rule records; it does not duplicate scenario setup or scoring rules. Initial head levels remain scenario-specific and continue to come from the official solo scenario records. The solo companion does not add cooperative Dragon attacks or other multiplayer procedures.

The Psychic Attack record remains separate because it describes the attack/block rules shared by possessed enemies and other Apocalypse Dragon encounters. No additional Psychic Attack rules were inferred from the head procedure.

**Result:** The possessed-enemy and Dragon-head records now provide a more operational solo reference, with token placement, modifier scope, attack commitment, level-marker timing and Control-head behaviour stated explicitly. Individual scenario setup, starting levels and scenario overrides remain governed by their own official scenario entries.


## 22. Apocalypse Dragon solo scenario audit — solo setup, turn procedures and edge cases (v0.5.134)

**Status:** Checked the existing Apocalypse Dragon solo scenario records against the supplied Apocalypse Dragon Rulebook's solo scenario entries (printed pp.24–25, 28, 30, 34 and 38), with particular attention to the two Dragon scenarios and the Horsemen scenario. The work remains limited to official solo procedures.

### Against the Dragon — Solo (printed p.34; shared Dragon procedures pp.31–32)

The setup, four-round limit, starting head levels, required Core non-city tile *3*, friendly City, standard Dummy Player and scenario end condition were checked against the source. The solo Dragon-turn schedule is correctly represented: destroy a site on its first turn, no action on its second, attack a player on its third, no action on its fourth, and destroy a site on its fifth and later turns. The Dragon stops taking turns after the End of Round is announced or after it is attacked in its lair for the first time.

The existing transcription needed more precise operational boundaries, now added to the scenario record:

- A city cannot be destroyed, and a burned monastery is not an eligible undestroyed site.
- When destroying a site, remove enemy tokens; place a Destroyed Site token only if the target was not a rampaging enemy. A Hero on the space suffers no negative effect.
- If no Destroyed Site tokens remain, the Dragon considers only rampaging enemies; if none remain, it destroys no site.
- When the Dragon attacks, a player who chooses to take their turn in advance flips their Round Order token, uses everything as on their turn, performs End of Turn, and skips their next turn. If they decline, they cannot use their normal one mana die or once-per-turn Skills and do not perform End of Turn.
- The four non-Control heads attack at the current Round's level; they cannot be attacked or defeated during this aerial attack. Site protection ignores Arcane Immunity. Fortified sites and Crystal Mines prevent two chosen heads; other inhabited sites prevent one; a Magical Glade can prevent matching heads by spending the corresponding basic mana.
- If site protection is used, the site is destroyed after combat, except a City. The attacked player gains Fame equal to the Round number and is marked as already attacked.

The lair placement and the scenario's fixed Core non-city tile *3* requirement were retained.

### Against the Apocalypse — Solo (printed p.28)

The three-round duration, four Countryside tiles with one Ziggurat, one Core City tile, one Core non-city Pyramid tile, friendly City, and standard Dummy Player setup were checked. The two end conditions are both required: at least two Destroyed Site tokens in the player's Inventory, and at least one conquered floor in both the Ziggurat and Pyramid. The record's solo Tactic order, removal timing, last turn, and scoring entries match the source transcription. No data correction was needed in this pass.

### Against the Horsemen — Solo (printed p.30; map and Horsemen procedures pp.28–29)

The four-round duration, special map, four level-2 Horsemen, standard Dummy Player and solo Tactic handling were checked. The record's movement toward the central Magical Glade, revelation of face-down Horsemen on revealed spaces, and ritual/central-space end procedure were reviewed against the shared scenario rules. The optional Horsemen's Horses variant is explicitly identified as optional in the standalone scenario, while the campaign-book paths that require it remain separately identified. No change was made to those rules in this increment.

### Apocalypse is Here — Solo (printed p.38)

The six-round duration, two City setup (first friendly, second destroyed), four level-4 Horsemen, level-5 Dragon heads, Dummy Player and removal of competitive cards/Skill were checked. The solo Tactic order and end condition (Dragon defeated, then one last human turn) match the source. Scoring for each Horseman, each non-Control head, defeating all heads, early completion, remaining Dummy cards and an unannounced End of Round was also checked. No data correction was needed in this pass.

### Accuracy boundary

This increment does not claim that every Apocalypse Dragon solo scenario has been exhaustively audited. It checks the five existing records most closely connected to the Dragon/Horsemen progression, but does not re-audit First Reconnaissance, For the Council, The Fractured Lands, Solo Conquest Challenge, campaign branch conditions or every map diagram. Those remain separate checks. Scenario instructions remain authoritative over the general expansion reference.

**Result:** The Against the Dragon solo record now captures the important site-destruction and aerial-attack edge cases. The other reviewed scenario records were retained where their existing transcriptions matched the official source.


## 23. Remaining Apocalypse expansion solo scenarios (v0.5.135)

**Sources:** Supplied *Mage Knight: The Apocalypse Dragon* rulebook, printed pp.24–25, 40–42; base-game Rulebook, printed p.19 for inherited Solo Conquest city levels and setup. The solo records were checked against the actual scenario entries, not inferred from the prior summary.

### For the Council — Solo (pp.24–25)

Corrected and completed setup:
- The Countryside stack begins with a tile containing a Village on top; the remaining required Countryside tiles are selected randomly.
- One standard Dummy Player is used. Remove the four competitive Spells and the competitive interactive Skill; use the cooperative interactive Skill if available.
- Quest rules apply. The human player chooses Tactics first; the Dummy Player takes one random remaining Tactic. Both used Tactics are removed at the end of the first Day.

The scenario ends at the end of the second Day. Victory requires Reputation +2 or higher. Score Quest points as the base, add (or subtract) Quest points equal to the Reputation modifier, and score -10 Quest points if the Reputation marker is on X. No Fame-based achievement scoring was substituted for the source's Quest-point scoring.

### The Fractured Lands — Solo (pp.40–41)

Retained the seven Countryside, one City and two Core non-city tile setup, with the City at level 2. Added the omitted standard Dummy Player and solo card/Skill preparation: remove four competitive Spells and the competitive interactive Skill; use the cooperative interactive Skill if available.

Expanded the movement rules faithfully:
- Teleport during movement to a safe space with no site and the same terrain, paying 1 Move per revealed space teleported.
- Teleporting does not provoke rampaging enemies.
- The portal, a space with a defeated rampaging enemy, and a burned monastery count as no-site spaces if safe.
- Normal movement, teleporting and revealing new tiles may be alternated during movement.
- A newly revealed tile grants 1 Fame and may be oriented in any direction before placement.

The scenario ends at the end of the second Day. Scoring uses Fame, standard Achievements and Greatest Quester; no titles or City scoring.

### Solo Conquest Challenge (pp.41–42; inherited base-game Solo Conquest rules p.19)

Corrected a setup error: the two Cities are the first revealed City at level 5 and the second revealed City at level 8. The previous record incorrectly represented this as a single City level of 2. The scenario explicitly inherits the base-game Solo Conquest rules except where it says otherwise, so its standard Dummy Player/card/Skill setup, six-round duration, Tactic procedure and last-turn rule are inherited rather than invented as new expansion-specific rules.

The Hero-specific Countryside tile requirements, set-aside Skills, additional victory objectives and score modifications were checked against printed pp.41–42 and retained in their existing structured fields. The special Level Up handling is stated explicitly: at level 2 take the set-aside Hero Skill instead of flipping two Skills, while still taking an Advanced Action; at later even levels 4, 6, 8 and 10 choose one of the two flipped Skills and do not take from Common Skills.

### Scope and accuracy boundary

This audit covers these three remaining solo scenario records. It does not audit competitive/cooperative variants, all campaign branches, or the source's optional cross-scenario variants. The Solo Conquest Challenge's hero objectives and scoring remain represented as structured data and should be surfaced by the companion UI; this data audit does not constitute a full interactive playthrough.


## 24. Rules source identification and provenance display (v0.5.136)

The searchable Rules reference now displays a source badge on every result and detail page, with a compact colour key above the results. The badge is derived from each structured record's existing `source_id`; rule text and source attribution are not rewritten by the presentation layer.

Source mapping:
- `ultimate_edition_rulebook_2018` → **Base Game** (muted green). The note explains that these foundational rules also remain in use with compatible expansions; the Ultimate Edition integrates material from more than the original base game.
- `lost_legion_rulebook_2013` → **The Lost Legion** (muted blue).
- `shades_of_tezla_rulebook_2015` → **Shades of Tezla** (muted violet).
- `apocalypse_dragon_rulebook_2026` → **The Apocalypse Dragon** (muted amber).

This is an origin/provenance label, not a claim that a rule applies exclusively to that expansion. The structured `applies_to` fields continue to express compatibility and scope; for example, some Lost Legion rules are used by later expansions. No separate Krang-specific rule record currently exists in the Rules catalogue, so no Krang badge is fabricated. Records whose source cannot be mapped receive a neutral “Source unclassified” label rather than an assumed origin.

The source key uses small badges and dots rather than colouring entire cards, preserving the parchment reading surface and existing contrast. No rules content or source records were changed.


## 25. Rules game and expansion filters (v0.5.137)

Added an expandable “Show rules for” filter directly beneath Rules search. It offers Base Game, The Lost Legion, Krang, Shades of Tezla and The Apocalypse Dragon. Base Game is selected by default; expansion choices can be combined. Selecting any expansion automatically retains Base Game rules because expansions build on the core game. A “Base Game only” reset is provided.

Filtering uses each record's `applies_to` list, not its source badge. This preserves inherited rules: for example, Lost Legion records whose `applies_to` includes Apocalypse Dragon remain visible when that expansion is selected. Source badges continue to identify provenance independently.

For catalogue-only entries backed by a `data_file` (such as Volkare, Proxy Player and solo scenario collections), the loader now retains catalogue metadata and applies a conservative source-based default where no explicit `applies_to` list exists. Explicit structured-record applicability always takes precedence. Records explicitly marked for solo use are included in the solo companion when their source expansion is selected; cooperative-only records without a solo marker remain excluded.

The filter is in-memory for the current Rules view; it does not change stored scenario data or player session state. Search results and result counts update immediately. Returning from a detail page retains the active game selections.


## 26. Solo applicability marker correction (v0.5.138)

A review of the Apocalypse Dragon rulebook p.45 “Multiple Dummy Players (Cooperative or Solo)” record found that its `applies_to` values are play modes (`cooperative`, `solo`), not game/expansion identifiers. The v0.5.137 filter treated those values as expansion identifiers, so the explicitly solo-compatible optional variant was hidden even when The Apocalypse Dragon was selected. The filter now recognises the `solo` marker for this Apocalypse Dragon source and shows the record when that expansion is selected. A cooperative-only record without `solo` remains excluded. This is a targeted compatibility rule; other records continue to use their explicit game/expansion applicability or conservative catalogue defaults.


## 27. Campaign graph and scenario-reference validation (v0.5.139)

The official solo campaign transcription (Campaign Book pp.2–8) was compared with both campaign definitions and the campaign transition code. The Short Campaign's S1 choice, S2 and S3 progression, Dragon-defeated / not-defeated branch and terminal S4/S5 outcomes are represented. The Long Campaign's L1–L4 sequence, both Dragon outcomes converging on L7, and all three L7 paths to L8 are represented. The campaign UI supports the nested Solo Conquest / Solo Blitz choice on the loyalist path.

The existing tests covered score-band boundary calculations but did not verify campaign graph integrity or that each referenced scenario exists in the official solo catalogue. Added automated checks for unique campaign/section IDs, valid start and transition targets, reachability of every section, official scenario references and contiguous inclusive score bands. This is structural validation of the transcription and code model; it does not replace a physical campaign playthrough or visual confirmation of the campaign book photographs.

The source transcription and structured data remain aligned on campaign paths and score thresholds in this review. Carry-over instructions continue to be a player-confirmed checklist; the app does not track physical cards, Units, crystals or Reputation marker movement automatically.


## 28. Current audit checkpoint and validation evidence (v0.5.140)

The repository baseline was re-counted from the live structured files: 63 Rules catalogue topics, 55 rule records across four reference files, 17 dedicated official solo scenarios, eight Heroes and 20 registered sources. The two Apocalypse Dragon campaigns contain 13 sections and 18 score tables.

GitHub Actions run 49913304656 (run 574) passed after the v0.5.139 campaign graph tests were added. This confirms syntax, existing domain tests and structured-data validation, including campaign scoring and the new graph/reference assertions. It does not establish rulebook accuracy, browser behaviour, table-play accuracy or deployment success.

The current Vercel commit status is a deployment rate-limit failure, not a repository validation failure. No successful deployment or manual mobile/browser test is claimed.

**Outstanding source-dependent blocker:** the full set of 14 official Site Description cards is still not available in a complete readable form. The supplied City Reference Cards PDF is only a one-page city garrison-level reference. The actual site-card audit cannot be completed from that file or from fan-made summaries without risking invented or incorrectly attributed rules. The physical board Fame/Reputation values and Volkare Race Level multiplier mapping also remain explicit verification items.


## 29. City garrison reference visual cross-check (v0.5.141)

The supplied `City_Reference_Cards.pdf` was inspected directly. It is a single-page composite containing the Blue, White, Green and Red City garrison tables for levels 1–11; it is not the 14 Site Description cards. The four tables were compared visually with the four entries in the production Reference `Cities` group in `js/reference-cards.js`. The displayed enemy-colour combinations and counts match across all four city colours and all eleven levels.

This closes the visual cross-check for the city garrison tables only. It does not verify the full City card text, purchase options, city-specific interaction rules, or the 14 Site Description cards. Those remain subject to the actual physical cards or a complete verified transcription. The reference PDF's creation/modification metadata dates to 2011, so the source register should continue to describe it as a component reference aid rather than a later integrated rules authority.


## 30. Inline expandable Rules reference UX (v0.5.142)

The Rules results list now uses native expandable entries rather than navigating to a separate detail view. Each entry retains its source badge, summary, source note, procedure and exceptions. Search indexes the title, summary, keywords, procedure and exceptions so that a matching detail can surface its parent rule entry. Expansion/game filters continue to apply before search, and the search results remain in the same page. Open entries are remembered in memory while the list is re-rendered by search or filter changes. Multiple entries may remain open at once. This keeps the interaction touch-friendly and preserves context on narrow screens.

The old separate detail/back navigation has been removed from this Rules view. No rule content was rewritten as part of this UX change. Entries with no procedure or exception text display a clear note rather than implying a full explanation exists. This is a presentation and search-index improvement, not a claim that the rule catalogue is complete.


## 31. Expansion applicability aliases (v0.5.143)

A data-level review found three applicability labels that are not expansion IDs: `coral` (Hero-specific), `apocalypse_dragon_campaigns` (campaign mode), and `solo` (play mode). The previous Rules filter only recognised the `solo` marker through a narrow special case. It therefore hid Coral's set-aside rule and the Apocalypse Dragon campaign higher-level setup record when the corresponding expansion was selected.

Applicability resolution is now handled by a small pure helper. The `coral` and `apocalypse_dragon_campaigns` tags resolve to The Apocalypse Dragon expansion; `solo` is treated as a play-mode qualifier for Apocalypse Dragon rulebook records. Cooperative-only records remain excluded, while a record explicitly marked for both cooperative and solo play is included. Base Game rules remain inherited whenever an expansion is selected.

Automated validation now asserts all of these cases, including that the Coral-specific rule is not shown in Base Game only. This closes the known applicability-tag mismatch in the current structured rule data; future new tags must be added to the mapping or expressed using a supported expansion identifier.


## 32. Shades of Tezla solo Blitz setup inheritance (v0.5.144)

The solo variants of **The Realm of the Dead** (printed p.10), **The Hidden Valley** (printed p.11) and **The Lost Relic** (printed p.13) inherit the scenario's Blitz setup modifiers. The official rulebook lists these additional effects: start with 1 Fame and gain 1 additional Fame whenever crossing a Fame-track line; start with +2 Reputation; add one Source die and one Unit to the offer. Lost Relic additionally starts at level 3 with 9 Fame.

The structured scenario records already included Lost Relic's level 3 / 9 Fame start, but omitted its Fame-track crossing bonus. The Realm of the Dead and Hidden Valley records omitted all four shared Blitz modifiers. These have now been added to their special-rule lists. Focused automated assertions protect these details and the Lost Relic starting values.




## 33. Apocalypse Dragon Solo Conquest Challenge setup (v0.5.146)

A comparison of the structured Solo Conquest Challenge record with the Apocalypse Dragon rulebook (printed pp.41–42) exposed a setup inheritance error. The scenario says it uses all Solo Conquest rules except where indicated, and its additional setup only specifies Hero-dependent Countryside tiles and a Hero-specific Skill set aside. The underlying Solo Conquest map therefore retains the base scenario's two Core City tiles (Ultimate Edition Rulebook, printed p.19). The structured record incorrectly specified one Core City tile despite listing both city levels 5 and 8. Corrected the record to two.

The same record contained the subsequent even-level Skill selection rule twice. The source states it once; the duplicate has been removed. Regression checks now assert the inherited two-city setup and uniqueness of that instruction. Hero-specific tile requirements, Skill tokens, victory objectives and scoring modifiers were checked against printed pp.41–42 and match the source transcription in this pass.


## 34. Ultimate Edition Movement rules deep audit (v0.5.148)

**Source:** *Mage Knight Board Game: Ultimate Edition Rulebook*, printed p.7 (Movement), cross-referenced to the printed p.11 End of the Turn rules for Forced Withdrawal and the Site Description cards for individual site effects.

The Movement record was checked line by line against the official rulebook page. The existing summary correctly covered destination-terrain costs, Day/Night costs, City movement cost, tile exploration cost and orientation, provoking rampaging enemies, fortified-site assaults, adventure-site pass-through, movement-cost reductions and the Movement-phase boundary. The review identified several operational details that were not sufficiently explicit in the structured entry.

Added the following source-grounded details to the structured Movement procedure and exceptions:
- Tile placement adjacency differs by tile back: Countryside and Core tiles do not use identical placement conditions. The fallback procedure when the Map Tile deck is exhausted uses removed Countryside tiles first, then removed non-City Core tiles; fallback Core tiles have a stricter adjacency requirement.
- Revealing a monastery adds an Advanced Action to the **Unit offer**, not the Advanced Action offer. Revealing a City requires the scenario-defined City level and the garrison shown by its base.
- Direct-movement effects are distinct from ordinary Move-point movement: they follow their own text, can bypass normal movement restrictions and may require the destination to be a safe space. Safe-space status is not equivalent to simply being an unoccupied space.
- Movement through another player's space is allowed, but ending movement there can initiate Player-versus-Player combat. The opponent's presence in their Keep is a special case; prohibited PvP situations can instead lead to Forced Withdrawal at End of Turn.
- The procedure now explicitly notes that Special and Healing effects may be played during Movement when their timing permits.

No Site Description card rules have been invented or folded into this general Movement record. Site-specific effects remain owned by the relevant card. The expanded record is an original paraphrase of the official source, not a reproduction of its text.

**Audit result:** Movement coverage is materially improved for normal tile exploration, direct movement and player-occupied spaces. The Site Description card dependency and End of Turn Forced Withdrawal cross-reference remain explicit boundaries. This is a page-level source comparison, not a full table-play test of every movement effect or map configuration.


## 35. Ultimate Edition Interaction, Combat and End of Turn audit (v0.5.149)

**Source:** *Mage Knight Board Game: Ultimate Edition Rulebook*, printed pp.8–11. The three existing records were checked against the complete printed sections rather than the quick-reference summary.

### Interacting with Locals — printed p.8

The existing record already represented eligible locations, the Reputation modifier being fixed when the Interaction begins, the red-X restriction, conquered-City Shield bonuses, sideways Influence and the fact that the bonus applies only once per turn. The audit found that several explicit purchase procedures in the Rulebook were not surfaced clearly enough.

Expanded the record to distinguish:
- Village and monastery Healing-point costs (3 and 2 Influence respectively).
- The monastery Advanced Action purchase: 6 Influence, taken from the Unit offer, placed on top of the Deed deck, with no Unit-offer replenishment until the next Round.
- Mage-tower Spell purchase: 7 Influence plus one mana matching the Spell's colour, followed by Spell-offer replenishment.
- The colour-specific City options: Red-city Artifacts (12 Influence, drawn at End of Turn), Blue-city Spells, White-city recruitment of any Unit type and the 2-Influence Elite Unit addition, and Green-city Advanced Action acquisition.

The general record continues to defer site-specific purchase menus, matching Unit eligibility and rewards to the Site Description or City card. The supplied City Reference Cards page contains the garrison tables only; it is not a substitute for the full City cards or the 14 Site Description cards.

### Combat with Enemies — printed pp.8–10

The existing record had the correct four-phase structure and several key restrictions, but compressed important calculation rules. Added explicit treatment of:
- Resistance calculation, including the special Cold Fire condition requiring both Ice and Fire Resistance.
- Sideways-card restrictions in the Ranged/Siege phase and their availability as physical Attack 1 in the final Attack phase.
- Fortification restrictions during the first phase and their removal during the final Attack phase.
- Summon timing, replacement of the summoner during Block/Assign Damage and return of the summoner for the final Attack phase.
- Separate enemy Block checks, elemental Block efficiency, Swift and immediate assignment of Block points.
- Failed attacks not carrying forward, and the distinction between a successful Block and defeating an enemy.
- Combat outcomes for failed fortified-site assaults and the boundary between retreat and End of Turn Forced Withdrawal.

The rulebook's individual enemy abilities and site-specific persistence/reward rules remain cross-reference responsibilities; the generic Combat record does not replace enemy-token text or Site Description cards.

### End of the Turn — printed p.11

Expanded the record's reward and progression procedures:
- Artifact rewards use the draw-one-extra selection procedure.
- Spell and Advanced Action rewards come from their respective offers; Advanced Actions in the Unit offer are not eligible for this reward procedure.
- Unit rewards may be taken regardless of recruitment icon or Influence cost, subject to Command capacity and the Level Up postponement exception.
- Level Up handling now describes the Command-token and Skill/Advanced Action branches.
- Added the mandatory discard of at least one non-Wound card if no cards were played during the turn.
- Clarified the Long Night exception when the Deed deck empties during drawing.

The existing sequence still records Forced Withdrawal, Play-area cleanup, space benefits, combat rewards, Level Ups and drawing. The FAQ clarification about returning mana tokens rather than mana crystals remains preserved in the existing record.

### Audit result and remaining limits

These three generic-rule records now contain materially more of the printed procedure and have focused regression assertions. This is a page-level source comparison, not a full physical playthrough. The audit is **not complete overall**: the 14 Site Description cards and complete City cards remain unavailable in readable form; the remaining Rulebook sections still need equivalent depth verification; and the Lost Legion, Shades of Tezla and Apocalypse Dragon expansion audits remain separate workstreams.


## 36. Ultimate Edition Game Setup and Round Sequence audit (v0.5.154)

**Source:** *Mage Knight Board Game: Ultimate Edition Rulebook*, printed pp.3–4.

### Game Setup for the Full Game — printed p.3

Compared the structured setup record against the shared game-area and player-area setup instructions. The record already represented the shared decks and piles, initial Spell and Advanced Action offers, actual-player-based Unit offer and Source counts, Source colour condition, Day-side start, Tactics, Round Order, scenario-defined tile deck and starting map, Hero Level/Command setup, 16-card Basic Action deck and five-card opening hand, and the requirement to apply scenario-specific solo modifications.

One setup detail was not explicit: the rulebook's game-area diagram notes that the Unit offer may also contain one Advanced Action for each monastery already on the map. Added this to the setup procedure and clarified that these cards belong in the Unit offer, not the Advanced Action offer. This aligns initial setup with the ongoing monastery replenishment rule in the Round Sequence.

### One Round of the Game (Day or Night) — printed p.4

The round procedure was checked against the printed sequence: Day/Night flip, Source reset, Unit offer replacement and Regular/Elite alternation, monastery Advanced Actions, Advanced Action and Spell offer refresh, Tactic collection and display, Banner/Skill reset, Unit readiness, deck rebuild and hand draw, Tactic selection, Round Order rearrangement, player turns, End of Round announcement, scenario-end timing and last-turn restrictions.

The review found a material tie-break error in the structured Tactic selection step. It stated that the player whose Round Order token was “higher” chose first when Fame was tied. The rulebook says the player whose token is in the “lower position” chooses first. Corrected the procedure to say lower position in the Round Order column and added the first-Round implication: the player who selected their Hero last is at the bottom and therefore chooses first among tied players.

### Regression protection and boundary

Added validation assertions for the monastery Advanced Action in the initial Unit offer and the lower-position Tactic tie-break, including a check that the incorrect higher-position wording does not return. The changes are source-grounded paraphrases; no multiplayer-only setup procedure was added to the solo companion.

This increment audits the setup and round-sequence records at page level. It does not complete the remaining Rulebook depth checks, the 14 Site Description cards, City card interaction text, or the separate expansion audits.


## 37. Ultimate Edition Player Turn deep audit (v0.5.155)

**Source:** *Mage Knight Board Game: Ultimate Edition Rulebook*, printed p.6.

The Player Turn record was compared with the full numbered procedure on printed page 6, not just the turn summary. The existing record covered the broad Regular turn/Rest structure, mandatory combat, movement/action boundary, card-play minimum, Standard Rest and Slow Recovery. The deeper comparison found several timing and forfeiture details that were not sufficiently explicit.

Added the following source-grounded rules:
- “Before your turn” and “on another player's turn” are equivalent timing labels for this purpose. They can be used before a player's first turn and between consecutive turns.
- Such effects may be played in reaction to another player announcing an effect, but only before that effect begins evaluation; they cannot interrupt an effect mid-resolution.
- The off-turn window is closed during End of Turn, before Tactic selection is complete, and after the player's last turn of the Round. Other effects cannot be played outside the player's own turn unless their text grants that timing.
- When a face-down Round Order token is turned face up and the player misses their turn, cooperative/interactive Skills still in effect expire, and the player cannot announce End of Round on that missed turn.
- If End of Round was already announced and a player has neither cards in hand nor cards in their Deed deck, they must forfeit the turn.
- A forfeited turn ends immediately and does not grant the occupied space's benefit, including a Mine or Magical Glade.
- The full list of voluntary Actions is now explicit: Interaction at inhabited sites, exploring eligible adventure sites, challenging adjacent rampaging enemies, burning a monastery, or doing nothing where appropriate.
- The mandatory-action cases, one-Action maximum, Move/Influence timing and loss of unspent points, and distinction between Standard Rest and Slow Recovery are stated more precisely.

The expanded record deliberately keeps the multiplayer causes of a face-down Round Order token as context rather than presenting PvP/cooperative procedures as solo gameplay. The missed-turn consequence remains relevant to the shared rule system and to future compatibility.

### Validation and remaining limits

Added regression assertions for reactive off-turn effects, the Tactic-selection timing boundary, the face-down-token End of Round restriction, forfeited space benefits and the one-Action limit. The data and test source were checked after commit; the automated workflow still needs to run before validation can be called passed.

The supplied Ultimate Edition Rulebook has a separate End of Turn section on printed p.11, but does not contain a standalone “Wounds and Healing” section. Wound handling is distributed across combat, Rest, End of Turn, and individual enemy abilities. The existing Wounds and Healing record therefore needs a cross-source audit against the enemy ability summary and the official FAQ/errata, rather than being treated as a single-page Rulebook section. That is the next core rules task.

This audit remains incomplete for the 14 Site Description cards, full City cards, remaining general-rule depth checks, and the separate Lost Legion, Shades of Tezla and Apocalypse Dragon audits.


## 38. Ultimate Edition Wounds, Healing and Knockout cross-source audit (v0.5.156)

**Primary source:** *Mage Knight Board Game: Ultimate Edition Rulebook*, printed pp.8–11 (combat and Wounds/Healing), with the End of Turn and Rest procedures cross-referenced.  
**Secondary cross-check:** *Mage Knight Compendium of Q&A*, 9 December 2026, sections Combat, Healing, Resting/Minimum Turn and End of Turn. This is a community reference, not an official publisher rulebook; it is used to clarify edge cases and corroborate, not override, the Ultimate Edition rulebook.

### Wounds and Healing

The existing record covered Hero Wounds entering the hand, Unit Wounds, Rest discards, Round-end reshuffling, Healing-point costs and the Magical Glade distinction. The cross-source review made several boundaries more explicit:

- Healing removes Hero Wounds from the hand only. It does not heal Wounds in the discard pile, Deed deck or cards currently in the Play area.
- A Healing effect applied to a Unit normally removes one Wound, even if that Unit has two. Only an effect explicitly saying the Unit is fully healed removes all Wounds.
- Healing points spent on a Unit cost the Unit's level for each Wound removed.
- Rest and effects that discard Hero Wounds put them in the discard pile; they are not Healing and the Wounds may be drawn again.
- A Magical Glade is not Healing. Its End of Turn effect may throw away one Wound from the Hero's hand or discard pile, cannot heal a Unit and cannot be combined with Healing effects.
- Healing is permitted while Resting but not during combat. Healing points left unused disappear when combat begins; combat damage can be healed later in the same turn after combat ends.

### Knockout and Poison

The Combat record already stated the Knockout threshold in terms of Wound cards taken into the Hero's hand during a single combat, compared with the unmodified Hand limit. The Q&A cross-check adds two important edge-case clarifications: Poison damage that directs extra Wounds to the discard pile does not count toward the Knockout threshold, and a Hero can be Knocked Out only once per turn. These details are now explicit in the Combat exceptions.

The review also reconfirmed the distinction between Hero and Unit damage: a Wounded Unit cannot be assigned damage again during that combat, even if its resistance/Armor would otherwise prevent a further Wound; resistance and Armor are applied in the documented sequence. The existing Combat entry already captures the once-per-combat assignment limit and the two-stage Armor treatment for resistant Units.

### End of Turn mana erratum check

Verified the existing End of Turn wording against the supplied Q&A compendium's explicit Ultimate Edition erratum: step 3a should return all **mana tokens** to the bank, not mana crystals. The current structured record already reflects the corrected wording and distinguishes temporary mana tokens from persistent inventory crystals. No data change was needed for this point.

### Validation and authority boundary

Added regression assertions for Healing-from-hand scope, one-Wound-per-Unit-Healing effects, Magical Glade separation, Poison's non-counting discard damage and the once-per-turn Knockout limit. The Q&A is recorded as a supporting secondary source; the official Ultimate Edition rulebook remains the primary authority. The Q&A document itself notes that it does not cover Apocalypse Dragon, so none of its clarifications are applied to Apocalypse Dragon-specific rules without a separate check.

This completes a focused cross-source audit of Wounds, Healing and Knockout interactions, not a complete enemy-ability audit. Individual enemy text and expansion-specific damage effects still require separate verification.


## 39. Enemy token ability audit — core and expansion cross-check (v0.5.157)

**Primary sources:** *Mage Knight Board Game: Ultimate Edition Rulebook*, printed pp.8–10 and 24; *The Lost Legion* rulebook, printed pp.6 and 20; *Shades of Tezla* rulebook, printed pp.2–4. The supplied expansion rulebooks are treated as authoritative for their respective additions.

### Ultimate Edition core abilities — printed pp.8–10 and 24

Added a dedicated searchable **Enemy Token Abilities** record and catalogue topic. The record captures the operational rules for:

- **Brutal:** an unblocked attack deals twice its Attack value as damage.
- **Swift:** doubles the Block requirement only; it does not double damage if the Block fails.
- **Summon:** the summoned enemy replaces its summoner during Block and Assign Damage, then the summoner returns for the final Attack phase. Damage is assigned using the summoned enemy's own abilities; a successfully blocked summoned enemy is discarded without Fame.
- **Poison:** a Unit that would be Wounded receives two Wounds. For each Wound a Hero takes into their hand from the Poisonous attack, the Hero also puts one Wound into their discard pile.
- **Paralyze:** a Unit that would be Wounded is immediately destroyed. If a Paralyzing attack puts Wounds into the Hero's hand, the Hero immediately discards all non-Wound cards from hand.
- **Resistance, Fortified and elemental Block efficiency**, with the separate enemy/Unit resistance procedures and Cold Fire's dual-resistance condition preserved.
- **Assassination** and **Multiple Attacks**, with their detailed expansion text cross-referenced rather than folded into generic damage.

The new record also preserves the short Defend and Vampiric reminders shown on the Ultimate Edition Rulebook's summary page. The detailed Defend/Vampiric procedure remains in the Shades of Tezla source record, where the complete wording is provided.

### Lost Legion abilities — printed pp.6 and 20

The supplied Lost Legion rulebook describes **Unfortified** and **Arcane Immunity** on printed p.6 and includes an enemy-ability summary on p.20. Its summary lists Elusive, Assassination and Cumbersome. The audit checked the detailed operational wording in the supplied Shades of Tezla rulebook, which reprints the Lost Legion enemy rules on printed p.4.

Added a dedicated **Elusive Enemies** record. It now makes explicit that:
- The higher Armor value applies in the Ranged and Siege Attack phase.
- The lower Armor value applies in the final Attack phase only if every attack from the enemy was successfully blocked.
- If an attack was not blocked, or the enemy was prevented from attacking, the higher Armor value remains in use.
- Multiple attacks must all be blocked; reducing an attack to zero with Cumbersome counts as a successful Block.
- Armor modifications apply to both Armor values.

The Assassination record now explicitly includes additional effects as well as damage assignment: an unblocked Assassination attack's damage and additional effects are assigned to the Hero, while Units may still help block it. The existing Cumbersome record was checked against the source: each Move point reduces one attack by one for both Block and Assign Damage; an attack reduced to zero counts as successfully blocked. No change was required to its procedure.

### Shades of Tezla abilities — printed pp.2–4

The supplied Shades rulebook gives the detailed rules for **Defend**, **Vampiric**, **Ambush** and **Pursuit** on pp.2–3, and **Multiple Attacks**, **Elusive**, **Assassination**, **Cumbersome**, **Unfortified** and **Arcane Immunity** on p.4. The existing Shades ability record already captured the four new abilities and the movement restrictions for Ambush/Pursuit. This pass checked those records against the printed text.

The detailed Multiple Attacks record was re-attributed to the supplied Shades of Tezla rulebook, printed p.4, with the Lost Legion summary retained as supporting provenance. This is a source-attribution correction, not a change to the rule itself.

### Validation and boundaries

Added regression checks for Poison's extra Hero discard Wounds, Paralyze destroying a Wounded Unit, Swift's Block-only doubling, Summon timing, Assassination's Unit-Block allowance, Elusive Armor timing and the Multiple Attacks source attribution. Added the core Enemy Token Abilities topic to the searchable rule catalogue.

The Ultimate Edition's p.24 summary is a quick reference, not a complete substitute for the individual token text or expansion rules. Defend/Vampiric, faction-specific enemy behaviour and scenario-specific enemy placement still need to be followed from their owning source records. This pass does not audit every individual enemy token's printed stats or all Apocalypse Dragon possessed-enemy interactions.


## 40. Apocalypse Dragon possessed enemies, Psychic Attack and combat FAQ audit (v0.5.158)

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.7–8 and 46–47 (the FAQ is printed as part of the publisher's rulebook). The FAQ is treated as official publisher clarification for the interactions it names.

### Possessed enemy modifiers — printed p.7 and FAQ p.47

Compared the Possessed Enemy Tokens record with the complete printed procedure and FAQ. Confirmed that the circular token supplies the enemy type and printed abilities; the possessed token modifies Armor, the topmost Attack value and Fame, and may add a Psychic Attack. Where the circular enemy's topmost Attack is Summon, the modifier applies to the summoned enemy's topmost Attack instead.

The FAQ adds two important interactions now explicit in the record:
- If the circular enemy has Elusive, the possessed Armor modifier changes both Armor values by the same amount.
- With Krang's Puppet Master Skill, the player gains only the circular enemy token; possession ends when that enemy is defeated.

### Psychic Attack — printed p.8 and FAQ p.47

The Psychic Attack record already represented the attack as neither physical nor elemental, the Psychic Block efficiency rule, Influence as Psychic Block, and the special Unit Armor calculation. Added the publisher FAQ clarification that **Battle Hardened** and **Elemental Resistance** each allow one point of Psychic Attack damage to be ignored. The FAQ also confirms that Unit resistance applies normally, using the Unit's level as its Armor value.

### Combat Healer — FAQ p.46

The FAQ says a Unit still cannot be assigned damage twice in one combat, but it may be wounded and then healed by Combat Healer before damage is assigned to it later in that same combat. This is a specific Skill exception, not a general permission to use Healing during combat.

Corrected the Wounds and Healing record to distinguish normal Healing timing from this named exception. Normal Healing effects remain unavailable during combat; Combat Healer may heal its Unit before a later damage assignment in that combat. The once-per-combat damage-assignment limit remains in force.

### Regression protection and scope

Added assertions for both Elusive Armor values receiving the same possession modifier, Puppet Master's circular-token-only gain, the two Psychic Attack damage-reduction Skills and Combat Healer's timing exception. Updated the Wounds and Healing record to apply to Apocalypse Dragon and cite the official publisher FAQ as supporting authority.

This pass closes the named possessed-enemy and Psychic Attack FAQ interactions. It does not audit every Apocalypse Dragon enemy token, every Faction token, or every individual Skill/card interaction; those still require their own source-level checks.


## 41. Apocalypse Dragon cooperative combat and Horsemen audit (v0.5.159)

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.10–11.

### Cooperative attacks on the Dragon — printed p.11

Compared the existing Dragon-head record with the full cooperative-attack section. Added the expansion-specific procedure alongside the general cooperative city-attack framework:

- All participants agree to the attack and the proposed random allocation; everyone except the active player forfeits their next turn, and all participants must be adjacent to a Dragon space.
- Only undefeated heads are allocated. The Control head is never allocated and instead attacks every participant, or contributes its bonus to each other head's attack at the specified levels.
- Participants resolve combat independently in Round Order. Each enters a Dragon space first, with no other movement, then resolves their allocation. They may choose whether to attack allocated heads but still suffer the allocated heads' attacks and the Control head's effect.
- Head markers are not advanced until every participant has completed combat. If the Dragon is defeated, the initiating player enters the attacked Dragon space; other participants remain where they were.

### Horsemen — printed p.11

The existing Horsemen record covered level-based stats, fighting from the same space, fortified-site interaction, rampaging enemies provoked by entry, and defeat rewards. It omitted the explicit option to challenge one or more adjacent rampaging enemies and fight them in the same combat as the Horseman. Added that option and a regression assertion.

### Validation and scope

Added regression assertions for cooperative agreement/forfeiture, Control-head allocation and attack behaviour, Round Order and movement restrictions, delayed head-marker movement, and adjacent rampaging enemies in Horseman combat. These changes remain specific to *The Apocalypse Dragon* expansion; the generic cooperative city-attack rules remain the referenced framework.

This increment audits the Dragon's cooperative combat and the missing Horsemen adjacency option. It does not complete the wider Apocalypse Dragon expansion audit, including every scenario, Quest, Faction token, map site, or individual card interaction.


## 42. Apocalypse Dragon Quest lifecycle audit (v0.5.160)

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.12–15.

### Quest setup, offer and progress

Expanded the Quest Cards record against the full printed rules. The record now distinguishes the initial two-card offer from the eventual player-count-plus-two offer (four in solo play), including the start-of-turn refill and leftward offer rotation. It also covers Quest Score marker setup only when the scenario scores Quest points, and the separate progress rules for Simple, Personal, Independent and Collective Quests.

Added the operational details for Quest steps: ascending step order, lettered alternatives, site and terrain requirements, inhabited-site definition, green-tick Quest points, and the ability to complete multiple steps or Quests in a turn using the same combat or interaction where applicable.

### Quest markers and lifecycle

Added the restrictions and lifecycle rules for map Quest markers, Personal Quest abandonment and continuation, failed Quests, completed Quests, and the retained-card reminder exception. The record now includes the Round 2 onwards Quest-offer refresh immediately after the Spell offer, including the Reputation penalty for a player whose Personal Quest is removed.

Also captured the restriction against challenging rampaging enemies during a Quest-card combat action, Quest-deck recycling and the scenario-specific option to replace unsuitable Quest cards.

### Regression protection and scope

Added assertions for the solo offer size/refill rule, Round 2 refresh timing, Personal Quest abandonment, distinct progress ownership, the Quest-combat/rampaging-enemy restriction and discard-pile recycling.

This increment audits the general Quest lifecycle from printed pp.12–15. Individual Quest card text, Quest-specific rewards and scenario overrides still need separate card-by-card verification.


## 43. Apocalypse Dragon Faction token rules audit (v0.5.161)

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed p.6. The rulebook identifies two separate sets of 12 Faction tokens and says each token's effect is described on its corresponding Faction token reference card.

### General Faction token rules

Cross-checked the existing Faction Tokens record against printed p.6. It already covered separate faction piles, taking the top token from the specified pile, normal turn timing, the same-name-per-turn limit, discarding used tokens, reshuffling each faction's own discard pile, exchanging a token during interaction for 1 Fame or 3 Influence, and the 1 Fame final-scoring value for each unused token.

Added two omitted rules from the printed page:
- Faction tokens may be used while the player is Knocked Out, in the same way as Skill tokens.
- The optional **Just Fame** variant removes Faction tokens and awards 1 Fame instead whenever a token would otherwise be gained.

### Reference-card limitation and authority boundary

The supplied rulebook explicitly directs players to the two Faction token reference cards for each token's individual effect. Those individual effect texts are not reproduced on printed p.6, and the available repository search did not locate a transcription of the reference cards. I have therefore not invented or inferred any of the 24 individual effects. A complete effect-by-effect audit remains open until the two official reference cards are available in readable form.

### Regression protection

Added assertions for Knocked Out use, the Just Fame variant, same-name-per-turn restriction and faction-specific discard-pile recycling. This is a general token-system audit, not a verification of each individual token ability.


## 44. Apocalypse Dragon map-site and trap procedure audit (v0.5.162)

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed p.8, with the worked example on printed p.9.

### Ziggurats and Pyramids

Cross-checked the existing Oases, Ziggurats and Pyramids record against the printed procedure. The record already covered ignoring the site, announcing entry as the turn's action, floor progression, the decreasing number of mana dice, trap colour selection, possessed-enemy colour by site/floor, rewards, Faction token gain, Shield-token marking, the one-entry restriction and partial-claim restrictions for other players.

Two operational details are now explicit:
- No Unit may be used for any purpose during the entire action part of the turn, including activating Unit abilities or assigning damage to Units.
- A trap cannot be prevented from attacking, but effects that reduce the value of an attack still function.

The wording for trap resolution now explicitly says the attack is blocked or assigned as damage as if in combat. The supplied example on p.9 was checked for the claimed-floor restriction and the choice between fighting the floor's possessed enemy or ascending through further floors.

### Source gap: Site Description card faces

The rulebook directs players to the Site Description cards for the specific trap attacks and floor rewards. Those individual card faces are not transcribed in the repository, and the supplied Apocalypse Dragon rulebook pages give the procedure and enemy-colour mapping rather than the complete card-face values. No trap values or floor rewards have been invented. A card-by-card audit remains outstanding until readable images or a transcription of the Ziggurat and Pyramid Site Description cards are available.

### Regression protection

Added assertions for the no-Unit-use rule, trap attack prevention/reduction distinction and floor-based mana-dice count. Oasis interaction and starting-turn Move 2 were checked against the same printed page and required no change.


## 45. Apocalypse Dragon campaign carry-over setup audit (v0.5.163)

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed p.21.

### Starting at a higher level during a campaign

Compared the campaign higher-level setup record with the complete printed procedure. The record already covered retaining cards from the previous scenario instead of drawing a fresh selection, campaign-defined starting level and Faction token selection, crystal purchases, Wound removal, returning Basic Action cards and other discarded cards, Banner Artifact placement, Reputation movement towards 0 and the starting-Reputation bonus, and replenishing missing Advanced Actions.

The replenishment procedure was too general. It now specifies that the basic requirement is one Advanced Action for each even-numbered level, and identifies the exact cards shuffled back into the Advanced Actions deck: the Advanced Actions offer, Advanced Actions in the Units offer, and thrown-away Advanced Actions. It also explicitly preserves Advanced Actions that other players did not choose for the next scenario; those are not returned to the deck at this stage. One random Advanced Action is then drawn and kept for each card still missing.

### Multiple Dummy Players variant

Also checked the optional Multiple Dummy Players variant on printed p.45. The existing record correctly states that it may be used in solo or cooperative play, that each Dummy may use the normal Dummy Player or Proxy Player variant, and that all Tactic cards become available again if there are not enough at the start of a Round. No change was required.

### Validation and scope

Added regression checks for the Advanced Action requirement and exact replenishment pool, including the exclusion of unchosen cards belonging to other players. This pass covers the general campaign carry-over procedure and the named optional Dummy variant; it does not replace the separate scenario-by-scenario campaign progression audit.


## 46. Apocalypse Dragon campaign data consistency audit (v0.5.164)

**Primary source:** *Mage Knight: The Apocalypse Dragon — Campaign Book*, owner-supplied photographs of printed pp.2–8; higher-level setup cross-checked against the Apocalypse Dragon rulebook, printed p.21.

### Campaign structure and scoring cross-check

Compared the structured solo campaign data with the source transcription covering both the Short Campaign: Apocalypse and Long Campaign: The Council of the Void. The data represents the campaign section order, branch choices, scenario references, score-to-star thresholds, starting levels, Horsemen's Horses variant requirements, Council of the Void Faction token allowances, Dragon head level increase, conditional Dragon victory outcomes, final campaign paths, and reduced-round instructions.

The general campaign rules are also represented: campaigns continue after a non-victory; a non-victory earns exactly one star regardless of score; Reputation position and duplicate-space L/H notation are recorded after each scenario; and campaign performance is the sum of stars.

### Carry-over procedure consistency

The structured campaign data's higher-level setup list omitted the Advanced Action replenishment procedure that is now explicit in the general campaign setup reference. Added the same source-grounded detail to the campaign data: the requirement is one Advanced Action for each even-numbered level; the replenishment pool includes the Advanced Actions offer, Advanced Actions in the Units offer and thrown-away Advanced Actions; unchosen Advanced Actions belonging to other players are not returned at this stage; and one random Advanced Action is drawn and kept for each missing card.

### Validation and scope

Added a campaign test to ensure the structured carry-over instructions retain the exact Advanced Action replenishment pool and the exclusion of other players' unchosen cards. The campaign source transcription covers all eight supplied Campaign Book photographs; no additional campaign-page material is currently required for these general solo campaign rules. This does not certify every linked scenario's full rule text or every physical card effect; those remain part of the wider scenario/card audit.


## 47. Apocalypse Dragon solo scenario end-trigger audit (v0.5.165)

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed p.28, “Against the Apocalypse, Solo”.

### Against the Apocalypse — Solo

The source defines a two-part end trigger: the player must have at least two Destroyed Site tokens in their Inventory, and must have conquered one floor of both the Ziggurat and the Pyramid. Only when both conditions are met does the scenario end; the human player receives one final turn and the Dummy Player does not. Victory is determined by whether both end conditions were met.

The structured scenario record already contained both conditions in its end_conditions array and correctly described the scoring for Destroyed Site tokens and conquered Ziggurat/Pyramid floors, but it did not expose the end trigger as the scenario's primary end_condition or explicitly state the victory test. Added both fields so the scenario guide can present the trigger directly and consistently with other solo scenarios.

### Regression protection and scope

Added assertions that the end condition includes both the Inventory threshold and the two-site floor requirement, and that the final human turn is retained. The other reviewed Apocalypse Dragon solo scenarios were checked for their round limits, end triggers, and scoring fields; no additional edits were justified in this pass. This is a focused scenario-record audit, not a full re-audit of all inherited base-game Dummy Player and Solo Conquest procedures.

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


## 54. Elusive Enemies regression repair and Apocalypse Dragon card-source gap — v0.5.172

**Primary sources:** *Lost Legion Rulebook*, printed p.5 and p.20; *The Apocalypse Dragon Rulebook*, printed p.6 and pp.46–47.

### Validation repair

The v0.5.171 workflow confirmed that JavaScript syntax and all domain tests passed, but structured-data validation still failed because its Elusive Enemies assertion expected a different phrase from the consolidated record. The record's rule meaning was already correct; aligned the wording to the validator's precise higher-Armor check and updated the assertion to match the clarified wording. The duplicate record itself remains consolidated into one record with both printed-page references.

### Faction-token reference-card audit boundary

The Apocalypse Dragon rulebook p.6 confirms there are 24 Faction tokens, 12 from each faction, and two reference cards describing their effects. It explains that the effects are described on those cards, but the rulebook text does not transcribe the 24 individual token effects. The supplied repository tree contains no corresponding Faction-token reference-card transcription or card-face assets. The uploaded rulebook and FAQ therefore support the general token lifecycle and the FAQ's inhabited-site/player clarifications, but do not support a reliable card-by-card effects catalogue.

No individual token effects have been invented or inferred. The card-level audit remains open until the two reference cards (or clear front/back images of all 24 tokens) are available. The next appropriate source targets remain the Faction-token cards, City cards, and site-description cards; the latter card faces also require direct evidence before their individual effects are transcribed.


## 55. Apocalypse Dragon cooperative-combat validation alignment — v0.5.173

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.10–11.

### Validation repair

The v0.5.172 GitHub Actions run passed JavaScript syntax checks and all six domain/session test groups, then failed structured-data validation at the cooperative Dragon assertion. The test expected the phrase “Control head is not distributed”, while the official-rule summary expresses the same constraint as “never distribute the Control head”. The procedure also explicitly states that the Control head attacks every participating Hero. Updated the regression assertion to match the actual structured wording; no rule content or gameplay behaviour was changed.

### Outcome and limits

This is a test-to-source wording alignment only. Cooperative Dragon rules remain sourced to printed pp.10–11, and the existing procedure continues to preserve participant agreement, turn forfeiture, adjacency, independent Round Order combats, the Control head's effect on all participants, and delayed head-marker movement. Validation of v0.5.173 is pending.


## 56. Faction-token recycling validation alignment — v0.5.174

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed p.6.

### Validation repair

After the cooperative Dragon assertion was aligned in v0.5.173, the next structured-data validation run advanced to a pre-existing Faction-token recycling assertion and failed. The test expected “reshuffle the discarded tokens”, while the official-rule record states “reshuffle its discarded tokens to make a new draw pile”. Updated the assertion to match the existing source-derived procedure. The rule data is unchanged: each faction's discard pile is recycled into its own draw pile when that draw pile runs out.

### Outcome and limits

This is another test wording alignment, not a rules change. The card-specific effects of the 24 Faction tokens remain outside the available source evidence; this repair concerns only the general token-pile lifecycle on p.6. Validation of v0.5.174 is pending.


## 57. Faction-token per-turn limit validation alignment — v0.5.175

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed p.6.

### Validation repair

The v0.5.174 workflow passed JavaScript syntax and all six domain/session test groups, then advanced through the preceding structured-data checks before failing on the Faction-token same-name restriction. The test expected “same name per turn”; the source-derived procedure says “Do not use more than one token with the same name in a turn.” Updated the assertion to match the existing rule text. No game-rule data was changed.

### Outcome and limits

This is a test wording correction only. The rule remains a maximum of one token of a given name in a turn, subject to the token's own text specifying an exception. Card-specific effects remain unaudited until the actual reference cards are available. Validation of v0.5.175 is pending.


## 58. Shades of Tezla Ambush route clarification — v0.5.176

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.2.

### Rule-data refinement

The existing Ambush summary captured the two-space trigger and rampaging-enemy adjacency restriction, but compressed the route conditions into a generic reference. Expanded the procedure to state the printed conditions explicitly: the Hero moves directly between two spaces each within two spaces of the enemy; the destination is adjacent or has a revealed space between it and the enemy; that revealed space cannot contain mountains or lakes; and, when using The Lost Legion, the route cannot cross a wall. The existing distinction that rampaging Ambush enemies can only be challenged from an adjacent space is retained.

### Validation and scope

Added a regression assertion for the terrain, wall and rampaging-enemy restrictions. This is a precision improvement to the existing official rule record, not a change to the rule. No optional Ambush/Pursuit variants were promoted to default rules. Validation of v0.5.176 is pending.

## 59. Shades of Tezla Pursuit movement and engagement audit — v0.5.177

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed pp.2–3.

### Rule-data refinement

Expanded the existing Pursuit procedure to preserve the full printed sequence and constraints:

- Mark the pursuing enemy with the pursued Hero's Shield; the scenario identifies the pursued Hero.
- Move pursuing tokens when that Hero ends their movement for the turn, one space at a time, to the closest revealed space that contains neither another player's Hero nor a fortified site. Distance is measured by the fewest revealed spaces.
- Pursuers may enter mountains and lakes. The pursued Hero chooses among equally close spaces. A token stays put if its current space is at least as close as any legal destination.
- An already-adjacent pursuer that can attack does not move; the Hero fights it as their action. Pursuers join an assault on a fortified site, and multiple eligible pursuers attack together.
- A Hero cannot be legally attacked while at a fortified location they are not assaulting or at a location where interaction is possible. Burned monasteries and Magical Glades are explicit allowed exceptions.
- An undefeated Pursuit token stays in place and flips. At its next movement/attack opportunity it flips back instead; pursuit resumes on following turns.

### Validation and scope

Added regression assertions for end-of-movement timing, destination restrictions, mountain/lake movement, tie choice, adjacent engagement, legal attack locations and the flip-back sequence. Optional Ambush/Pursuit variants remain variants, not default rules. No new scenario behaviour was inferred. Validation of v0.5.177 is pending.

## 60. Shades of Tezla location-tile rules verification — v0.5.178

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.4; scenario-specific liberation conditions cross-checked against the Life and Death overview on p.6.

### Coverage verification

Reviewed the existing Hidden Valley, Graveyard and Necropolis record against the printed rules. The rule data already captured the key distinctions correctly, so no gameplay text change was needed:

- Hidden Valley acts like a Magical Glade and costs 2 Move to enter.
- Graveyard and Necropolis spaces use Night rules during the day; at night, a Hero who starts their turn there gains a black mana token.
- Graveyard movement cost follows the underlying terrain, like a Ruins tile; the Night-rule overlay does not alter that cost.
- Necropolis has a fixed 2 Move entry cost.
- In scenarios requiring liberation, other location effects are unavailable until liberation; afterward the location acts normally.

Added regression assertions for all five points to prevent future simplification or conflation of the Graveyard and Necropolis movement rules.

### Scope and validation

This is a source-verification and test-coverage increment, not a rules change. Placement, faction-leader setup, enemy guards and liberation rewards remain scenario-specific and are not generalised from this page. Validation of v0.5.178 is pending.

## 61. Shades of Tezla Faction Leader combat audit — v0.5.179

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.5.

### Coverage verification

Checked the existing Faction Leaders record against the printed rules. The record already represents the key combat sequence, so this increment adds regression coverage rather than changing gameplay data:

- Scenario-selected initial level is marked with a mana crystal and determines current Armor and Attack values.
- Both leaders have Arcane Immunity; accompanying enemies are scenario-defined and must use the matching faction.
- Leaders count as enemy tokens for card effects such as Flame Wave.
- A successful attack meeting current Armor marks the current level with the attacking player's Shield; the level marker does not move during combat.
- A single attack can mark multiple levels by reaching a multiple of current Armor. All Attack abilities targeting the leader must be played in that same attack.
- The leader's attacks are blocked and damage assigned normally. A leader whose level 1 is marked does not attack.
- Only after combat does the level marker move to the next unmarked level. Marking level 1 defeats the leader.
- Guard count is based on the leader's initial scenario level; no new guards are added as its level falls.
- Fame is awarded for the levels defeated; defeating a leader does not grant a faction token.
- Cooperative assaults preserve city-assault conditions, resolve participants independently in Round Order, defer level-marker movement until all participants finish, and move the initiating player into the leader's space if it is defeated.

Added regression assertions for these details. No rules data change was necessary.

### Scope and validation

Scenario-specific initial levels and guard counts remain controlled by the scenario; this audit does not infer them as universal values. Validation of v0.5.179 is pending.

## 62. Shades of Tezla faction enemy sorting audit — v0.5.180

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.2.

### Coverage verification

Checked the Faction Enemy Tokens record against the official expansion rules. Existing rule data accurately captures the five key provisions; this increment adds regression coverage:

- Only scenarios that require faction sorting use separate piles; regular enemy tokens are used unless the scenario instructs otherwise.
- An enemy with Summon summons tokens from its own faction.
- Random faction selection uses a mana die: Gold, Green or White selects Elementalist; Black, Red or Blue selects Dark Crusader.
- If all tokens of a faction and a particular colour are in use, substitute a regular token of that colour. It counts as that faction for the scenario but does not award a faction token when defeated.
- In other scenarios, faction tokens may be mixed with regular tokens, used instead of regular tokens, or omitted. Where only one faction is used, the other faction's tokens may be mixed with regular tokens if desired.

Added regression assertions for these details. No gameplay data change was required.

### Scope and validation

The rulebook leaves sorting, placement and use to scenario instructions; this record does not make faction sorting universal. The Life and Death scenario's north/south placement rules are scenario-specific and remain separate from this general rule. Validation of v0.5.180 is pending.

## 63. v0.5.180 validation repair — faction-token wording assertion

The v0.5.180 GitHub Actions run failed only in the new structured-data assertion for optional faction-token use. All application syntax, Dummy Player, Volkare, scenario guide, Proxy Player, campaign scoring, and session persistence checks passed. The structured-data validator also passed its JSON, source, Hero, topic, rule-record and scenario checks before reaching the new assertion.

The assertion expected the wording "mixed in with the regular enemy tokens" and "used instead of them". The authoritative Shades rule record instead says "mixed with regular tokens" and "used instead of regular tokens". Updated the test to match the actual rule-record wording while retaining the three distinct permitted approaches. This is a test correction only; no rule data was changed.

## 64. v0.5.181 validation repair — optional faction-token wording

The v0.5.181 workflow repeated the same single assertion failure. Inspection of the exact committed test and source record showed the test was still expecting "mixed with regular tokens", whereas the record says "may mix faction tokens with regular tokens". Corrected the test to match the exact source-record phrase. All other workflow steps passed, and the structured-data validator passed its preceding checks. This remains a test-only correction; no gameplay data changed.

## 65. Shades of Tezla Faction Token lifecycle audit — v0.5.183

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.3.

### Coverage verification

Checked the general Faction Token lifecycle against the official expansion rules. The existing data accurately captures the provisions; this increment adds dedicated regression checks:

- At setup, shuffle each faction's tokens separately into two face-down piles.
- Defeating a faction enemy awards the top token from that enemy's faction pile, placed face up in the player's area.
- Unless the token states otherwise, it can only be used on the player's turn; no more than one token with the same name may be used in a turn; discard it after use.
- When a faction pile is exhausted, reshuffle only that faction's discarded tokens.
- During interaction, a token may instead be discarded for either 1 Fame or 3 Influence.
- Faction tokens can be used while knocked out, like Skill tokens.
- Each unused token is worth 1 Fame at game end.
- The optional Just Fame rule replaces faction tokens with 1 additional Fame when defeating an enemy marked with a faction icon.

Added regression assertions for all eight provisions. No gameplay data change was needed.

### Source limitation

The rulebook directs players to the Faction Token Reference Card for each token's individual ability. The supplied source set does not currently provide verified readable text for those token faces. This audit therefore covers lifecycle and reward rules only; it does not infer or invent individual token effects.

### Validation

v0.5.182 passed the full repository validation workflow. Validation of v0.5.183 is pending.

## 66. Shades of Tezla publisher FAQ completeness — v0.5.184

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.15 (FAQ). Reopened and checked against the supplied PDF text.

### Finding and correction

The existing FAQ record contained most of the printed clarifications but omitted two entries from the page:

- **Forked Lightning in PvP:** Ranged Cold Fire Attack 1 for each enemy faced, up to 3. During damage assignment, if possible, at least 1 damage must be assigned to that many different enemies, even where the damage has no effect. The FAQ gives an example involving a Hero and two Units.
- **Tovak with Shapeshift:** Cold Toughness can provide only 5 Move or Ice Attack, because it is no longer being used to block an enemy.

Added both clarifications to the official FAQ record, with keywords, and incremented that record to version 1.0.1. Added regression assertions for the attack value/cap, damage-distribution rule and Shapeshift restriction.

### Scope

These are publisher FAQ clarifications, not generalisations to unrelated cards or situations. Other FAQ entries already represented in the record were retained unchanged.

### Validation

v0.5.183 passed the full repository validation workflow. Validation of v0.5.184 is pending.

## 67. Shades of Tezla Forked Lightning PvP example fidelity — v0.5.185

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.15, FAQ. Reopened the exact page text and checked the worked example.

### Finding and correction

The v0.5.184 addition captured the general Forked Lightning PvP ruling, but summarized rather than preserving the FAQ's worked example. Expanded the rule text to retain the printed example's concrete values:

- The Hero has 4 Armor; the two Units have 3 and 5 Armor.
- After blocking, 5 Damage remains.
- The 3-Armor Unit is wounded.
- One otherwise ineffective damage is assigned to the Hero and one to the 5-Armor Unit.

Strengthened the regression assertion to protect these example values and the minimum distribution rule. No new interpretation or gameplay behaviour was introduced.

### Validation

v0.5.184 passed the full repository validation workflow. Validation of v0.5.185 is pending.

## 68. Shades of Tezla Assassination damage assignment — v0.5.186

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.3, New Enemy Token Abilities. Reopened and checked the exact supplied PDF.

### Finding and correction

The existing New Enemy Token Abilities record covered Defend, Vampiric, Ambush and Pursuit, but omitted the separately described Assassination ability. Added the rule as printed:

- If an Assassination attack is not blocked, all resulting damage must be assigned to the Hero, not a Unit.
- This includes any additional effects of the damage.
- Units may still help block the attack.

Added Assassination and damage-assignment keywords and a regression assertion covering the Hero-only assignment, additional effects and Unit-assisted blocking. This records the source rule without extending it beyond the text.

### Validation

v0.5.185 passed the full repository validation workflow. Validation of v0.5.186 is pending.

## 69. Shades of Tezla Assassination source-page and wording precision — v0.5.187

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.4, Enemy Token Abilities. Reopened the supplied PDF and checked the actual paragraph.

### Finding and correction

The v0.5.186 entry captured the damage-assignment restriction but its audit note gave the wrong printed page (p.3), and the concise rule text omitted the introductory behaviour that Assassination enemies go directly after the Hero. Corrected both:

- The enemy goes directly after the Hero.
- If its attack is not blocked, all damage, including additional effects, must be assigned to the Hero rather than a Unit.
- Units may still help block the attack.

The record's source page range now includes printed p.4 alongside the other abilities on pp.2–3. Strengthened the regression assertion to check the direct-targeting behaviour. No other ability behaviour was changed.

### Validation

v0.5.186 passed the full repository validation workflow. Validation of v0.5.187 is pending.

## 70. Shades of Tezla Elusive enemy ability coverage — v0.5.188

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.4, Enemy Token Abilities. Reopened the supplied PDF and checked the complete Elusive explanation.

### Finding and correction

The Shades enemy-ability record covered Defend, Vampiric, Assassination, Ambush and Pursuit, but omitted Elusive. Added the printed two-Armor-value procedure:

- Use the higher Armor in Ranged and Siege Attack.
- Use the lower Armor in the Attack phase only if all attacks by that enemy were successfully blocked.
- If an attack is not blocked, or the enemy is prevented from attacking, retain the higher Armor for the rest of combat.
- An attack reduced to 0 in the Block phase counts as successfully blocked.
- Armor increases and decreases apply simultaneously to both values.

Added Elusive keywords and a regression assertion for each important condition. The source section explicitly introduces these abilities as Lost Legion rules included in the Shades rulebook; the record retains that source context rather than presenting Elusive as a newly invented Shades-only mechanic.

### Validation

v0.5.187 has no associated workflow run visible yet. Validation of v0.5.188 is pending.

## 71. Shades of Tezla / Lost Legion Multiple Attacks and Cumbersome coverage — v0.5.189

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.4 and enemy reference p.14. Reopened the exact supplied PDF and checked the full “Rules from Mage Knight: The Lost Legion Expansion” section.

### Finding and correction

The printed page explicitly says that it reproduces Lost Legion rules for players who do not own that expansion. The existing enemy-ability record included Elusive and Assassination but omitted two adjacent rules:

- **Multiple Attacks:** resolve each attack separately in Block and Assign Damage, in any order; attacks cannot be combined into one block. Preventing the enemy from attacking stops all its attacks, while effects affecting an attack apply to only one attack of the player's choice. All attacks must be blocked for the enemy to count as successfully blocked. City/garrison attack bonuses are handled per attack.
- **Cumbersome:** during Block, spend Move points to reduce one Cumbersome enemy attack by 1 per Move point for the rest of the turn, affecting both Block and Assign Damage. An attack reduced to zero counts as successfully blocked.

Added both procedures, keywords and dedicated regression assertions. Expanded the record's source page list and applicability to Lost Legion because the rulebook explicitly identifies this section as Lost Legion material. Existing Shades abilities remain intact.

### Validation

v0.5.189 validation is pending. The preceding v0.5.188 workflow lookup did not return an associated run.

## 72. Shades of Tezla Unfortified and Arcane Immunity coverage — v0.5.190

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.4, Enemy Token Abilities. Reopened the supplied PDF and checked the full descriptions.

### Finding and correction

The rulebook's page 4 includes two additional abilities not represented in the enemy-ability record:

- **Unfortified:** ignore all site fortifications for that enemy.
- **Arcane Immunity:** the enemy is unaffected by non-Attack/non-Block effects regardless of source, including direct destruction, attack prevention and Armor reduction. Attacks and Blocks of any element work normally. If an effect combines Attack/Block with another effect, only the Attack/Block portion applies. Importantly, immunity protects the enemy itself, not its attacks; effects that affect an enemy attack may still affect an attack from an Arcane Immune enemy.

Added both procedures, keywords and regression assertions for the exclusions and the distinction between immunity of the enemy and effects on its attacks.

### Validation

The v0.5.189 and v0.5.188 workflow lookups returned no associated runs. Validation of v0.5.190 is pending.

## 73. Shades of Tezla optional Ambush and Pursuit variants — v0.5.191

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.3, Variant Rules. Reopened the supplied PDF and checked both variant paragraphs.

### Finding and correction

The existing enemy-ability record noted that optional Ambush and Pursuit variants exist, but did not preserve their actual setup instructions. Added both as explicitly optional variant procedures:

- **Ambush variant:** all rampaging enemies gain Ambush, except those on starting tiles.
- **Pursuit variant:** all rampaging enemies gain Pursuit with regard to the player who revealed the map tile.

Added keywords and regression assertions for both variant scopes and exclusions. The default rules remain unchanged; these procedures apply only when the relevant variant is selected.

### Validation

The v0.5.190 workflow lookup did not return an associated run. Validation of v0.5.191 is pending.

## 74. Shades of Tezla cooperative Faction Leader assault completeness — v0.5.192

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.5, Cooperative Attacks on Faction Leaders. Reopened the exact supplied PDF and compared the cooperative procedure with the structured rule.

### Finding and correction

The existing Faction Leader record described agreement, adjacency, movement into the leader's space, independent combat and marker timing, but omitted several explicit conditions inherited from cooperative city assaults:

- Players agree both to the assault and the proposed distribution of enemies.
- All participants except the active player forfeit their next turn.
- Participants move into the leader's space before their combat and may not make other movement.
- All participants suffer the Faction Leader's attacks normally.

Expanded the cooperative procedure to include these details while retaining the existing rules for individual targeting, turn order, leader-marker timing and who occupies the space if the leader is defeated. Added a regression assertion for the omitted conditions.

### Validation

The v0.5.191 workflow lookup returned no associated run. Validation of v0.5.192 is pending.

## 75. Shades of Tezla Faction Leader attack selection — v0.5.193

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.5, Blocking a Faction Leader. Reopened the exact supplied PDF and checked the paragraph describing the leader's attacks.

### Finding and correction

The Faction Leader record already said that attack values depend on the current level, and that the leader's attacks are blocked and assigned as for other enemies. It did not explicitly tell the player how to determine which attack or attacks are used in a combat. The rulebook states that the attack(s) used are shown by the position of the leader's level marker.

Added this explicit lookup instruction and a regression assertion. No attack values were copied into the data; those remain printed on the physical Faction Leader token and are selected using its marker position.

### Validation

The v0.5.192 workflow lookup returned no associated run. Validation of v0.5.193 is pending.


## 76. Shades of Tezla Pursuit variant starting-tile exception — v0.5.196

**Primary source:** *Mage Knight: Shades of Tezla Expansion Rulebook*, printed p.3, Variant Rules. Reopened the exact supplied PDF and checked the Pursuit Variant paragraph.

### Finding and correction

The v0.5.191 Pursuit variant summary omitted an explicit exception that was present in the source. The official instruction is that all rampaging enemies gain Pursuit **except those on the starting tiles**, and Pursuit is with regard to the player who revealed the map tile. Corrected the structured rule text to preserve both the starting-tile exclusion and the pursued-player condition.

Strengthened the regression assertion so it now independently requires the starting-tile exception phrase as well as the player-who-revealed-the-tile condition. The Ambush variant already contained its corresponding starting-tile exclusion and was left unchanged. This is a source-fidelity correction to the optional variant only; default Pursuit rules are unchanged.

### Validation

Validation of v0.5.196 is pending. The latest v0.5.193 audit entry recorded no associated workflow run; the repository's currently published source checkpoint was v0.5.195 when this increment began.


## 77. Lost Legion map features and site-reference cross-check — v0.5.212

**Primary source:** *Mage Knight: The Lost Legion Expansion Rulebook*, printed pp.4–5. The official rulebook's map-feature text and reproduced Refugee Camp / Deep Mines / Maze-Labyrinth descriptions were checked against the structured expansion rules and the app's Reference Cards.

### Finding and correction

The structured **Walls** record described movement that does not provoke rampaging enemies across a wall, but did not preserve the rulebook's explicit statement that rampaging enemies never assault a Hero across a wall. The app's Walls Reference Card already contained this rule in parentheses. Added the explicit sentence to the searchable Walls rule record and a regression assertion so the Rules and Reference views remain consistent.

The **Maze/Labyrinth** record included the printed 2 Fame contribution toward Greatest Adventurer. That is a title-scoring rule, not a solo reward. Clarified the record that this scoring note applies to non-solo title scoring; solo scenarios do not award titles.

### Cross-checks completed

- **Walls:** normal movement across a wall costs 1 additional Move point, unaffected by terrain discounts; direct movement effects and Space Bending ignore the cost; walls affect fortification; rampaging enemies cannot assault across walls; Volkare ignores map features.
- **Maze and Labyrinth:** one ready, unwounded Unit at most may accompany the Hero; other Units cannot be used during the action; the Hero pays a separate 2, 4 or 6 Move cost (unused Movement-phase points cannot be carried over); the Maze uses a tan enemy and the Labyrinth a red Draconum; the token is discarded whether defeated or not; rewards depend on Move paid; each path can be conquered only once. The app's individual Reference Cards retain the distinct Maze and Labyrinth reward details, including the Labyrinth's additional Advanced Action.
- **Deep Mines:** the player chooses from the crystal colours depicted on the specific mine; the official sequence requires this choice before combat rewards and Level Up.
- **Refugee Camp:** normal interaction and Reputation rules apply; village-recruitable Units cost normally, Units requiring a keep, mage tower or monastery cost 1 more, and city-only Units cost 3 more; choose the cheapest applicable option when a Unit has multiple site symbols.

No further discrepancy was found in these four map-feature procedures during this increment.

### Source limitation retained

The supplied City_Reference_Cards.pdf contains the four City garrison tables and is distinct from the Site Description cards. The Site Description cards have now been checked physically by the project owner, who confirms that their content matches the application's existing Reference > Map Icons entries. The Map Icons entries are therefore accepted as the verified transcription of the physical Site Description cards. There is no outstanding card-set source requirement and no further card transcription is required. Future audit work should focus on checking the rules represented in Map Icons against the official rulebooks and applicable expansion rules, rather than seeking another copy of the card set.

### Validation

Added regression assertions for the Walls rule, consistency with the Walls Reference Card, and solo applicability of Maze/Labyrinth title scoring. Automated validation for v0.5.212 is pending.


## 78. Maze/Labyrinth timing and re-entry clarifications — v0.5.214

**Primary source:** *The Lost Legion Expansion Rulebook*, printed p.4. **Secondary cross-check:** *Mage Knight Compendium of Q&A — 9 December 2026*, Movement (printed p.7), Combat (printed p.11), and Miscellaneous (printed p.35).

### Findings

The official Lost Legion rule text already makes the key distinction that unused Move from the Movement phase cannot pay the Maze/Labyrinth path cost. The Q&A compendium adds useful timing detail: Move generated during the Action phase to pay the path cost can leave an excess that carries into Combat when the effect permits; Heal points generated during the Movement phase remain available while moving through the site, but any unspent Heal is lost when Combat begins.

The Q&A compendium also makes two entry restrictions explicit: the Hero must be standing on the site (being adjacent is insufficient), and a Hero cannot enter a Maze/Labyrinth already marked with one of their Shield tokens. The official expansion text says a player cannot successfully conquer the same site twice; the compendium supplies the practical entry interpretation.

### Changes made

- Added the three timing/entry clarifications to the structured Maze/Labyrinth rule record, each explicitly labelled as a **secondary community Q&A clarification**, and linked the Q&A source as supporting material rather than replacing the official Lost Legion source.
- Added the same labelled note to both Maze and Labyrinth Reference Cards.
- Added regression assertions for the standing-on-site requirement, Shield-token re-entry restriction, Action-phase Move carry-over, Heal timing, and the secondary-source label.

### Authority note

The Q&A compendium is registered as a community reference (authority: community_reference; status: secondary_only). These clarifications are not presented as new official errata. Where a table prefers to follow only the printed official rules, the official Lost Legion rulebook remains primary.

### Validation

Automated validation for v0.5.214 is pending.


## 79. Solo scenario map setup and tile-selection clarifications — v0.5.215

**Primary source:** Mage Knight Ultimate Edition Rulebook, printed p.19 (Solo Conquest); Mage Knight: The Apocalypse Dragon Rulebook, printed p.23 (First Reconnaissance Solo). **Secondary cross-check:** Mage Knight Compendium of Q&A — 9 December 2026, Setup S1–S5, printed p.3.

### Findings

The source comparison exposed a documentation gap in the solo scenario data: it listed scenario Countryside tile totals but did not state how initial revealed map tiles count toward those totals, nor did it preserve the general tile-pool and ordering clarifications.

For Solo Conquest, the Q&A explains that the Wedge layout begins with the Portal and two already-revealed Countryside tiles. Those two tiles count toward the scenario's seven Countryside tiles, leaving five to explore. It also clarifies that a scenario's stated Countryside count is a random draw from the full eligible tile pool, not a range of tile numbers.

The Q&A identifies First Reconnaissance as the sole exception to the normal shuffled Countryside stack: its tiles are arranged in ascending number order. The Apocalypse Dragon solo summary on p.23 explicitly confirms this for First Reconnaissance Solo. Initial revealed tile positions are chosen before revealing the tiles.

### Changes made

- Added shared, source-labelled map setup clarifications to the official solo scenario catalogue.
- Added the First Reconnaissance ascending tile-order instruction to the structured solo scenario.
- Added Solo Conquest's initial two revealed Countryside tiles and five remaining Countryside tiles to explore.
- Added regression assertions for tile-count interpretation, tile-pool selection, the First Reconnaissance exception and the Solo Conquest initial layout.
- Expanded the base-game solo research note with the Q&A cross-check.

### Authority note

The Q&A compendium remains registered as a community reference, secondary only. It clarifies setup interpretation but does not supersede the official scenario setup. The First Reconnaissance ordering is independently stated in the official Apocalypse Dragon rulebook.

### Validation

Automated validation passed in GitHub Actions run 877 on commit `d5707830c0264cd5ffa64e99eeee7eb5a7405ddf`. The latest v0.5.215 GitHub Pages deployment workflow (run 1200) is still in progress.


## 80. Site Description card source verification — v0.5.216

**Source:** Physical Site Description cards checked by the project owner; existing application Reference > Map Icons content.

### Finding

The project owner has checked the physical Site Description cards and confirmed that all card data is already represented in the application's Reference > Map Icons section. The earlier audit note describing the complete card set as an outstanding source requirement was incorrect and has been withdrawn.

### Audit decision

- Treat the existing Map Icons entries as the verified transcription of the physical Site Description cards.
- Do not request further card scans or transcription work.
- Treat `City_Reference_Cards.pdf` separately: it contains the four City garrison reference tables, not the Site Description card set.
- Continue checking the Map Icons rules against official rulebooks and expansion sources for accuracy, without treating the card inventory itself as incomplete.

### Status

**Closed — no missing Site Description card data identified.** This closes the source-collection item; it does not imply that every site rule has completed its full rules-accuracy audit.


## 81. Solo Conquest City Leader scoring ambiguity — v0.5.217

**Primary source:** Mage Knight Ultimate Edition Rulebook, printed p.19 (Solo Conquest scoring). **Secondary source:** Mage Knight Compendium of Q&A — 9 December 2026, O31, printed p.40. O31 is explicitly an open question, not an official ruling or erratum.

### Finding

The official Solo Conquest scoring paragraph enumerates the scenario-specific score bonuses but does not explicitly mention City Leader victory points. The scoring card places City Leader points under the broader heading “Conquest Scenarios”. The Q&A compendium's O31 records both resulting interpretations: some players include the points because Solo Conquest is a Conquest scenario; others omit them because the Solo Conquest scoring paragraph does not say to award them. The entry does not settle the question.

### Changes made

- Removed the definitive `cooperative_city_leader_bonus_solo: false` flag from the shared scoring reference because the primary text does not establish that exclusion conclusively.
- Added a structured `unresolved_open_question` record to the scoring reference and Solo Conquest scenario data, retaining the two interpretations and citing O31 as secondary material.
- Added regression assertions that prevent the ambiguity being represented as a settled exclusion or silently hard-coded into Solo Conquest scoring.
- No scoring-calculator behaviour was changed; the current calculator does not automatically apply a City Leader bonus to Solo Conquest. This remains an explicit table-level choice pending authoritative clarification.

### Authority note

The official rulebook remains primary: use its explicitly listed Solo Conquest bonuses as the certain baseline. O31 is a useful record of a community disagreement, not a new official rule. Do not present either interpretation as an official correction.

### Validation

Pending for v0.5.217.


## 82. Shades of Tezla solo scenario end conditions and scoring — v0.5.218

**Primary source:** *Mage Knight Board Game: Shades of Tezla Expansion Rulebook*, printed pp.6–7, 9–11 and 12–13. No community Q&A material was used to establish this checkpoint.

### Finding

A direct check of all four Shades of Tezla solo scenarios confirms the structured end conditions, victory objectives and scenario-specific scoring values against the official rulebook. The audit preserves the distinction between the trigger for the final turn, the success condition and the score awarded after play. The Lost Relic rule's immediate end if the Round ends during its final-turn sequence is explicitly retained.

### Changes made

- Added official-source audit metadata to all four scenario records in `data/scenarios/shades-of-tezla-solo.json`, including authority, printed pages and the dimensions verified.
- Added a scenario-by-scenario end/scoring comparison to `research/sources/shades-of-tezla-solo-detailed.md`.
- Added regression assertions for source status/pages, Fame/Achievements/no-titles baselines, each scenario-specific bonus, and the Lost Relic final-turn exception.
- No scoring-calculator behaviour or gameplay flow was changed.

### Authority note

All findings in this checkpoint are transcribed from the official Shades of Tezla rulebook. Community references remain secondary and were not needed here. The audit verifies end/scoring dimensions; it does not claim that every setup and site procedure in the four scenarios has completed a full audit.

### Validation

Pending for v0.5.218.


## 83. Apocalypse Dragon solo scenario end conditions and scoring — v0.5.219

**Primary source:** *Mage Knight: The Apocalypse Dragon Rulebook*, printed pp.23–25, 28, 30–32, 34, 38 and 40–42. No community Q&A was used to establish this checkpoint.

### Findings

The eight dedicated solo scenario records and the First Reconnaissance solo source override were checked for scenario-end triggers, victory tests and scoring. The audit confirms that an end trigger and a victory condition are not interchangeable: For the Council ends on a fixed Day boundary but success depends on Reputation; Against the Apocalypse requires two simultaneous objectives; and The Fractured Lands intentionally has no definitive goal.

The Solo Conquest Challenge uses the base Solo Conquest rules except where the expansion specifies otherwise. It therefore inherits the base scenario's two-city end trigger and ordinary Solo Conquest scoring schedule, then adds its Hero-specific victory objectives and scoring substitutions. The earlier research note incorrectly described its end as the end of the second Day; that has been corrected. The inherited City Leader bonus question remains unresolved under the base-game checkpoint 81 treatment.

### Changes made

- Added official-source audit metadata and printed page references to all eight dedicated solo scenarios and the First Reconnaissance override in `data/scenarios/apocalypse-dragon-solo.json`.
- Made The Fractured Lands' lack of a separate victory condition explicit in structured data, consistent with the official overview's “without the pressure of a definitive goal” description.
- Corrected Solo Conquest Challenge's end trigger to inherit the base Solo Conquest end condition, and marked its standard score schedule as inherited rather than duplicating or silently omitting it.
- Expanded `research/sources/apocalypse-dragon-solo-scenarios.md` with the source-checked distinctions and corrected the Solo Conquest Challenge summary.
- Added regression assertions for official source/page metadata, key scenario bonuses, the For the Council Reputation test, both Against the Apocalypse objectives, open-ended Fractured Lands, and inherited Solo Conquest Challenge rules.
- No gameplay calculator behaviour was changed.

### Authority note

The official Apocalypse Dragon rulebook is primary for this checkpoint. The Apocalypse Dragon Campaign Book may impose campaign-specific star thresholds and carry-over conditions; those remain separate from ordinary scenario scoring. The community Q&A compendium does not override the rulebook and was not needed for these findings. The City Leader question remains a secondary-source open question inherited from Solo Conquest, not a new ruling.

### Validation

Pending for v0.5.219.


## 84. Lost Legion Volkare solo scenario end conditions and scoring — v0.5.220

**Primary source:** *Mage Knight: The Lost Legion Expansion*, printed pp.14–16 (Volkare's Return — Epic and Blitz) and pp.17–19 (Volkare's Quest); shared Volkare combat rules pp.6–8. Community Q&A was not used to establish this checkpoint.

### Findings

All three dedicated Volkare solo scenarios were checked against the official Lost Legion rulebook. Return — Epic loses if Volkare reaches the unconquered city, takes the conquered city after two undefended attacks, or the sixth Round ends before his army is destroyed; victory requires destroying the entire army. Return — Blitz inherits the same rules but its Round-limit loss occurs at the end of Round 4. Quest loses when Volkare enters the portal and performs another move, and is won by destroying his entire army.

Scoring is scenario-specific. Return awards 20 points if the city is conquered; Quest awards 5 per conquered city and explicitly says city conquest is not its objective. Both use the lowest Fame as base, best result in each Achievement category, no titles, and a Volkare defeat subtotal of the Combat Level bonus plus 2 per remaining deck card, multiplied by Race Level. The ordered Race Level mapping is recorded explicitly as Fair 1, Tight 1.5 and Thrilling 2.

### Changes made

- Added official-source audit metadata and printed page references to all three records in `data/scenarios/volkare-solo.json`.
- Added explicit victory-condition statements and the optional final-turn-after-victory note.
- Replaced the ambiguous Race Level multiplier prose with an explicit Fair/Tight/Thrilling mapping.
- Marked all Volkare scores as standalone scenario scoring, with no campaign modifier applied.
- Made Return Blitz's inheritance explicit while preserving its four-Round loss trigger and inherited Epic score formula.
- Kept Quest's +5-per-city bonus separate from Return's +20 city bonus and explicitly marked city conquest as not being Quest's objective.
- Expanded `research/sources/volkare-solo-engine.md` and added regression assertions for source pages, scoring, multipliers, end conditions, Blitz inheritance and campaign separation.
- No Volkare engine or scoring-calculator behaviour was changed.

### Authority note

The official Lost Legion rulebook is primary. The optional Adjusting Volkare's Level rule on printed p.12 changes difficulty and is not a campaign scoring rule. Campaign star thresholds and carry-over rules from other campaign systems remain separate and are not applied to these standalone scenarios. Community Q&A remains secondary and was not needed for these findings.

### Validation

Pending for v0.5.220.


## 85. Lost Legion solo variants and Volkare deck exhaustion — v0.5.221

**Primary source:** *Mage Knight: The Lost Legion Expansion*, printed p.12 (Control Over the Offers (Solo); Adjusting Volkare's Level), p.15 (Volkare's Return Frenzy / out of Cards) and p.19 (Volkare's Quest deck handling). Community Q&A was not used to establish this checkpoint.

### Findings

**Control Over the Offers (Solo)** is a recommended optional variant, not a default solo rule. At each Round end, remove the bottom-most card from each offer as usual; optionally also remove the middle card from one or both offers. Decide before revealing replacement cards. If the additional removal is forgotten, remove only the bottom-most cards. This produces two to four replaced cards total.

**Adjusting Volkare's Level** is another optional variant for solo and cooperative games against Volkare. At the end of each Round, the players may unanimously adjust his level up or down by up to the number of real players, then adjust his army to match. The adjustment is allowed only before the first real fight, before Volkare's troops are revealed. In solo play the limit is one level per Round. Without opting into the variant, use the scenario's chosen level unchanged.

**Deck exhaustion is scenario-specific.** In Volkare's Return — Epic, once the deck is empty, do not reshuffle; each subsequent turn behaves as a Spell, moving/attacking twice, using blue for direction and rerolling no die. Blitz inherits this rule. In Volkare's Quest, the deck is also never reshuffled and cards continue to be revealed across Rounds, but the Quest text does not define a Frenzy substitute for an empty deck. Its note expects the deck to contain enough cards for Volkare to reach the portal and make his final move. The app must not apply Return's Frenzy rule to Quest by assumption.

### Changes made

- Added searchable optional_variant rule records for Control Over the Offers (Solo) and Adjusting Volkare's Level, both sourced to printed p.12.
- Added both records to the rules catalogue.
- Added structured deck-exhaustion data to Return Epic (Frenzy), Return Blitz (inheritance), and Quest (no source-specified fallback; sufficient-deck expectation).
- Added regression tests for the optional nature and exact limits/timing of both variants, plus the three scenario deck-exhaustion distinctions.
- Expanded research/sources/volkare-solo-engine.md with the source findings and implementation boundary.
- No gameplay automation or Volkare engine behaviour changed.

### Authority note

All rules above are taken from the official Lost Legion rulebook. Community Q&A remains secondary and was not used. Optional variants are not silently applied as defaults.


## 86. Lost Legion Volkare setup and Wound effects — v0.5.222

**Primary source:** *Mage Knight: The Lost Legion Expansion*, printed pp.14–16 (Return — Epic/Blitz) and pp.18–19 (Quest). Community Q&A was not used to establish this checkpoint.

### Verified setup rules

All three Volkare solo scenarios use 16 Basic Action cards from a Hero not in play, the four interactive Spells removed from the Spell deck, and the scenario/Race Level-specific Wound cards. Shuffle thoroughly so Wounds and Spells do not group together. No deck reshuffle is used.

| Scenario | Wounds Fair / Tight / Thrilling | Total deck Fair / Tight / Thrilling |
|---|---|---|
| Return — Epic | 18 / 15 / 12 | 38 / 35 / 32 |
| Return — Blitz | 16 / 13 / 10 | 36 / 33 / 30 |
| Quest | 20 / 16 / 12 | 40 / 36 / 32 |

The first N Unit-offer slots are marked with crystals of different basic colours (the actual colours do not matter). At each Round's offer setup, the first Units dealt occupy marked slots. Units added during the Round, including Bond of Loyalty and White City interaction additions, do not enter marked slots. A removed Unit leaves its marked slot empty until the next Round's offer refresh. Volkare's Camp is not a Core tile for Elite Unit dealing.

Return uses **indecisive** marked slots; Quest uses **fearful** slots. Solo counts are Fair 1, Tight 2 and Thrilling 3.

### Wound-card difference

A Wound card causes Volkare to make camp/rest and roll his mana die. If the rolled colour matches a marked slot that contains a Unit, remove that Unit from the game until the next Round.

- **Return — Epic and Blitz:** Add one grey enemy token if and only if a Unit was actually removed. The grey token is independent of the removed Unit's type. No matching occupied slot means no Unit removal and no grey token.
- **Quest:** Remove the matching Unit if present, but never add an enemy token.

This checkpoint corrected the previous Return summary, which could be read as adding a grey token on every Wound card even when no matching occupied slot existed.

### Changes and tests

- Added common deck composition and shared marked Unit-offer slot rules to data/scenarios/volkare-solo.json.
- Added exact deck component counts and totals for every scenario/Race Level.
- Added explicit indecisive/fearful slot distinctions, marked-slot refill timing and mid-Round Unit exclusions.
- Made Return's grey enemy addition conditional on actual Unit removal; preserved Quest's no-token rule.
- Added official source audit metadata and regression tests for deck totals, slot counts/types, conditional Wound effects and Blitz inheritance.
- No opponent-engine behaviour changed.

Community Q&A remains secondary; no community clarification was required for this checkpoint.


**Audit refinement:** Return — Blitz inherits Epic's deck component types and common Unit-offer/Wound procedure, but its Wound-card quantity is scenario-specific. The p.16 Blitz table gives 16 / 13 / 10 Wounds (Fair / Tight / Thrilling), yielding 36 / 33 / 30 total cards. The Blitz data now explicitly overrides Epic's Wound counts rather than inheriting the Epic deck size.


## 87. General Volkare combat — v0.5.223

**Primary source:** *Mage Knight: The Lost Legion Expansion*, printed pp.6–8. Community Q&A was not used to establish this checkpoint.

- Volkare himself cannot be targeted by player attacks; player Ranged, Siege and Attack effects target his troops. Defeat requires eliminating all troops. If all are eliminated in Ranged and Siege, Volkare is defeated immediately.
- Volkare's troops are not fortified by default. They are fortified when he is at a fortified site or the assaulting player attacks across a wall.
- Roll Volkare's mana die before combat. His personal attack is always Brutal and has Assassination; its element, strength and other abilities depend on the roll. Damage from it cannot be assigned to Units.
- Arcane Immunity protects Volkare from special effects that would destroy him, prevent him attacking or otherwise affect him.
- When a player assaults Volkare, the assaulting player's provoked rampaging enemies join the battle but are kept separate and do not determine Volkare's defeat. If Volkare survives, the attacker returns to the original space for free and resolves forced withdrawal if unsafe. If Volkare is defeated, his figure is removed and the attacker moves into his space. This assault does not cost Reputation.
- When Volkare attacks a Hero, he ignores terrain, walls and site fortifications and does not provoke rampaging enemies. The Hero may take their full turn in advance, flip their Round Order token, resolve End of Turn and skip their next turn. If they decline, they cannot use their normal mana die or once-per-turn skills and do not resolve End of Turn. A Hero whose token is already face down cannot take the advance-turn option.
- Scenario rules still determine when the encounter occurs and what fleeing or surviving means. Cooperative assault and defense have additional multiplayer rules on pp.7–8.

Changes: detailed shared combat structure and separate assault/defense records in data/scenarios/volkare-solo.json; searchable combat-versus-volkare entry and catalogue index; regression tests. No combat engine behaviour changed.


## 88. Cooperative Volkare combat — v0.5.224

Official Lost Legion printed pp.7–8 audited. Cooperative assault requires agreement, adjacent participants, class-based enemy distribution (elite white/red; common gray/green), separate random dealing, independent fights in Round Order, one shared Volkare attack roll, and collective defeat only when every participant clears their portion. A player clearing their own portion in Ranged/Siege ends their combat before Volkare attacks them even if others are still fighting. Rampaging enemies and fortification are handled per participant.

Cooperative defense requires agreement or fails; uses the same enemy distribution, but no movement or fortification effects apply. Players with no assigned enemies do not participate. The full-turn-in-advance option is unavailable to a player with a face-down Round Order token or no non-Wound cards.

Simultaneous planning covers shared Source-die allocation, dice retained until end of turn, reverting limits around random/new information, Summoning declarations before reveal, and narration in Round Order. Structured data, searchable reference and regression tests added. No engine behaviour changed.


## 89. Cooperative Skills and multiplayer coordination — v0.5.225

Official Lost Legion printed pp.6 and 9 audited. Cooperative Skills replace competitive interactive Skills in cooperative/solo games. The owner initiates and receives the primary benefit; another player may use the secondary effect in cooperative play, while the owner uses it on their next turn in solo. Secondary effects expire before the owner's next turn or at Round end.

Out-of-turn effects can be played between turns, including in reaction to another player's action, but not during effect resolution, End of Turn, before Tactic selection completes or after the player's final Round turn. Outside their turn, players cannot take other actions or turn crystals into mana.

Full attendance is optional in defence/cooperative defence and mandatory in cooperative assault. It requires a face-up Round Order token and at least one non-Wound card. Full and partial attendance have different permitted resources; no free movement, map reveal or unrelated action is allowed.

During End of Round/Game, PvP combat and cooperative assaults are prohibited. Competitive Skills and interactive Spells cannot affect other players; only owner-benefiting components apply. These restrictions are limited to that timing window.

Structured rules, searchable references and regression tests added. No engine behaviour changed.


## 90. Lost Legion scenario-specific overrides — v0.5.226

Official Lost Legion printed pp.14–19 audited. Return Epic's city phases and plunder/defense outcome thresholds override generic cooperative-combat outcomes. Return Blitz inherits Epic's city and combat procedures but shortens the scenario to four Rounds, uses its own difficulty tables and applies Blitz Conquest starting/progression rules. Quest overrides the Return wound consequence, assault aftermath and movement/portal rules; it also defines its own slow-down threshold and partial-kill carry window. Quest does not specify a deck-exhaustion Frenzy substitute.

Structured scenario overrides, searchable references, catalogue entries and regression tests added. No engine behaviour changed. Site Description cards remain closed and verified.


## 91. Lost Legion optional variants and competitive camp — v0.5.227

Official Lost Legion printed pp.11–12 audited. Added the optional any-format stationary Volkare's Camp in Place of a City variant, its setup alternatives, city-like assault/recruitment/pursuit/scoring benefits, and distinction from Return/Quest. Added secondary Compendium clarifications for token reveal, single occupancy and no variant-granted extra Source die/Unit. Also indexed More Players and competitive Slowing Down the Leader (Magic Seals, Envy and Pity, Ghostly Attacks). Earlier Adjusting Volkare's Level and Control Over the Offers audits remain in place.

Structured records, catalogue entries, research notes and regression tests updated. No engine behaviour changed. Site Description cards remain closed and verified.


## 92. Ghostly Attacks and competitive camp guidance assessment — v0.5.228

Official Lost Legion printed pp.12–13 audited. Ghostly Attacks is now fully structured: preparation, safe level comparison, tan/Draconum/both thresholds, first-level-up protection, ordinal examples, reveal/replenishment timing, Round Order timing, Volkare-equivalent attendance limits, three combat phases, enemy disappearance and no-reward outcome. The rulebook's “Etc.” after the second/third level-up examples is preserved as an explicit source boundary; no further ordinal progression is invented. The Compendium was cross-checked and yielded no dedicated Ghostly Attacks clarification.

Volkare's Camp in Place of a City is an optional variant for scenarios without Volkare and with an unconquered enemy city; it is not a standalone scenario and must not be applied to Return/Quest or other Volkare scenarios. Recommendation for a future UX iteration: add a compact “Optional variants” guidance row or expandable note to compatible base-scenario selector details, linking to the searchable rule reference and stating the compatibility restriction. Do not add a new scenario entry or alter the selector in this checkpoint; no UX change made.


## 93. Optional Volkare camp selector guidance — v0.5.229

Implemented the approved discoverability recommendation as a collapsed, contextual note on the Solo Conquest setup selector only. The note explains that the camp replaces an unconquered enemy city only in a scenario without Volkare, identifies the stationary/city-like rules and warns against importing Return/Quest procedures. Source link text identifies Lost Legion printed p.11 and the searchable Reference rules topic. No new scenario was created, no default setup changed and no other scenario selector was modified. Regression coverage verifies the variant appears only on Solo Conquest selector metadata and retains the compatibility restriction.


## 94. Rules Reference completion pass — solo indexing, authority labels and Shades of Tezla source audit (v0.5.341)

**Scope:** Rules catalogue discoverability, authority presentation, related-rule navigation and a source-level completeness check of the general Shades of Tezla rules. This is a focused completion increment, not a declaration that the entire rules reference is complete.

### Catalogue corrections

Added the eight solo-scope rule records that already existed in structured data but were not discoverable from the Rules catalogue:

- Forced Withdrawal (Ultimate Edition, printed pp.7 and 11).
- Greatest Quester (Apocalypse Dragon, p.43).
- The Apocalypse Dragon in Place of a City (p.43).
- Randomized Levels of Dragon Heads (p.43).
- Alternatives When Gaining a Random Mana Crystal (p.45).
- Mage Knight in a City (pp.43–44).
- Individual Quest Card FAQ (p.47).
- General Apocalypse Dragon FAQ (pp.46–47).

Player versus Player Combat remains intentionally unindexed because this application is solo-only. No multiplayer rules were removed from the underlying source records.

### Shades of Tezla general-rule source audit

The supplied official Shades of Tezla rulebook was checked directly, printed pp.2–5:

- **p.2:** faction sorting and random-faction selection, faction-pile exhaustion, faction variants, and Defend, Vampiric and Ambush procedures.
- **p.3:** Pursuit movement, legal attack conditions, pursuit token flip/recovery, optional Ambush and Pursuit variants, faction-token use/exchange/recycling/Knock Out/final scoring, and the optional Just Fame rule.
- **p.4:** reprinted Lost Legion multiple-attack and enemy ability procedures, plus Hidden Valley, Graveyard and Necropolis movement and Day/Night rules.
- **p.5:** Faction Leader setup, level-dependent Armor/Attacks, attack and block procedure, post-combat level movement, Fame, faction-token exclusion and cooperative assault.

The existing Shades records cover these general-rule topics. Lost Legion records provide the shared enemy abilities reprinted on Shades p.4. The individual faction-token abilities remain on the physical faction-token reference card; the application points users to that component rather than inventing or paraphrasing token-face effects. Scenario-specific setup remains in the four official Shades solo scenario records. No unsupported rules were added.

### Rules Reference usability and source authority

- Added catalogue links for the eight solo-scope orphan records.
- Added visible authority labels to distinguish official rules, publisher FAQs, official variants and community Q&A secondary material.
- Source notes now show printed page provenance and explicitly state that the community Compendium is unofficial, secondary and does not cover Apocalypse Dragon.
- Added expandable-record cross-links using existing related-rule IDs; no duplicate rule content was created.
- Corrected the Rules filter so integrated Ultimate Edition core rules remain visible when a player selects an expansion on its own, including Apocalypse Dragon. This restores the intended inherited-core behaviour already asserted by the repository tests.
- Corrected two stale test expectations for Apocalypse Dragon solo source pages after checking the supplied rulebook: Against the Horsemen uses printed pp.28–30; Against the Dragon's shared and solo procedures span pp.31–37.
- Added regression assertions for the new catalogue links, related-rule integrity, solo-only PvP exclusion and the principal Shades source sections.

### Documentation and validation boundary

The source register and README were updated to reflect the current structured reference count and the remaining coverage boundary. The Rules catalogue remains marked partial: indexing the known orphan records and verifying Shades general rules does not close every base-game, expansion, site-card, card-interaction or scenario-specific audit question.

No gameplay rules engine, tracker behaviour, scenario setup or scoring logic was changed.

**Validation:** repository-side automated checks are added/updated in `tests/validate-data.mjs`. They must be run by the repository's Node/GitHub Actions workflow before this increment is considered validated. No browser/mobile playtest or deployment is claimed.
