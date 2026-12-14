# Rules Database — Data Model and Editorial Rules

**Status:** Data model proposal; the current `data/rules/catalog.json` is a topic index, with 50 concise rule-reference records authored across four source families. The authored prose-record subset is partial; every indexed topic now links either to a rule record or to its dedicated structured data file.

## 1. Rule record structure

A rule record should contain:
- `id`: stable unique ID.
- `title`: canonical rules heading or concise label.
- `category`: one primary category; tags can add cross-cutting concepts.
- `summary`: concise answer suitable for quick reference.
- `procedure`: ordered steps where the rule is procedural.
- `keywords`: search terms, synonyms and card/site terms.
- `source_id`: primary authority from `data/references/sources.json`.
- `printed_pages`: printed rulebook pages, not PDF viewer page indexes.
- `supporting_sources`: official walkthrough, official expansion or clarification references where applicable.
- `applies_to`: expansion/edition/component context.
- `exceptions`: explicit exceptions and scenario overrides.
- `related_rule_ids`: cross-links.
- `status`: official / official-variant / official-solo-conversion / community-interpretation / house-rule.
- `version`: content version and supersession metadata.

## 2. Authority and reconciliation

- Ultimate Edition is the integrated authority for core rules covering base game, Lost Legion, Krang and Shades of Tezla.
- Apocalypse Dragon is authoritative for its own additional mechanics and scenario-specific overrides.
- Official walkthroughs are useful for explanations and diagrams; rulebook wording takes precedence if there is a conflict.
- The original 2011 base rulebook is historical cross-check material where Ultimate Edition has integrated or revised wording.
- Community Q&A is a secondary cross-check only. It must never silently override official text.
- If official sources differ, preserve both source references and document the chosen precedence. Do not silently blend wording from different editions.

## 3. Quick-reference content

The quick answer should be authored separately from the full rule procedure:
- One-sentence answer where possible.
- Key steps or condition in a short list.
- One clear exception callout only when essential.
- Printed source/page visible without expanding.
- Expand to the full rule when the user needs detail.

Avoid reproducing large blocks of rulebook text. Summaries should be original paraphrases and stay within the intended scope of the source.

## 4. Scenario override model

Scenario rules should not be copied into the core rule record. Instead:
- Core rule record defines the general rule.
- Scenario record contains the override or special procedure.
- Campaign data may add a campaign-specific override to the scenario.
- Runtime resolves precedence in this order: campaign override → scenario-specific rule → expansion-specific general rule → core rule.

This is a data precedence model, not permission to disregard a source. Every override must retain its own source reference.

## 5. Official content classification

Use separate statuses:
- `official_rule`: normal official rules.
- `official_variant`: optional variant published by the designer/publisher.
- `official_solo_conversion`: general solo conversion permission from Solo Conquest, applied to another official mission.
- `official_dedicated_solo`: a scenario with its own solo setup/procedure.
- `community_interpretation`: secondary community clarification.
- `house_rule`: user-authored rule.

The product scope currently includes official rules, official variants and official dedicated solo scenarios. The general solo-conversion option may be surfaced explicitly. Community interpretations and house rules remain excluded from the official catalogue.

## 6. Search behaviour

Search should index:
- Title and canonical terms.
- Synonyms (e.g. "Dummy", "dummy player", "solo opponent").
- Scenario and expansion names.
- Site, enemy, Hero and card names.
- Rule categories and cross-references.

Search results should show:
- Rule/scenario title.
- Concise answer.
- Expansion applicability.
- Printed source/page.
- A clear route to full detail.

## 7. Current data status

- `data/rules/catalog.json` contains topic entries and official source/page references.
- Authored rule records are stored in four expansion/core files; current coverage is 50 records across 56 indexed topics and remains partial.
- Fame/level and Reputation progression are separately structured in `data/progression/core-progression.json`.
- Solo scenario procedures are separately structured in `data/scenarios/`.

## 8. First official core-reference records

`data/rules/core-reference.json` now contains twelve concise, original summaries derived from the official Ultimate Edition Rulebook (September 2018): Game Flow (p.1), Round Sequence (p.4), Deed Cards (p.5), Using Units (p.5), Using Skills (p.5), Using Mana (p.5), A Player's Turn (p.6), Movement (p.7), and Interacting with Locals (p.8). Each record carries a primary source ID, printed page, applicability, exceptions, keywords and related rule IDs. The records intentionally point readers to scenario descriptions and Site Description cards for rules those sources own; they do not attempt to reproduce those documents.

The topic index now links to the record file and has four additional topics for the Basic Game Concepts subtopics. Its status is `partial_records`: the catalogue remains broader than the set of fully authored records. Combat, End of Turn, Wounds and Healing, Fame/Level, Reputation detail, setup and expansion-specific topics remain to be authored or expanded from their own official source sections.

Editorial note: quick summaries are original paraphrases. They should be checked against the cited printed pages during review and must not be treated as exhaustive rules text.

The core reference set has since expanded to 12 records. Combat (printed pp.8–10), End of the Turn (p.11), and Wounds and Healing (p.11) are now included. Combat summaries deliberately retain the four-phase structure and flag important resistance, fortification, damage-assignment and outcome exceptions; site-specific results still defer to Site Description and City cards.



## 9. Setup and progression records

The core-reference set now contains 15 records. The additional official Ultimate Edition records cover full-game setup (printed p.3), Fame and Level Up (pp.3, 5, 11), and Reputation and Influence (pp.3, 8). The records distinguish publisher-text rules from component-derived values: the rulebook confirms the initial central 0 Reputation position and the rule for applying the interaction modifier, but does not enumerate the duplicate L/H track spaces or all Fame line-start values in text. Those values remain explicitly flagged as visual transcriptions pending physical-component confirmation.


## 10. Apocalypse Dragon expansion records

`data/rules/apocalypse-dragon-reference.json` adds twelve original summaries from the supplied official Apocalypse Dragon rulebook: Faction Tokens (p.6), Possessed Enemy Tokens (p.7), Coral's Set Aside effect (p.7), Psychic Attack and Block (p.8), Oases/Ziggurats/Pyramids (pp.8–9), Combat Versus the Apocalypse Dragon (pp.10–11), Destroyed Sites (p.11), The Four Horsemen (p.11), Quest Cards (pp.12–15), campaign higher-level setup (p.21), the optional Multiple Dummy Players variant (p.45), and the printed publisher FAQ (pp.46–47). These records are expansion-scoped and retain their own source ID and printed pages. They do not replace the individual scenario's setup, special rules or scoring; scenario instructions remain the authority for those details.


## 11. Lost Legion expansion records

`data/rules/lost-legion-reference.json` adds sixteen original summaries from the official Lost Legion rulebook: Walls (p.4), Mazes and Labyrinths (p.4), Refugee Camp (p.5), Recruiting Thugs and Heroes (p.5), Enemies with Multiple Attacks (p.5), Arcane Immunity (p.6), Reputation as a Reward (p.6), and Cooperative Skills in Solo Play (p.6). These records capture expansion mechanics that can affect solo play. The Ultimate Edition remains the integrated core source where it incorporates later wording; the Lost Legion source is retained for expansion-specific mechanics and provenance.


## 12. Current expansion coverage update

The current repository has 48 authored records across four source families: 16 core, 16 Lost Legion, 6 Shades of Tezla and 10 Apocalypse Dragon. The Apocalypse Dragon additions now include Coral's Set Aside card effect, Oasis/Ziggurat/Pyramid site procedures, and the campaign-specific higher-level setup and carry-over procedure. The 56-topic index remains broader than the authored reference set. Proxy Player turn logic remains in `data/opponents/proxy-player.json` as an opponent procedure rather than being duplicated as a rule record.



## 13. Topic destination coverage

All 58 entries in `data/rules/catalog.json` now resolve to a content destination. Fifty topics link to one or more authored rule records. The remaining eight point directly to their structured domain data: Standard Dummy, Volkare, Volkare solo scenarios, Shades Faction Leaders, Shades solo scenarios, Proxy Player, Apocalypse Dragon solo scenarios and Apocalypse Dragon campaigns. This avoids duplicating opponent/scenario/campaign procedures as parallel prose records while ensuring the index has no orphan topics.
