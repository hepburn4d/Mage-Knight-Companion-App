# Research Source Register

**Project scope:** Mage Knight official solo content only. No fan-made scenarios, modes, variants, or rules are candidates for inclusion.
**Purpose:** Track provenance, authority, coverage, and gaps before application data is authored.

## Authority model

1. Official rulebooks and scenario/campaign books are authoritative for their own content.
2. Official publisher clarifications/errata, where available, are authoritative supplements.
3. The community Q&A compendium is a secondary cross-check only. It explicitly states that it presupposes Lost Legion updates and does not cover Apocalypse Dragon; it is not an authority and may include interpretation.
4. Player aids, reference summaries, flowcharts, spreadsheets and community-created scenario books are discovery aids only. They must not supply rules unless verified against an official source.
5. The uploaded Excel workbook has separate BASE GAME and FAN MADE sheets. Only the BASE GAME sheet may be used as a discovery checklist; the FAN MADE sheet is excluded.

## Sources currently supplied

| Source | Classification | Intended use | Limitations / notes |
|---|---|---|---|
| `Mage Knight Board Game: Ultimate Edition Rulebook` (official online PDF) | Official integrated rulebook, September 2018 | Canonical core rules for base game, Lost Legion, Krang and Shades of Tezla; Dummy Player, progression, scenario book | Primary core source. Apocalypse Dragon is separate and later; use its rulebook for its own additions. |
| `MK_rulebook_EN.pdf` | Official original base-game rulebook (2011) | Historical cross-check and original walkthrough/scenario wording | Superseded for integrated core rules by Ultimate Edition where they differ. |
| `Mage Knight: Shades of Tezla Expansion Rulebook` (official publisher PDF) | Official expansion rulebook, 2015 | Faction enemy tokens, new enemy abilities, faction tokens, location tiles, Faction Leaders and four solo scenarios | Publisher-hosted PDF verified at MageKnight.net; general rules pp.2–5 and solo scenarios pp.6–13. |
| `Mage-Knight-The-Apocalypse-Dragon---Rulebook-WEB.pdf` | Official Apocalypse Dragon rulebook | Expansion rules, Proxy Player, campaign higher-level setup the optional Multiple Dummy Players variant and the printed publisher FAQ, official solo scenarios and variants | Primary source. 48-page PDF; contents identify solo scenario sections through p.41 and Proxy Player p.16–19. |
| `Mage_Knight--Compendium_of_QA--9_December_2026.pdf` | Unofficial community Q&A compendium | Secondary cross-check for rules questions and known clarifications | Explicitly presupposes Lost Legion changes and says it does not cover Apocalypse Dragon. Do not treat as official. |
| `Mage_Knight_-_Solo_Progress_Checklist___Score_Tracker.xlsx` | Community checklist / score tracker | Discover candidate scenario names and hero coverage | BASE GAME sheet only for discovery. FAN MADE sheet explicitly excluded. Not an authority. |
| `Mage_Knight-Solo_Flowchart_Rules.drawio.pdf` | Unverified player aid / flowchart | UX inspiration and navigation comparison | Verify every rule against official rulebooks before use. |
| `Mage_Knight_Rules_Summary_(5.3.16).pdf` | Unverified rules summary | Search aid and cross-check | Date suggests an older summary; not authoritative. |
| `mage_knight_player_aid_v2.8.pdf` | Unverified player aid | UX and quick-reference inspiration | Verify all rules. |
| `MK_PlayerAid.pdf` | Unverified player aid | UX and quick-reference inspiration | Verify all rules. |
| `MK_Reference_v3.pdf` | Unverified reference aid | Discovery and terminology cross-check | Not authoritative. |
| `MK_individual_reference.pdf` | Unverified reference aid | Discovery and terminology cross-check | Not authoritative. |
| `City_Reference_Cards.pdf` | Component/reference cards; provenance to verify | City/site reference data and visual identification | Check provenance and rights before reuse. |
| `Mage-Kinght-Dummy-Player.txt` | Unverified text reference | Discover Dummy Player implementation details | Check against base rulebook and official expansions. |
| `Mage-Knight-Tracker.txt` | Unverified text reference | Discover existing tracker concepts | Not authoritative. |
| `SOLO_SCENARIO_BOOK2.pdf` | Community-created solo scenario book | Excluded from product content; may only help identify what must be verified independently | Contains fan-made material. No fan-made scenarios/modes/rules will be imported. |
| `assets/manifest.json` | Asset library inventory and rights policy | Asset taxonomy, provenance metadata, licensing status and original UI icon backlog | Inventory foundation only; no third-party game artwork reused. |
| `fame_reputation_board_photo` (registered in `data/references/sources.json`) | Photograph of physical Fame and Reputation board | Visual cross-check for printed Fame row starts and Reputation spaces | Not an authority by itself; transcribed values require owner-board confirmation. |
| `data/rules/catalog.json` | Searchable official rules topic index | Core rules, solo systems, expansion rules, solo scenarios and campaigns | Index only; full rule records will be authored from primary sources with printed-page provenance. |
| `data/heroes/catalog.json` | Structured official Hero and product package catalogue | Eight playable Heroes and expansion / Ultimate Edition inclusion model | Krang standalone rulebook not supplied; hero identity cross-referenced to Ultimate Edition. |
| `data/references/sources.json` | Structured source provenance registry | Authority classes, editions, file names, URLs, coverage and source IDs | Canonical source ID registry used by structured data. |
| `research/sources/volkare-solo-engine.md` | Detailed project transcription of official Lost Legion solo opponent rules | Volkare's Return Epic/Blitz, Volkare's Quest, opponent turn algorithm, attack and scoring | Official Lost Legion rulebook pp.6–8, 14–19; supersedes abbreviated Volkare summary. |
| `research/sources/shades-of-tezla-solo-detailed.md` | Detailed project transcription of official Shades solo scenarios | Life and Death, Realm of the Dead, Hidden Valley, Lost Relic and higher-level setup | Official Shades rulebook pp.6–13; supersedes abbreviated Shades summary. |
| `research/opponent-state-machines.md` | Domain specification for the Standard Dummy, Volkare and Proxy Player state machines, including acceptance test vectors and physical-map boundaries | Implementation specification only; all behaviour is sourced to the official rulebooks listed in each section. |
| `research/validation-report.md` | Repository data validation report | JSON syntax, source references, scenario catalogue, campaign graph and score-band checks | Validates data consistency only; no app runtime tests. |
| `research/rules-data-model.md` | Rules database model | Rule record schema, source precedence, quick-reference structure and search requirements | Data model proposal; the structured rules dataset currently contains 77 records across core, Lost Legion, Shades of Tezla and Apocalypse Dragon, indexed by 84 catalogue topics. Coverage remains explicitly partial. |
| `research/design-foundations.md` | Design system specification | Palette, typography, navigation, reusable components, interaction and responsive principles | Design proposal; exact palette values remain candidates until visual prototype/accessibility review. |
| `research/campaign-engine-spec.md` | Project domain specification | Campaign instance state, scoring, branching, carry-over and validation requirements | Derived from official Campaign Book and rulebook; not itself a rules source. |
| `data/scenarios/base-game-solo.json` | Structured official solo scenario data | First Reconnaissance Solo and Solo Conquest | Based on Ultimate Edition printed pp.18–19; First Reconnaissance scoring intentionally limited to what that source specifies. |
| `data/scenarios/apocalypse-dragon-solo.json` | Structured official solo scenario data | Eight Apocalypse Dragon solo scenarios plus First Reconnaissance source override | JSON syntax validated; scenario-specific procedures, opponent, setup, end conditions and scoring retained. |
| `data/scenarios/shades-of-tezla-solo.json` | Structured official solo scenario data | Life and Death, Realm of the Dead, Hidden Valley and Lost Relic | JSON syntax and required scenario blocks validated; official scenario-specific setup and scoring kept distinct. |
| `data/scenarios/volkare-solo.json` | Structured official solo opponent data | Volkare's Return Epic/Blitz and Volkare's Quest difficulty, setup, deck actions, phases, end and scoring | JSON syntax validated; race score multiplier mapping deliberately left unresolved where source wording is ambiguous. |
| `data/opponents/standard-dummy.json` | Structured official solo opponent data | Standard Dummy Player setup, deck-flip algorithm, Tactics, new Round and solo Skills | Ultimate Edition rulebook pp.14–15. |
| `data/opponents/proxy-player.json` | Structured official solo opponent variant | Proxy Player objective, movement, actions, interaction and compatibility limits | Apocalypse Dragon rulebook pp.16–19; map-dependent decisions require player input. |
| `data/progression/core-progression.json` | Structured progression model | Fame, Reputation, Day/Night, Dummy Player, Volkare and Proxy Player known mechanics | Fame level 1–10 row starts are transcribed from the board photo and await owner-board confirmation; the full Reputation track mapping also awaits owner-board confirmation. |
| `data/scenarios/official-solo-catalog.json` | Structured official solo scenario catalogue | Dedicated solo scenarios and official general solo-conversion permission | Fan-made scenarios and community-only adaptations explicitly excluded. |
| `research/sources/ultimate-edition-core-rules.md` | Project transcription of official Ultimate Edition rules | Canonical Dummy Player, Fame/level, Command tokens, Skills, First Reconnaissance solo and Solo Conquest | Official September 2018 integrated rules; core source for base + Lost Legion + Krang + Shades. |
| `research/sources/base-game-solo-scenarios.md` | Project transcription of official base-game solo scenario rules | First Reconnaissance solo variant, Solo Conquest, and official general solo-conversion permission | Original 2011 base rulebook; reconcile with later official updates. |
| `research/sources/lost-legion-and-shades-solo-scenarios.md` | Project transcription of official Lost Legion and Shades of Tezla solo scenarios | Volkare's Return, Volkare's Quest, and four Shades solo scenarios | Based on official PDFs hosted at MageKnight.net; URLs recorded in the file. |
| `research/core-solo-systems.md` | Project research transcription of official base-game rules | Dummy Player, Fame/level, Command tokens and Reputation foundations | Base PDF metadata identifies 2011 original edition; reconcile with Lost Legion/Ultimate Edition before implementation. |
| `research/sources/apocalypse-dragon-solo-scenarios.md` | Project transcription of official Apocalypse Dragon solo scenarios | Solo scenario setup, opponent, turn/tactic procedures, endings and scoring | Research register; physical rulebook remains authoritative. |
| `research/sources/apocalypse-dragon-campaign-book-solo.md` | Project transcription of official Campaign Book pp.1–8 | Official solo campaign reference | Transcribed from user photographs; source page references retained. |
| `data/campaigns/apocalypse-dragon-campaigns-solo.json` | Project structured data from official Campaign Book | Future app campaign engine | Derived data; validate against source transcription and official rulebook. |

## Known official-content coverage

### Confirmed in supplied official Apocalypse Dragon rulebook
- Proxy Player variant: pp.16–19.
- Starting at a Higher Level During a Campaign: p.21.
- First Reconnaissance, Solo: p.23.
- Solo Blitz: p.24.
- For the Council, Solo: p.25.
- Against the Apocalypse, Solo: p.28.
- Against the Horsemen, Solo: p.30.
- Against the Dragon, Solo: p.34.
- Apocalypse is Here, Solo: p.38.
- The Fractured Lands, Solo: p.41.
- Solo Conquest Challenge: pp.41–42.
- Additional variant rules include Multiple Dummy Players (Cooperative or Solo), p.45. Assess relevance only if used by an official solo scenario.

### Confirmed in the Campaign Book photographs (pp.1–8)
- Short Campaign: Apocalypse.
- Long Campaign: The Council of the Void.
- Solo paths, branching decisions, scenario score thresholds, star ratings and Reputation recording.
- Campaign instructions refer to the official higher-level procedure on Apocalypse Dragon rulebook p.21.

### Official scenario candidates identified by the workbook, requiring primary-source verification
- Base game: First Reconnaissance; Solo Conquest; Solo Blitz Conquest; Solo Mines Liberation; Solo Druid Nights; Solo Dungeon Lords; Solo To Return.
- Lost Legion: Volkare's Return (Epic and Blitz); Volkare's Quest.
- Shades of Tezla: Life and Death, Solo; The Realm of the Dead, Solo; The Hidden Valley, Solo; The Lost Relic, Solo.
- Apocalypse Dragon: the solo scenarios listed above.

The workbook is not sufficient evidence of official status or exact rules. The official solo catalogue has since been checked against publisher-issued rulebooks. The workbook remains discovery-only and is not the authority for scenario inclusion or wording.

## Material gaps

- Official rulebooks for Lost Legion and Shades of Tezla are registered from publisher-hosted PDFs; local copies were not supplied. Their general rules and solo scenarios have been checked against those sources.
- The exact edition/revision of the supplied base-game rulebook needs to be established.
- Any publisher-issued errata/official FAQ for the base game and expansions should be identified and versioned.
- The official Campaign Book pages 1–8 are covered; photographs are no longer needed once the project transcription and JSON are retained.
| `data/rules/core-reference.json` | Structured official core-rule reference records | Sixteen original summaries covering Game Flow, Setup, Round Sequence, Deed Cards, Units, Skills, Mana, Fame/Level Up, Reputation/Influence, Player Turn, Movement, Interaction, Combat, End of Turn, Wounds/Healing, and Starting at a Higher Level | Derived from the official Ultimate Edition Rulebook, printed pp.1, 3–11; partial coverage. Each record retains source ID and printed page. |


| `data/rules/apocalypse-dragon-reference.json` | Structured official Apocalypse Dragon expansion-rule records | Twelve original summaries covering Faction Tokens, Possessed Enemies, Psychic Attack/Block, Apocalypse Dragon heads, Destroyed Sites, Horsemen, Quest Cards, Coral's Set Aside effect, Oases/Ziggurats/Pyramids and campaign higher-level setup | Derived from user-supplied official Apocalypse Dragon Rulebook, printed pp.6–21 and pp.45–47; partial expansion coverage. Scenario-specific instructions remain separate. |

| `data/rules/shades-reference.json` | Structured official Shades of Tezla expansion-rule records | Six original summaries for faction enemy tokens, Defend/Vampiric/Ambush/Pursuit abilities, faction tokens, location tiles, Faction Leaders and the printed publisher FAQ | Derived from the official publisher-hosted Shades of Tezla Rulebook, printed pp.2–5; scenario-specific procedures remain in scenario data. |
| `data/rules/lost-legion-reference.json` | Structured official Lost Legion expansion-rule records | Sixteen original summaries for Walls, Mazes/Labyrinths, Deep Mines, Refugee Camp, Thugs/Heroes and other new Unit rules, Banner clarifications, multiple enemy attacks, Elusive, Assassination, Cumbersome and Unfortified abilities, Arcane Immunity, Reputation rewards, Cooperative Skills in solo play and new card-effect timing | Derived from official Lost Legion Rulebook, printed pp.4–6; partial expansion coverage. Ultimate Edition takes precedence where it integrates/revises core wording. |
| `data/rules/core-reference.json` | Core and shared setup rule references | Contains 16 core/shared summaries, including the optional Starting at a Higher Level procedure | Derived from the original Shades of Tezla Rulebook, p.13, with the later integrated reprint in the Apocalypse Dragon Rulebook, pp.19–20, used for the corrected Regular Unit draw count. |


## Rules Reference completion checkpoint — v0.5.341

The general Shades of Tezla rules on printed pp.2–5 have been checked against the official supplied rulebook and reconciled with the existing Shades and shared Lost Legion records. The eight solo-scope orphan records have been added to the searchable catalogue; Player versus Player Combat remains outside the solo-only product scope. The Rules UI now distinguishes official rulebook rules, publisher FAQs, official variants and community Q&A secondary material, and exposes existing related-rule links.

Current structured rules inventory: 77 rule records and 84 catalogue topics. This is an inventory count, not a completeness claim. The catalogue remains marked partial while the broader core, card-interaction, site and scenario audits continue.
