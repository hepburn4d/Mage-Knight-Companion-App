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

- `data/rules/catalog.json` contains 58 unique searchable topics.
- Fifty topics link to authored rule summaries; eight link directly to structured opponent, scenario or campaign data.
- The authored reference set contains 50 original summaries: 16 core, 16 Lost Legion, 6 Shades of Tezla and 12 Apocalypse Dragon.
- All 50 records have registered source IDs and valid related-topic links; the validation report records the current repository checks.
- Fame/level and Reputation progression are separately structured in `data/progression/core-progression.json`.
- Solo scenario procedures are separately structured in `data/scenarios/`; opponent procedures remain in `data/opponents/`; campaign paths and scoring remain in `data/campaigns/`.

## 8. Editorial and implementation constraints

- Rule summaries are original paraphrases, not exhaustive transcriptions. The cited printed page remains the authority.
- Scenario-specific instructions and Site Description cards remain authoritative for their own procedures and exceptions.
- Rule resolution is explicit: campaign override → scenario-specific rule → expansion-specific general rule → integrated core rule. Every override retains its own source and scope.
- If applicable official sources conflict or do not resolve a question, mark it unresolved and expose the provenance. Do not silently blend or invent a rule.
- Official optional variants remain opt-in. General solo conversion permission is not a dedicated solo scenario.
- Community interpretations and house rules remain outside the official catalogue unless separately labelled in a future, explicitly scoped feature.

## 9. Source authority

- Ultimate Edition is the integrated core authority for base game, Lost Legion, Krang and Shades of Tezla.
- The Apocalypse Dragon rulebook is authoritative for its new mechanics and explicit later overrides.
- Official walkthroughs support explanation and diagrams; rulebook wording takes precedence if they conflict.
- The original 2011 base rulebook is historical cross-check material where Ultimate Edition has integrated or revised wording.
- Community Q&A and fan-made aids are secondary cross-check sources only; they cannot silently override official text.

## 10. Progression transcription caveats

- The official walkthrough confirms Fame level 2 at 3 Fame and level 3 at 8 Fame. Later Fame row-start values are visually transcribed from the physical board and await owner-component confirmation.
- The Ultimate Edition rulebook confirms the central 0 Reputation starting position and how the interaction modifier is applied. Exact L/H track spaces are visually transcribed and await owner-component confirmation.
- Until those component checks are complete, progression values marked pending verification must not drive irreversible automated calculations.
