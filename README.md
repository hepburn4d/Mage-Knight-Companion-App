# Mage Knight Companion App

A mobile-first solo-play companion and official rules reference for **Mage Knight**.

The companion is designed to support the administrative side of solo play while the physical board game remains the source of truth for map state, cards, units, combat and tactical decisions.

## Project status

**Version:** v0.5.351 · Campaign persistence isolated behind a tested storage adapter
**Current stage:** Core solo flows and reference implementation; Rules Reference completion pass continuing; solo scenario entries render their structured source data; four site tiles now follow Draconum in Tokens  
**Application implementation:** Active — Reference, Play, Standard Dummy Player, scenario guides and campaign records

The source register, official scenario data, campaign model and proposed architecture are established. The production app now includes searchable rules, local solo sessions, a guided Standard Dummy Player, scenario guides and campaign-linked Apocalypse Dragon play and guided Volkare turns, Return city-battle outcomes and a 

## Product scope

- Official solo scenarios across the base game / Ultimate Edition, The Lost Legion, Krang, Shades of Tezla and The Apocalypse Dragon.
- Solo opponent support for the standard Dummy Player and Volkare.
- Fame and level progression, Reputation, Day/Night and round tracking.
- Apocalypse Dragon solo campaign tracking and between-scenario carry-over.
- Searchable official rules, quick reference and scenario guides.

**Solo only.** Multiplayer session management, fan-made scenarios, house rules and a digital recreation of the physical map are outside the current product scope.

## Design direction

Approved visual direction: **The Mage Knight Field Guide** — grain-textured charcoal chapter headings with antique-gold detailing, warm parchment knowledge pages, and expansion-coloured gradients/tags. The canonical direction is documented in [Design Foundations](research/design-foundations.md), the [Visual Identity System](research/visual-identity-system.md), the [Component Visual Guide](research/component-visual-guide.md) and [Visual North Star](research/visual-north-star.md).

Primary destinations:
- Play
- Reference (searchable Reference Cards)
- Flow (Turn Sequences)
- Rules
- Campaign (retained, temporarily hidden from primary navigation)

Mobile-first, touch-friendly, accessible and usable during live play.

## Source and rules policy

- Official rulebooks and scenario/campaign books are the primary authority.
- The Ultimate Edition rulebook is the integrated core source for the base game, The Lost Legion, Krang and Shades of Tezla.
- The Apocalypse Dragon rulebook is authoritative for its own later expansion rules and scenarios.
- Community references and player aids are discovery/cross-checking sources only.
- Fan-made scenarios and rules are excluded from the product catalogue.
- Every structured rule/scenario record should retain source provenance and printed page references.
- Unresolved source gaps must be marked, not filled by guesswork.

See [the source register](research/source-register.md) and [the structured source registry](data/references/sources.json). The [Ultimate Edition rules coverage audit](research/rules-coverage-audit-ultimate-edition.md) tracks completeness and outstanding verification.

## Repository structure

- `research/` — source analysis, design foundations, visual identity and component guidance, architecture and domain specifications, including the [current architecture map](research/current-architecture-map.md), [application state and rules resolution](research/application-state-and-rules-resolution.md), the [mobile wireframe](research/mobile-wireframe.md), the [interaction review](research/interaction-review.md) and the [prototype review](research/prototype-review.md).
- `prototype/` — isolated clickable design exploration; not production application code.
- `index.html`, `css/` and `js/` — production application shell, Reference, Play, scenario guides, campaign tracking and domain logic.
- `research/sources/` — source-grounded rule and scenario transcriptions.
- `data/references/` — source provenance.
- `data/heroes/` — official Hero catalogue.
- `data/scenarios/` — official solo scenario catalogue and detailed data.
- `data/progression/` — Fame, Reputation, round and solo opponent rule model.
- `data/rules/` — searchable topic index and source-linked rule summaries.
- `data/opponents/` — distinct Dummy Player and Proxy Player definitions.
- `assets/` — asset manifest, provenance and licensing inventory.
- `tests/` — dependency-free repository data validation.
- `data/campaigns/` — Apocalypse Dragon campaign definitions and progression data.

## Technical direction

The proposed implementation is a lightweight static HTML/CSS/JavaScript application using ES modules and versioned JSON data, suitable for GitHub Pages and offline use. No backend or account is required for the initial release.

See the [design foundations](research/design-foundations.md), [architecture proposal](research/architecture-proposal.md) and [architecture decision records](research/architecture-decisions.md).

## Rules Reference status\n\nThe searchable Rules catalogue currently contains 84 topics backed by 77 structured rule records. Coverage remains partial; source provenance and remaining audit boundaries are documented in the Rules Coverage Audit.\n\n## Data validation

Run the dependency-free repository checks with Node.js from the repository root:

`node tests/validate-data.mjs`

GitHub Actions also runs this validation when relevant data or test files change, on pull requests, and on manual dispatch.

## Next milestones

1. Complete table-side usability testing of the Standard Dummy Player and Volkare flows, including action-specific outcomes and edge cases.
2. Improve correction, recovery and persistence behaviour across Play and campaign checkpoints.
3. Cross-check Fame and Reputation track transcriptions against the physical components.
4. Review responsive layout, accessibility contrast and offline behaviour on real mobile devices.
5. Continue the full rules, scenario, campaign and site-card audit; unresolved source gaps remain documented.
