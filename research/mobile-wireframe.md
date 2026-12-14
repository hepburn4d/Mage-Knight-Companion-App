# Mobile Wireframe — First Design Review

**Status:** Low-fidelity design proposal; no application UI code.
**Target viewport:** 390 × 844 CSS px, portrait; verify at 320 px and 430 px.
**Visual direction:** Dark Obsidian/leather frame, parchment working surfaces, restrained gold emphasis.
**Navigation:** Play · Reference · Guides · Campaigns.

This document describes layout and behaviour, not final visual styling. Dimensions are indicative and should be tested in a clickable prototype before implementation.

## 1. Shared mobile frame

```text
┌──────────────────────────────────┐
│ MK mark                 [context]│  compact dark header
├──────────────────────────────────┤
│                                  │
│          PAGE CONTENT            │  parchment surface
│                                  │
│                                  │
├──────────────────────────────────┤
│  Play  Reference  Guides  Campaigns│  fixed bottom navigation
└──────────────────────────────────┘
```

- Header height target: 48–56 px, with no repeated page title.
- Bottom navigation target: 64 px plus device safe-area inset.
- Main content scrolls independently; bottom navigation remains available.
- Use one icon and one short text label per destination.
- Keep at least 16 px horizontal content padding at narrow widths.
- The active session context may appear in the header as a compact icon/status, not a second navigation row.

## 2. Play — no active session

```text
┌──────────────────────────────────┐
│ Mage Knight                 [⋯]  │
├──────────────────────────────────┤
│                                  │
│  PLAY                            │
│                                  │
│  ┌────────────────────────────┐  │
│  │                            │  │
│  │       START SOLO GAME      │  │
│  │                            │  │
│  └────────────────────────────┘  │
│                                  │
│  RECENT                           │
│  No saved game                   │
│                                  │
│  [Resume] appears here when      │
│  an active session exists       │
│                                  │
├──────────────────────────────────┤
│ Play  Reference  Guides Campaigns│
└──────────────────────────────────┘
```

Primary action: Start Solo Game. If a session exists, Resume becomes the primary action and Start New Game is secondary. Do not show empty tracker panels before a scenario is selected.

## 3. Play — setup flow

Use a short sequence with a persistent progress indicator, not a long multi-page wizard.

```text
┌──────────────────────────────────┐
│ ‹ Play                 1 of 3    │
├──────────────────────────────────┤
│ NEW SOLO GAME                    │
│                                  │
│ SCENARIO                         │
│ [Choose official solo scenario]  │
│                                  │
│ HERO                             │
│ [Choose Hero]                    │
│                                  │
│ OPPONENT                         │
│ Standard Dummy Player            │
│ (scenario default)               │
│                                  │
│ Optional variant                │
│ [ ] Proxy Player (if supported)  │
│                                  │
│                                  │
│              [Continue]          │
├──────────────────────────────────┤
│ Play  Reference  Guides Campaigns│
└──────────────────────────────────┘
```

- Scenario selection controls available opponent choices and any scenario-specific setup steps.
- When the user starts from Campaigns, scenario and campaign section are preselected from the saved branch; do not send the user through an unrelated new-game flow.
- Hero selection should display only the relevant official Hero set for the selected product/edition context.
- Proxy Player is hidden unless the scenario is recorded as compatible; never selected by default.
- Tactic choice, Dummy Hero, physical card/deck setup and random selections are player-owned tasks presented in the setup checklist.
- The final setup step shows a concise checklist and explicit Start Game action. Starting a game snapshots the resolved scenario context.

## 4. Play — active session

```text
┌──────────────────────────────────┐
│ Mage Knight          [Reference] │
├──────────────────────────────────┤
│ FIRST RECONNAISSANCE              │
│ DAY                         ROUND 1│
│                                  │
│ NEXT                             │
│ Dummy Player — reveal 3 cards    │
│ [Show procedure]                 │
│                                  │
│ PROGRESSION                      │
│ ┌──────────────┐ ┌─────────────┐ │
│ │ FAME         │ │ REPUTATION  │ │
│ │     12       │ │    0L       │ │
│ │ Level: ?     │ │ Modifier 0  │ │
│ │ [−] [+]      │ │ [Adjust]    │ │
│ └──────────────┘ └─────────────┘ │
│                                  │
│ ROUND                            │
│ [Day / Night]        [End Round] │
│                                  │
│ OBJECTIVE                        │
│ Conquer the city                 │
│ [View scenario]                  │
│                                  │
│                                  │
├──────────────────────────────────┤
│ Play  Reference  Guides Campaigns│
└──────────────────────────────────┘
```

The level is deliberately shown as unconfirmed. Until the physical Fame track has been verified, the prototype must not infer a level from provisional thresholds; show a player-confirmed value or a pending-verification state.*

- The top section answers: which scenario, what day/round, what should I do next?
- Show only the selected opponent panel. Never show blank Dummy/Volkare/Proxy panels.
- Fame and Reputation are prominent but secondary to the immediate procedural prompt.
- Physical actions use a prompt followed by a confirmation control. Example: "Flip up to 3 cards" then "I've flipped them" and optional result entry where required.
- Do not make End Round a primary button unless the official flow and player's confirmed state permit it.
- Use a compact undo/edit affordance for the latest administrative entry.

## 5. Reference — search first

```text
┌──────────────────────────────────┐
│ Mage Knight                      │
├──────────────────────────────────┤
│ REFERENCE                        │
│                                  │
│ [Search rules, cards, sites…]    │
│                                  │
│ QUICK ACCESS                     │
│ Round sequence   Fame & level    │
│ Combat           Reputation      │
│ Movement         Wounds           │
│                                  │
│ RECENTLY VIEWED                  │
│ (optional, only when populated)  │
│                                  │
├──────────────────────────────────┤
│ Play  Reference  Guides Campaigns│
└──────────────────────────────────┘
```

Search results should present the concise answer and source/page immediately. Full detail expands inline or opens a focused detail view. Expansion applicability and official/variant status must be visible without overwhelming the summary.

## 6. Guides — procedural, not encyclopaedic

```text
┌──────────────────────────────────┐
│ Mage Knight                      │
├──────────────────────────────────┤
│ GUIDES                           │
│                                  │
│ SETUP                            │
│ Start a solo game                │
│                                  │
│ GAME FLOW                        │
│ Round sequence                   │
│ Player turn                      │
│ Combat                           │
│                                  │
│ SOLO SYSTEMS                     │
│ Standard Dummy                   │
│ Volkare                          │
│ Proxy Player                     │
│                                  │
│ SCENARIO GUIDES                  │
│ Based on selected expansions     │
├──────────────────────────────────┤
│ Play  Reference  Guides Campaigns│
└──────────────────────────────────┘
```

Guide steps should support explicit checklist completion. The player can leave and return without losing progress. Guides link to detailed rules but should not duplicate the Reference library.

## 7. Campaigns — overview and checkpoint

```text
┌──────────────────────────────────┐
│ Mage Knight                      │
├──────────────────────────────────┤
│ CAMPAIGNS                        │
│                                  │
│ APOCALYPSE DRAGON                │
│ ┌────────────────────────────┐   │
│ │ Short Campaign             │   │
│ │ [Start]                    │   │
│ └────────────────────────────┘   │
│ ┌────────────────────────────┐   │
│ │ Long Campaign              │   │
│ │ [Start]                    │   │
│ └────────────────────────────┘   │
│                                  │
│ ACTIVE CAMPAIGN                  │
│ Section 3 · awaiting path choice │
│ [Resume checkpoint]              │
├──────────────────────────────────┤
│ Play  Reference  Guides Campaigns│
└──────────────────────────────────┘
```

A pending campaign checkpoint takes precedence over a generic campaign landing screen. It states the choice required and the consequence/carry-over in concise language. The user explicitly confirms the branch before the next scenario is created.

## 8. Shared confirmation sheet

```text
┌──────────────────────────────────┐
│                                  │
│ CONFIRM PHYSICAL RESULT          │
│                                  │
│ Have you conquered the city?     │
│                                  │
│ This updates the scenario state. │
│                                  │
│ [Not yet]        [Yes, confirm]  │
└──────────────────────────────────┘
```

Use for consequential physical events, campaign victories, branch choices, abandoning a session and destructive record changes. Routine counter adjustments should not be interrupted by a modal. Explain the consequence in one sentence.

## 9. Responsive and accessibility checks

- At 320 px width, no horizontal scrolling; cards stack and numeric controls remain usable.
- At 200% text zoom, content remains readable and controls do not overlap.
- All actions are keyboard reachable with a visible focus indicator.
- Touch targets are at least 44 × 44 CSS px where practical.
- Colour is never the only signal for selected, pending, completed or failed states.
- The status colours are not used as small text on parchment until contrast-safe variants are selected.
- Reduced-motion preference is respected; no information depends on animation.
- On desktop, content may use a wider reading column, but the mobile information hierarchy is retained.

## 10. Prototype acceptance tasks

The clickable prototype should let a reviewer complete these tasks without explanation:

1. Start a solo game and identify the next required setup step.
2. Resume an active session and find the current round/day.
3. Record a Fame or Reputation adjustment and correct a mistaken entry.
4. Find a rule and identify its source/page and expansion applicability.
5. Complete a guide checklist and return later.
6. Resume a campaign checkpoint and understand the available branch choices.
7. Confirm a physical event without implying the app performed that physical action.

No application feature implementation begins until these tasks can be completed clearly in a prototype and the source/component verification caveats are represented accurately.
