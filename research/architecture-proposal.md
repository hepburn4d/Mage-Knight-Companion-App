# Mage Knight Companion — Architecture Proposal

**Status:** Proposed foundation; no application feature implementation has begun.
**Product scope:** Official Mage Knight solo play only.
**Design direction:** Approved hybrid visual direction — dark framework/navigation, parchment content surfaces, modern functional controls.
**Deployment target:** Static GitHub Pages; no backend required for initial release.

## 1. Product boundaries

The physical game remains authoritative for the physical board and components. The companion is a gameplay assistant and administrative tracker.

### App-managed
- Active solo session and scenario selection.
- Round, Day/Night and turn pacing reminders.
- Standard Dummy Player state and automation.
- Optional Proxy Player state when deliberately selected.
- Fame, derived level progression, Reputation and campaign record.
- Scenario objectives, conditions, setup checklist and scoring.
- Campaign branching, choices, between-scenario prompts and history.
- Searchable official rules, glossary, location/site and enemy reference.

### Player-managed / physical game remains authoritative
- Map exploration, tile placement and Hero location.
- Physical cards, deck/discard/hand and card play.
- Wounds and crystals in physical inventory.
- Unit cards, activation and wounds.
- Enemy tokens, site defenders and physical map state.
- Combat, movement and tactical decisions.
- Physical city/site ownership and map markers.

The app may ask the player to confirm a physical event (for example, a city was conquered or the Dragon was defeated) when that event changes a scenario or campaign branch. It must not attempt to maintain a duplicate digital map.

## 2. Information architecture

Mobile-first bottom navigation with four destinations:

1. **Play** — start/resume solo game; active scenario; round/Day-Night; Dummy Player; Fame/level; Reputation; contextual reminders.
2. **Reference** — quick rules, comprehensive searchable rules, icons, locations/sites, enemies, terms and source citations.
3. **Guides** — setup, round flow, turn sequence, combat and scenario-specific walkthroughs.
4. **Campaigns** — create/resume campaign, branching path, scenario history, star totals, Reputation record and carry-over checklist.

Character progression lives within Play, not as a separate destination. A campaign started from Campaigns launches the relevant scenario in Play and returns results to the campaign record.

## 3. Core data domains

Keep game content separate from UI and application state.

### Reference content
- Rules and procedures.
- Scenarios and scenario variants.
- Campaigns, sections, branches and outcomes.
- Heroes and Hero-specific scenario setup.
- Locations/sites and enemies.
- Icons/assets and glossary terms.
- Sources and provenance.

### Runtime state
- Active game: selected Hero, scenario, mode, current Round, Day/Night, turn position and status.
- Separate immutable reference definitions, domain state, player-confirmed physical events and transient presentation state.
- A versioned resolved scenario context, created at session start, so a saved session retains the rule/configuration version under which it began.
- Fame, Fame level and level-up events; Reputation track position and modifier. Derive level only from the fully verified Fame-track threshold table; until that is complete, store the player's confirmed level separately from Fame.
- Standard Dummy Player: Hero identity, Deed deck/discard counts, crystal inventory, tactic selection, round-end state and Solo Skill offer state where required.
- Proxy Player: selected Hero, map position supplied by player, objective card, crystals, Shield markers, deck state and completed objective (only when variant selected).
- Campaign: selected branch, current section, scenario results, score/stars, victory, Reputation end position, choices and carry-over confirmations.

Physical card identities and map coordinates should not be stored unless a specific official solo mechanism requires them for automation. The Proxy Player does require player-entered map/target information if the companion is to calculate its movement; that is a later design choice, not part of the standard Dummy Player.

## 4. Data model principles

Each official rule/scenario record should include:
- Stable ID, title and category.
- Expansion / edition.
- Rule text summary and keywords.
- Source document, printed page, and authority class.
- Related rule/scenario IDs.
- Official status and effective version.
- Structured procedures where the app needs to calculate or prompt.
- Exceptions, campaign overrides and variant applicability.

Scenario records should keep these concerns separate:
- Setup and component selection.
- Solo opponent type and setup.
- Tactic-selection procedure.
- Special turn/round procedures.
- Round limit and end trigger.
- Victory condition.
- Scoring formula.
- Hero-specific modifiers.
- Campaign-specific overrides.

Campaign records should refer to scenario IDs rather than copying scenario data. Campaign sections contain choices, conditions, setup overrides, score-to-stars tables and next-section logic.

## 5. Application architecture

Use plain HTML, CSS and JavaScript with ES modules.

Suggested structure:

```
/
  index.html
  assets/
    icons/
    images/
    fonts/
  css/
    tokens.css
    base.css
    layout.css
    components.css
    views.css
  js/
    app.js
    router.js
    state/
      session-store.js
      persistence.js
    domain/
      fame-progression.js
      reputation.js
      round-flow.js
      dummy-player.js
      proxy-player.js
      campaign-engine.js
      scoring.js
    ui/
      components/
      views/
  data/
    heroes/
    rules/
    scenarios/
    campaigns/
    references/
  research/
    sources/
    source-register.md
    core-solo-systems.md
    solo-systems.md
```

This is a proposed logical layout; actual folders can be adjusted as the data register matures.

### Responsibilities
- **Data:** versioned JSON definitions, no UI or runtime logic.
- **Domain:** pure scenario coordination, rules calculations and state transitions, testable without DOM.
- **Opponent engines:** distinct Standard Dummy, Volkare and optional Proxy procedures; no generic opponent logic that erases their differences.
- **State:** active session, campaign aggregate and confirmed-event history; persistence adapters.
- **UI:** reusable components and views, no embedded rules calculations; navigation/rendering never advances game state.
- **Search:** client-side index built from rule/scenario/reference JSON.
- **Persistence:** IndexedDB for structured game/campaign records; localStorage only for lightweight preferences. Export/import JSON backup to protect user records.

### Offline and hosting
- Static files served from GitHub Pages.
- PWA service worker to cache the app shell and approved data for offline use.
- No accounts, backend or telemetry required for the initial release.
- User data remains on the device; provide export/import and clear-data controls.

## 6. Design system foundation

### Visual direction
- Obsidian / dark leather for navigation and framework.
- Parchment and aged ivory for reading surfaces.
- Burnished gold for primary actions and emphasis.
- Functional success, warning, danger and information colours used sparingly.
- Mana colours retain their game meaning and must not be repurposed for generic status.

### Typography
- Display serif for section and page titles (Cinzel or a comparable licensed font).
- Highly legible sans-serif for body, labels and controls.
- Tabular numerals for scores, Fame, rounds and counters.

### Interaction principles
- One clear page title and one primary action per view.
- Progressive disclosure: show the next relevant action, reveal detailed rules on demand.
- Prefer a clear icon-only or text-only action; do not duplicate icon and label unnecessarily.
- Touch targets suitable for mobile use; keep frequent controls near the lower portion of the screen.
- Persistent bottom navigation.
- Colour is supplementary; never use colour alone to communicate state.
- Every rule reference should expose its source and page.

## 7. Proposed implementation sequence (after design and architecture approval)

1. Finalise official source register and scenario catalogue.
2. Complete core progression, round flow and solo opponent data models.
3. Complete rules/scenario/campaign JSON structures and validation.
4. Build design-system shell and navigation.
5. Implement Reference search and rule detail.
6. Implement Play session and progression trackers.
7. Implement standard Dummy Player.
8. Implement scenario guide and scoring.
9. Implement Apocalypse Dragon campaign engine.
10. Add optional Proxy Player only after the standard experience is stable.
11. Test on mobile, desktop and offline; validate persistence and import/export.

## 8. Source-backed data constraints\n\n- The official walkthrough confirms the level 2 threshold at 3 Fame and level 3 at 8 Fame. A photograph of the physical board has been used to transcribe row starts for levels 4–10 into `data/progression/core-progression.json`; these values still require cross-check against the owner's physical board before implementation.\n- Fame level-up rewards alternate: even levels grant a Skill and Advanced Action; odd levels beginning at level 3 grant a Command token and update Hero statistics. Hero statistics are Hero-specific and read from the physical Level tokens.\n- The Reputation modifier is determined by the exact track space. A board photograph has been used to transcribe the sequence of modifier spaces, including L/H duplicates; cross-check against the owner's physical board before implementation. Store track position and L/H notation, not only the numeric modifier.\n\n## 9. Decisions deliberately deferred

- Whether Proxy Player automation should calculate movement or merely guide the physical procedure.
- Whether scenario scoring should be fully calculated or use guided manual inputs for Achievement categories.
- Exact reference navigation hierarchy and the treatment of locations/enemies as first-class sections.
- The exact set of supported Hero expansions and edition combinations, pending official source verification.

These are not blockers to continuing source research and data modelling.
