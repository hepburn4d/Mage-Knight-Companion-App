# Architecture Decisions — Proposed Baseline

**Status:** Recommended technical baseline for the first implementation phase. No application feature code has been started.
**Target:** Static, mobile-first, offline-capable GitHub Pages application.
**Project version:** v0.1.0 · Design foundations

## ADR-001 — Static web application

**Decision:** Plain HTML, CSS and JavaScript using native ES modules.

**Why**
- GitHub Pages is the target host.
- The application does not require server-side game logic.
- Core game rules and calculations can run locally.
- Avoids a framework and dependency chain for a focused companion app.

**Consequences**
- Views and shared components need a small in-house rendering/navigation layer.
- Keep domain logic pure and testable independently of the DOM.
- Use browser-native capabilities first.

## ADR-002 — JSON as the game content database

**Decision:** Store official rules, scenarios, Heroes, campaigns, progression and opponent definitions as versioned JSON.

**Why**
- Easy to review and diff in Git.
- Suitable for static hosting and offline caching.
- Separates game data from presentation and logic.
- Supports provenance and printed-page citations.

**Consequences**
- Stable IDs are required.
- Data schemas and validation are required before large-scale content entry.
- Campaign/scenario overrides should reference IDs rather than duplicate rule text.

## ADR-003 — Domain logic separate from UI

**Decision:** Pure JavaScript modules own Fame/level progression, Reputation, round flow, Dummy Player, Volkare, Proxy Player, scoring and campaign transitions.

**Why**
- The same rules may be used by Play, Guides and Campaigns.
- Rule logic can be unit-tested without browser rendering.
- It reduces the risk of slightly different calculations appearing in different views.

**Consequences**
- UI components do not contain rules calculations.
- Domain modules receive explicit state and return updated state/results.
- Scenario overrides are resolved before a session begins.

## ADR-004 — Local-first persistence

**Decision:** IndexedDB for active sessions and campaign records; localStorage only for small preferences.

**Why**
- Campaign history and session state are structured records.
- IndexedDB supports larger, asynchronous structured data.
- No account or backend is needed for the initial product.

**Consequences**
- Provide export/import JSON backup early.
- Version saved records and include migration handling.
- Clearly communicate that browser storage can be cleared by the user or browser.

## ADR-005 — Offline-capable Progressive Web App

**Decision:** Cache the app shell and approved game data with a service worker after the initial shell is stable.

**Why**
- The companion should remain useful at the gaming table without reliable connectivity.
- Static assets and JSON are suitable for offline caching.

**Consequences**
- Cache versioning must be explicit.
- New app versions must update cleanly without losing saved sessions.
- Avoid requiring a network request for core game operations.

## ADR-006 — Lightweight local search

**Decision:** Build a small client-side search index from rules/scenario JSON. Do not add a search service or third-party hosted dependency.

**Why**
- Rules content is finite and locally available.
- Offline search is a core requirement.
- A focused index can cover titles, keywords, Heroes, locations, enemies and scenario names.

**Consequences**
- Search fields must be authored consistently.
- Start with weighted title/keyword matching and simple substring/fuzzy matching; add complexity only if user testing demonstrates a need.

## ADR-007 — Minimal visual component system

**Decision:** CSS custom properties, reusable CSS classes and small ES-module UI components. Use original SVG interface icons.

**Why**
- Keeps the design consistent without introducing a component framework.
- Makes the parchment/dark hybrid theme easy to tune.
- SVG is crisp at mobile sizes and can be themed where appropriate.

**Consequences**
- Establish design tokens before feature screens.
- Asset manifest and licensing metadata are mandatory.
- Official game art is not copied into the repository without permission.

## ADR-008 — Player-confirmed physical game state

**Decision:** The physical board, cards, Units, wounds, crystals and map remain authoritative. The app stores only administrative state and the minimum physical facts needed by a scenario/opponent prompt.

**Why**
- Avoids duplicating the game board and creating conflicting state.
- Keeps the app fast and reduces data entry.
- Aligns with the agreed solo companion purpose.

**Consequences**
- App prompts for confirmation of physical outcomes when needed.
- Proxy Player and Volkare procedures may require the player to enter map-dependent facts.
- No automated shortest-path or map-adjacency calculation without a future explicit scope change.

## ADR-009 — Rules provenance and versioning

**Decision:** Every structured rule/scenario record references a stable source ID and printed page. The data records also carry a schema/content version.

**Why**
- Rules accuracy is central to the product.
- The Ultimate Edition and Apocalypse Dragon rulebooks cover different rule sets.
- Community Q&A and player aids must remain visibly secondary.

**Consequences**
- Source conflicts are documented.
- Scenario and campaign overrides are explicit.
- No inferred or fan-made rules are silently inserted into official content.

## ADR-010 — Testing approach

**Decision:** Use dependency-free unit tests for domain logic and data validation, with browser-based manual testing for responsive and offline behaviour.

**Why**
- Core logic is deterministic and can be tested without a UI framework.
- Keeps the app dependency-light.

**Consequences**
- Add tests for every state transition and scenario exception.
- Validate JSON schema, source IDs, campaign graph and score-band continuity.
- Manual checks cover touch targets, keyboard access, contrast, mobile safe areas, offline cache and storage persistence.
- GitHub Pages deployment is not considered verified until the deployed URL is opened and tested.

## Architecture review gate

Before implementation, review the following package as one coherent foundation:
- `research/design-foundations.md`
- `research/architecture-proposal.md`
- `research/architecture-decisions.md`
- `research/rules-data-model.md`
- `research/campaign-engine-spec.md`
- `research/opponent-state-machines.md`
- `research/application-state-and-rules-resolution.md`

The recommended baseline is intentionally simple and can be extended without changing the core separation between game data, domain logic, application state and UI.


## ADR-011 — Distinct solo opponent engines

**Decision:** Implement Standard Dummy Player, Volkare and Proxy Player as separate domain modules behind a small common session interface. Scenario data selects the applicable engine; it does not merge their rules.

**Why**
- Standard Dummy is a pacing mechanism; Volkare is a scenario-specific active opponent; Proxy Player is an optional map-active variant.
- Their player-count effects, deck exhaustion, Wound handling, tactics and end conditions differ.
- Shared abstractions that erase these differences would make rules errors more likely.

**Consequences**
- Each engine owns its own state schema and transition functions.
- Shared helpers may cover genuinely identical operations, such as bounded deck-flip counting, but scenario-specific effects remain explicit.
- The session stores exactly one active opponent engine unless an official scenario explicitly defines otherwise.
- Acceptance vectors in `research/opponent-state-machines.md` become required domain tests.

## ADR-012 — Physical randomness and map decisions remain player-owned

**Decision:** The first release records outcomes from physical cards, dice, tokens and map decisions. It does not generate substitute random results or simulate the physical map.

**Why**
- The physical game remains the source of truth.
- Random draws, dice results, objective choices and map placement are already handled naturally by the physical components.
- Proxy and Volkare procedures rely on map facts that the companion does not maintain.

**Consequences**
- The UI asks for the result of a physical draw/roll or for confirmation of a map-dependent decision.
- Domain functions accept explicit player-confirmed events and return the next procedural prompt.
- Any future digital randomiser or map simulation requires a separate scope decision and must be clearly optional.


## ADR-013 — Separate reference data, domain state, confirmed events and presentation state

**Decision:** Treat immutable game definitions, runtime domain state, player-confirmed physical events and transient UI state as four distinct layers.

**Why**
- A physical-game companion must distinguish what the rules define from what the player reports and what the app calculates.
- UI navigation or rendering must never advance a game.
- An event history makes administrative changes explainable without requiring a full event-sourcing architecture.

**Consequences**
- Domain operations accept explicit definitions, state and confirmed events and return deterministic results.
- Presentation state is not part of saved game progress.
- Consequential confirmed events are persisted with the resulting state.

## ADR-014 — Scenario coordination is separate from opponent engines

**Decision:** Scenario definitions provide configuration; a scenario coordinator manages lifecycle and event routing; opponent engines own their distinct procedures and state.

**Why**
- Scenario setup, round limits, scoring and end conditions are not the same concern as a Dummy, Volkare or Proxy turn.
- The opponent procedures have materially different rules and must not be flattened into a generic bot abstraction.

**Consequences**
- The resolved scenario context is snapshotted/versioned at session start.
- Scenario data selects a compatible opponent engine and its parameters.
- Standard Dummy, Volkare Return/Quest and Proxy Player remain separate implementations.
- Proxy Player is opt-in and only offered for recorded-compatible scenarios.

## ADR-015 — Explicit rule resolution and unresolved-source handling

**Decision:** Resolve applicable instructions using campaign override → scenario-specific rule → expansion-specific general rule → integrated core rule. Retain provenance at every layer.

**Why**
- Campaign and scenario instructions may qualify a general rule.
- The product must make source authority visible and must not silently reconcile conflicts.

**Consequences**
- Every override identifies its scope, target topic and source.
- Official optional variants are opt-in; community interpretations and house rules remain separate.
- Where applicable official sources do not resolve a question, show it as unresolved rather than inventing behaviour.

## ADR-016 — Campaigns use explicit durable checkpoints

**Decision:** Treat a campaign as a separate persisted aggregate, with explicit branch selection, scenario result confirmation, scoring and carry-over checkpoints.

**Why**
- Campaign paths and carry-over rules vary by section.
- Victory is distinct from score, and a non-victory may still earn a campaign star.
- The player must be able to stop and resume between any consequential steps.

**Consequences**
- Persist the chosen branch before launching a scenario.
- Record victory separately from score and derive stars from the campaign table.
- Never auto-select the next branch or apply carry-over without player confirmation.
- Preserve campaign history and pending between-scenario tasks.

## ADR-017 — Versioned snapshots and recoverable local persistence

**Decision:** Store versioned session/campaign snapshots and meaningful confirmed-event history in IndexedDB; use localStorage only for small preferences.

**Why**
- The companion is local-first and must resume reliably.
- A saved session must remain interpretable if reference content changes in a later app release.

**Consequences**
- Snapshot the resolved scenario/content version in each session.
- Save consequential events transactionally with their resulting state.
- Provide validated JSON export/import and deterministic migrations.
- Preserve records with unavailable content and warn rather than silently substituting.
- Surface storage failures; never claim unsaved changes were saved.


## ADR-018 — Digitally simulated Standard Dummy deck

**Decision:** The Standard Dummy Player engine owns and simulates a complete, colour-aware Deed deck. The player selects the Dummy Hero; the app initializes that Hero's starting crystal inventory, shuffles the starting deck, draws cards for each Dummy turn, and records the revealed colours. At each new round, the player enters the colour of the newly added Advanced Action and the colour of the Spell that grants the additional crystal.

**Why**
- The user explicitly wants the app to track Dummy turns and reveal the colours, while the physical cards and crystals remain useful table references.
- A colour-aware deck makes the crystal-triggered bonus draw deterministic from the app's simulated draw.
- The original fan-made Dummy Player source provides a useful reference for the seven Hero crystal inventories, 16-card colour distribution, and interaction flow.
- The app can reduce table administration without simulating the wider physical game.

**Consequences**
- Dummy card draws are an intentional exception to ADR-012: the Standard Dummy deck is digitally simulated, while physical dice, player decks, map decisions and other physical randomness remain player-owned.
- The Dummy deck contains individual colour entries, not only a remaining-card counter. The draw pile, discard pile, crystals, turn history and round status are persisted.
- The starting distribution and Hero crystal setup are attributed to the fan implementation until independently checked against the official components/rules. Fan code is a reference, not an authority.
- Four colours are supported: red, green, blue and white.
- Only a full initial three-card draw triggers a colour check. If fewer than three cards are available, those cards are drawn and the next Dummy turn announces End of Round. Bonus draws do not chain.
- At round preparation, add one selected-colour Advanced Action card to the complete used-card pool, add one crystal of the selected Spell colour, then shuffle the full deck. Do not add an arbitrary generic card or an arbitrary extra card beyond the selected Advanced Action.
- The physical crystals and cards remain at the table; the app mirrors their colours and tracks the procedure. A mismatch can be corrected through an explicit inventory/deck adjustment.
- This exception applies only to Standard Dummy. It does not imply digital simulation of Volkare, Proxy, physical player decks or dice.
