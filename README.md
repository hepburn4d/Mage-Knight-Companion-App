# Mage Knight Companion App

A mobile-first solo-play companion and official rules reference for **Mage Knight**.

The companion is designed to support the administrative side of solo play while the physical board game remains the source of truth for map state, cards, units, combat and tactical decisions.

## Project status

**Version:** v0.1.0 · Design foundations  
**Current stage:** Research and design foundations  
**Application implementation:** Not started

The project is deliberately establishing its source register, official scenario data, campaign model, design system and application architecture before building gameplay features.

## Product scope

- Official solo scenarios across the base game / Ultimate Edition, The Lost Legion, Krang, Shades of Tezla and The Apocalypse Dragon.
- Solo opponent support for the standard Dummy Player, Volkare and the optional Apocalypse Dragon Proxy Player.
- Fame and level progression, Reputation, Day/Night and round tracking.
- Apocalypse Dragon solo campaign tracking and between-scenario carry-over.
- Searchable official rules, quick reference and scenario guides.

**Solo only.** Multiplayer session management, fan-made scenarios, house rules and a digital recreation of the physical map are outside the current product scope.

## Design direction

Approved visual direction: a hybrid of a dark Obsidian/leather framework, parchment reading surfaces and modern functional controls.

Primary destinations proposed:
- Play
- Reference
- Guides
- Campaigns

Mobile-first, touch-friendly, accessible and usable during live play.

## Source and rules policy

- Official rulebooks and scenario/campaign books are the primary authority.
- The Ultimate Edition rulebook is the integrated core source for the base game, The Lost Legion, Krang and Shades of Tezla.
- The Apocalypse Dragon rulebook is authoritative for its own later expansion rules and scenarios.
- Community references and player aids are discovery/cross-checking sources only.
- Fan-made scenarios and rules are excluded from the product catalogue.
- Every structured rule/scenario record should retain source provenance and printed page references.
- Unresolved source gaps must be marked, not filled by guesswork.

See [the source register](research/source-register.md) and [the structured source registry](data/references/sources.json).

## Repository structure

- `research/` — source analysis, design foundations, architecture and domain specifications.
- `research/sources/` — source-grounded rule and scenario transcriptions.
- `data/references/` — source provenance.
- `data/heroes/` — official Hero catalogue.
- `data/scenarios/` — official solo scenario catalogue and detailed data.
- `data/progression/` — Fame, Reputation, round and solo opponent rule model.
- `data/rules/` — searchable topic index and source-linked rule summaries.
- `data/opponents/` — distinct Dummy Player and Proxy Player definitions.
- `assets/` — asset manifest, provenance and licensing inventory.\n- `tests/` — dependency-free repository data validation.
- `data/campaigns/` — Apocalypse Dragon campaign definitions and progression data.

## Technical direction

The proposed implementation is a lightweight static HTML/CSS/JavaScript application using ES modules and versioned JSON data, suitable for GitHub Pages and offline use. No backend or account is required for the initial release.

See the [design foundations](research/design-foundations.md), [architecture proposal](research/architecture-proposal.md) and [architecture decision records](research/architecture-decisions.md).

## Data validation\n\nRun the dependency-free repository checks with Node.js from the repository root:\n\n`node tests/validate-data.mjs`\n\n## Next milestones

1. Finish source verification and scenario data coverage.
2. Complete Fame-track and Reputation-track source transcription.
3. Finalise campaign branch and scoring validation.
4. Finalise the shared data schemas and application architecture.
5. Build the design-system shell only after the foundations are agreed.
6. Add Play, Reference, Guides and Campaigns incrementally.
