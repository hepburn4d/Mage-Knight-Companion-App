# Current Application Architecture Map

**As-built snapshot:** v0.5.351
**Purpose:** Record the current implementation boundaries before incremental refactoring. This is an implementation map, not a replacement for the approved target architecture.

## Application composition and navigation

- `index.html` owns the static shell: application root, bottom navigation and build label.
- `js/app.js` is the composition root. It imports view renderers, supplies them to the router and coordinates the campaign-result workflow.
- `js/router.js` owns current-view selection, active navigation state and the navigation events emitted by the views. It receives render functions rather than importing feature modules.
- `tests/router.test.mjs` verifies initial routing, bottom-navigation clicks, delegated in-view navigation, campaign launch, return-to-Play, campaign navigation and listener cleanup.

The router deliberately does not own gameplay state, persistence or rules. A view change is presentation navigation only; it must not advance a game or campaign.

## Current view modules

| Module | Current responsibility |
|---|---|
| `js/play.js` | Play setup and dashboard, session-facing interactions, progression display, opponent controls and campaign result hand-off. |
| `js/reference.js` | Reference browsing and presentation. |
| `js/reference-cards.js` | Reference card content and group definitions. |
| `js/rules.js` | Rule data loading/transformation, filtering, search and rule presentation. |
| `js/turn-sequences.js` | Static turn and gameplay flow guides. |
| `js/campaigns.js` | Campaign definition loading, campaign state, persistence, progression, rendering and interactions. |

These are current implementation responsibilities, not the desired final module boundaries. In particular, Play and Campaigns remain candidates for later separation of presentation from orchestration and domain operations.

## Domain and storage modules

- `js/domain/dummy-player.js`, `volkare.js` and `proxy-player.js` remain distinct opponent engines.
- `js/domain/scoring.js` owns scenario score calculations.
- `js/domain/session-store.js` owns active-session localStorage persistence and backup recovery.
- `js/domain/campaign-store.js` owns the campaign record's localStorage read/write/clear contract; it accepts an injected storage object for isolated tests.
- Campaign state is coordinated by `js/campaigns.js` and persisted through `js/domain/campaign-store.js` in localStorage.
- Reference definitions and scenario/campaign data are loaded from versioned JSON files under `data/`.

## State ownership observed

| State category | Current location | Persistence |
|---|---|---|
| Active game session | Module-level session in `play.js`, saved through `session-store.js` | localStorage with primary/backup recovery |
| Campaign progress | Module-level state in `campaigns.js` | localStorage |
| Current view | `router.js` | Not persisted |
| Search, expanded panels and other view controls | Individual view DOM/module logic | Not persisted |
| Game/reference definitions | JSON data files and loaded module data | Source-controlled files; not mutated by a session |

The current session and campaign stores are separate. This stage does not merge or migrate them. A later persistence stage will define shared repository contracts and schema migrations before changing storage technology.

## Event boundaries

- Campaign view emits `campaign-launch`; the router opens Play with the supplied campaign context.
- Play emits `campaign-result`; the composition root records the result through the campaign module, clears the completed active session and navigates back to Campaigns.
- Play can emit `play-home`; the router returns to the standard Play view.

These events are application coordination signals, not a general-purpose event bus.

## Refactoring constraints

1. Keep the static HTML/CSS/ES-module stack and GitHub Pages deployment.
2. Keep each solo opponent engine independent.
3. Keep domain calculations out of view navigation and presentation.
4. Keep screen changes side-effect free with respect to game progress.
5. Preserve existing session and campaign records during later storage changes.
6. Introduce service boundaries only where they clarify a real workflow; avoid a generic framework or unnecessary abstraction.
7. Move one responsibility at a time and retain regression coverage for existing behaviour.
