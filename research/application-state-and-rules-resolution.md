# Application State and Rules Resolution

**Status:** Proposed implementation contract; review foundation, not application code.
**Scope:** Solo session lifecycle, campaign checkpoints, persistence boundaries, rule resolution and implementation acceptance criteria.

## 1. Four distinct layers

The application must keep four concerns separate:

1. **Reference data** — immutable, versioned JSON definitions for Heroes, rules, scenarios, campaigns, opponents, scoring and sources.
2. **Domain state** — the current solo session, opponent state, progression values and campaign record.
3. **Confirmed events** — explicit player-reported outcomes from the physical game, such as a card draw, die result, conquered site or scenario victory.
4. **Presentation state** — current view, open panel, search query, temporary form values and other transient UI details.

Reference data is never mutated by a game. Domain functions receive a definition plus a state and confirmed event, then return a new state and any prompts/effects. Presentation state is not persisted as game progress.

## 2. Scenario configuration, engine and opponent boundaries

A scenario definition is configuration, not executable logic. It identifies:
- scenario identity, expansion and source provenance;
- setup instructions and required components;
- supported Hero/edition context;
- round limit and end conditions;
- applicable opponent engine and compatibility;
- scenario-specific parameters, phases, exceptions and scoring;
- campaign override points.

A scenario runtime is the resolved, immutable context created when a session starts. It contains the selected scenario definition, applicable campaign overrides, resolved rules references and the exact opponent engine selection. It records the content version used so a saved session can be resumed consistently.

A scenario engine coordinates scenario lifecycle only: setup completion, round/phase progression, event routing, end-condition checks and scoring inputs. It does not contain the detailed Dummy, Volkare or Proxy rules.

An opponent engine owns only its own state and transitions:
- Standard Dummy Player;
- Volkare Return / Quest scenario behaviour;
- optional Proxy Player.

The opponent engine returns prompts and effects. The scenario engine decides when to invoke it and how its result affects the scenario. Shared helpers are allowed only for genuinely identical mechanics; they must not erase differences in Wound handling, deck exhaustion, tactics, player-count effects or end conditions.

## 3. Confirmed physical events

The UI should phrase physical steps as explicit tasks, not imply that the app has performed them. A confirmed event should carry:
- stable event ID;
- event type;
- user-entered result or selected option;
- timestamp;
- session ID;
- optional source/procedure ID;
- optional correction reference when an earlier event is amended.

Examples include:
- `dummy_cards_flipped` with initial and bonus flip counts confirmed;
- `physical_die_result` with colour and result;
- `site_conquered` with site identity supplied by the player;
- `dragon_defeated` as a campaign-relevant confirmation;
- `scenario_result_recorded` with victory/not-victorious separate from score.

Do not ask for map coordinates or card identities unless the selected official procedure genuinely needs them. Never infer a physical result from an app prompt.

## 4. Session lifecycle

Recommended session statuses:
- `setup` — scenario selected; required setup checklist is in progress;
- `active` — the scenario is underway;
- `awaiting_confirmation` — a consequential physical action or result must be confirmed;
- `completed` — result and required scoring inputs have been recorded;
- `abandoned` — player explicitly ends the record without a completed result.

The lifecycle is controlled by explicit commands/events. A screen change must never advance a round, consume an opponent turn or complete a scenario.

A session record should include:
- stable session ID and schema version;
- selected Hero and applicable expansion/edition context;
- scenario ID and resolved scenario-context snapshot/version;
- session status, current round, Day/Night and scenario phase;
- Fame and the level value plus its derivation/confirmation status;
- Reputation track position and modifier, preserving exact L/H position where applicable;
- opponent engine type and its versioned state, if applicable;
- scenario objective/condition state;
- ordered confirmed-event history;
- pending prompts/decisions that must survive a reload;
- created/updated timestamps.

Physical hand, map, units, wounds, crystals and tactical decisions remain player-owned unless an explicitly selected official opponent procedure requires a limited fact to be entered.

## 5. Derived versus entered values

Every value must have a clear ownership classification:

- **Entered:** supplied or confirmed by the player (e.g. a physical die result, site conquered, victory).
- **Derived:** calculated deterministically from trusted inputs (e.g. score total, campaign stars, a verified Fame level threshold).
- **Selected:** a player choice among official alternatives (e.g. Hero, tactic, campaign branch).
- **Pending verification:** source/component transcription that must not drive an irreversible calculation yet.

Fame is stored as a numeric value. Hero level may be derived only when the full threshold table has been verified against the physical component. Until then, the player's confirmed level must be stored separately and labelled as player-confirmed rather than silently inferred.

Reputation must preserve the exact track position, including L/H duplicate positions, separately from its interaction modifier. The track transcription remains pending owner-component confirmation. Do not reduce it to a signed integer and lose the distinction between spaces.

Campaign victory is a player-confirmed outcome. Campaign stars are derived from the campaign's score table and the separately confirmed victory result. A score must never be used to infer victory.

## 6. Rules resolution and precedence

Resolve a rule for a particular session in this order:

1. **Campaign override** — only when the active campaign section explicitly supplies one.
2. **Scenario-specific rule** — the selected scenario's explicit procedure or exception.
3. **Expansion-specific general rule** — a rule introduced or modified by the applicable expansion.
4. **Integrated core rule** — the Ultimate Edition rule where applicable.

This order determines which applicable instruction is selected; it does not authorise blending contradictory text. Each layer must retain its own source ID and printed page. An override must identify the rule/topic it replaces or qualifies, its scope, and its source.

The Ultimate Edition is the integrated core authority for base game, Lost Legion, Krang and Shades of Tezla. The Apocalypse Dragon rulebook is authoritative for its new mechanics and its explicit later overrides. If two applicable official sources remain in conflict or the source does not resolve a question, mark the result unresolved and surface the source references; do not guess.

Official optional variants are opt-in and remain visibly labelled. A general solo conversion is not a dedicated solo scenario. Community interpretations and house rules are not silently included in official resolution.

## 7. Campaign checkpoint and transition contract

A campaign is a separate aggregate from an individual scenario session. It owns:
- campaign definition ID and content version;
- current section and status;
- ordered branch choices;
- scenario history;
- total stars;
- carried-forward values explicitly defined by that campaign;
- pending between-scenario checklist and confirmations.

Before a campaign scenario starts, persist the chosen branch and the resolved scenario starting conditions. When a scenario completes:
1. persist the final session result;
2. record victory separately from score;
3. calculate campaign stars using the relevant section table;
4. append an immutable scenario-history entry;
5. present only valid next branches;
6. require the player to select and confirm the next branch;
7. create the between-scenario checklist from that branch's explicit carry-over rules;
8. checkpoint the campaign before launching the next scenario.

Do not auto-select a branch or apply carry-over merely because a result screen was opened. A player may resume at the pending checkpoint after closing or refreshing the app.

## 8. Persistence, recovery and migration

Use IndexedDB for session, campaign, event-history and backup records. Keep small user preferences in localStorage only.

Persistence requirements:
- Save after every consequential confirmed event and campaign checkpoint.
- Use a transaction when an event and its resulting state must remain consistent.
- Preserve an event history sufficient to explain how current administrative values were reached.
- Support editing/correcting a mistaken entry without silently deleting the fact that a correction occurred.
- Export all user records as a versioned JSON backup; validate imports before writing.
- Never overwrite existing records on import without an explicit user choice.
- If a saved record references content no longer present, preserve the snapshot and show a clear compatibility warning rather than silently substituting newer rules.
- Migrations must be deterministic, versioned and tested against representative old backups.
- If persistence fails, show an actionable warning and do not claim the event was saved.

A full event-sourcing architecture is not required. The event history is an audit trail for meaningful player-confirmed changes; the current state snapshot remains the fast resume representation.

## 9. Undo and correction

For reversible administrative changes, offer a clear edit or undo path. A correction should:
- identify the affected value/event;
- explain dependent values that will be recalculated;
- require confirmation if it changes a completed scenario or campaign result;
- preserve a correction record in history.

Do not offer a misleading one-step undo for physical actions the app cannot reverse. It can correct the record, not undo the physical game.

## 10. Architecture acceptance criteria

The design and architecture foundation is ready for an app shell only when:

- [ ] The four-layer boundary (reference data, domain state, confirmed events, presentation state) is maintained.
- [ ] Scenario configuration, scenario coordination and opponent engines have separate responsibilities.
- [ ] Standard Dummy, Volkare and Proxy remain distinct; compatibility is data-driven and Proxy is opt-in.
- [ ] All state-changing domain operations are deterministic for a given definition, state and confirmed event.
- [ ] No screen render or navigation action changes game state.
- [ ] Campaign branch choice, victory confirmation, scoring and carry-over are separate explicit steps.
- [ ] Fame and Reputation uncertainties are represented as pending verification, not treated as settled facts.
- [ ] Rule precedence and unresolved-source behaviour are specified.
- [ ] Saved records are versioned and can be exported/imported.
- [ ] A failed save is visible and does not masquerade as success.
- [ ] Data validation and domain acceptance tests can run without a browser.
- [ ] The design tokens and all text/status contrast pairings pass accessibility review.
- [ ] A mobile wireframe/prototype confirms the Play hierarchy and four-destination navigation before feature implementation.

## 11. Deliberate non-goals

- No digital map, pathfinder or physical component inventory.
- No automatic card draw, dice roll or random objective selection in the first release.
- No multiplayer state or cloud synchronisation.
- No automatic victory inference from score.
- No hidden rule resolution where source authority is ambiguous.
- No campaign auto-advance without a player-confirmed branch.
