# Design Foundations — Visual and Interaction System

**Status:** Ember & Obsidian direction approved; prototype styling in review.
**Approved direction:** Hybrid — dark framework/navigation, parchment content surfaces, modern functional controls.
**Version:** v0.2.0 · Ember & Obsidian

## 1. Design intent

The interface should feel like a well-made Mage Knight field journal and campaign instrument, not a fantasy-themed website. Visual atmosphere belongs in the frame, materials, typography and restrained ornament. The gameplay controls must remain modern, obvious and fast.

Priority order:
1. At-a-glance clarity during a live game.
2. Fast, low-friction input and progression.
3. Clear distinction between official rules, scenario instructions and player-entered state.
4. Immersive visual identity without sacrificing readability.
5. Consistent mobile and desktop behaviour.

## 2. Colour tokens

Initial palette values are design candidates, not yet locked implementation values.

| Token | Value | Purpose |
|---|---|---|
| Obsidian | `#211C1B` | Main app frame, bottom navigation and dark surfaces |
| Dark umber | `#382923` | Raised panels, cards and secondary dark surfaces |
| Ember | `#C66A27` | Primary actions, active controls and warm highlights |
| Antique gold | `#D4AD68` | Borders, selected states, icons and key emphasis |
| Blood crimson | `#762E30` | Combat, destructive and high-risk states |
| Ancient parchment | `#E9D9B9` | Main reading and working surfaces |
| Warm ivory | `#F4EAD5` | Light text on dark surfaces |
| Success | `#56815C` | Completed / successful state |
| Warning | `#C28A35` | Caution / pending decision |
| Information | `#54849A` | Neutral information / help |

The palette is inspired by the supplied fantasy artwork: ember-lit orange, near-black armour, antique gold filigree, deep crimson and warm illuminated parchment. The dark framework carries the atmosphere; parchment remains the primary long-form reading surface. Orange is an accent, not a page background.

### Contrast check

Calculated WCAG contrast for the principal pairings:
- Warm ivory on Obsidian: 12.11:1.
- Ancient parchment on Obsidian: 12.11:1.
- Warm ivory on Dark umber: 10.00:1.
- Obsidian on Antique gold: 8.00:1.
- Very dark text (`#171211`) on Ember: 4.86:1.
- Blood crimson on Ancient parchment: 6.85:1.

Use very dark text (`#171211`) on Ember primary buttons. Do not use Ember text on parchment; its contrast is insufficient. Status colours should be paired with text, shape or icons and not used as the only status cue. Recheck every final component pairing at WCAG AA when the production token stylesheet is introduced.

Mana colours are reserved for their game meaning. They are not generic app status colours.

## 3. Typography

- Display: Cinzel or a comparable display serif with a suitable licence. Use for page and section titles only.
- Body: Inter or a comparable highly legible sans-serif.
- Numeric: tabular numerals from the body family for Fame, Reputation, round count, score and counters.
- Rule content: body family, generous line-height and restrained line length.
- Avoid all-caps for long labels and paragraphs.

Fonts should be self-hosted only if licence terms permit; otherwise use a system fallback stack. Do not add a third-party font dependency that blocks offline use.

## 4. Layout and navigation

### App frame
- Full-height application shell.
- Dark header/frame and persistent bottom navigation.
- Parchment reading and working surfaces.
- Content width remains comfortable on desktop; mobile uses the full available width with consistent edge spacing.
- Respect device safe areas.
- No horizontal scrolling for core flows.

### Primary navigation
Four bottom destinations:
- Play
- Reference
- Rules
- Campaign

Use one icon per destination, with a short text label. The selected destination uses a restrained gold treatment. Keep labels visible; icon-only navigation would make less familiar sections harder to identify.

### Page hierarchy
- One page title.
- One short context line only when it adds necessary information.
- One primary action.
- Secondary actions are visually quieter.
- No repeated title in a card immediately beneath the page title.
- Avoid decorative section descriptions and explanatory paragraphs where a clear label is enough.

## 5. Reusable component inventory

| Component | Purpose | Behaviour |
|---|---|---|
| AppHeader | Page identity and contextual actions | Compact; no redundant title |
| BottomNavigation | Four primary areas | Fixed, safe-area aware |
| SectionHeading | Establish a content group | Title only unless context is essential |
| PrimaryAction | Main action on a view | High contrast, generous touch target |
| SecondaryAction | Supporting action | Text or icon, not both by default |
| StatusPill | Success, pending, failed, optional/variant | Text + shape/icon; never colour alone |
| ProgressTrack | Fame / Reputation / campaign progress | Exact source positions; keyboard and touch operable |
| CounterControl | Fame, score, rounds, crystals only where app-managed | Large current value; clear increment/decrement |
| ScenarioCard | Scenario choice | Name, expansion, solo opponent and length; no promotional copy |
| RuleResult | Rule answer or procedure | Concise summary, expandable detail, source/page |
| SourceCitation | Provenance | Document name and printed page |
| Checklist | Setup/carry-over procedure | Explicit completion state; never silently mark complete |
| DecisionPanel | Branch or scenario choice | Clear alternatives and consequence |
| ModalSheet | Confirm consequential changes | Mobile bottom sheet; desktop dialog |
| SearchField | Rules/scenario search | Fast local search, clear/reset |
| EmptyState | No active session / no campaign | One clear next action |

## 6. Interaction rules

- Buttons should have a comfortable minimum 44px touch target.
- Inputs must have visible labels and clear current values.
- Numeric controls should support direct entry as well as stepper actions where useful.
- Destructive actions require confirmation.
- Do not auto-advance a campaign after a scenario result; show the branch and ask the user to confirm the selected next path.
- Distinguish player confirmation of physical events from values the app calculates.
- Use undo or edit for recent tracker changes where practical.
- Preserve a visible path back to the active session.
- Keep frequent actions low on the screen for thumb reach.
- No forced onboarding or long wizard; start a solo game with a short scenario/Hero selection flow.

## 7. Play screen hierarchy

The active Play screen should prioritise:
1. Scenario name and current Day/Night + Round.
2. Immediate next step or relevant solo-opponent prompt.
3. Fame and level; Reputation.
4. Dummy/Volkare/Proxy state, depending on scenario.
5. Scenario objective and end condition.
6. Supporting reference links and scoring.

Only the relevant opponent engine is shown. Do not display empty panels for engines that are not in use. Physical board state remains outside the app.

## 8. Reference and Rules

### Reference
- Reference contains Reference Cards and Turn Sequences as internal sections.
- Reference Cards cover the supplied Quick Reference Sheet sections with reserved icon-art placeholders.
- Rules remains a separate searchable destination, with source/page immediately available.
- Distinguish core rules from scenario overrides.
- Show expansion/variant applicability.
- Provide a deeper rule detail view without forcing the user to navigate through a hierarchy.

### Guides
- Setup and round sequence use step-by-step checklists.
- Scenario guides show only relevant setup, exceptions, end conditions and scoring.
- Keep full explanatory prose in the expanded view; the live-play view should be brief.

## 9. Asset library requirements

Every asset record must include:
- Stable ID and descriptive name.
- Category and search tags.
- File path and format.
- Transparency / background requirements.
- Source and provenance.
- Copyright / licence / permission status.
- Intended app use.
- Whether the asset is original, official game art, or third-party.

SVG is preferred for original interface icons. Use raster artwork for illustrations or source imagery only where permitted. Do not extract, trace or redistribute official card art, board graphics, logos or third-party icons until reuse rights are established. An asset's presence in an uploaded PDF does not grant permission to redistribute it.

## 10. Responsive behaviour

- Mobile: one-column layout; fixed bottom navigation; key tracker controls in easy thumb reach; compact cards.
- Tablet: one-column or restrained two-column layout depending on content.
- Desktop: wider reading column and optional supporting panel; do not simply stretch mobile cards.
- Test portrait and landscape, text zoom, keyboard focus, reduced motion and high-contrast settings.

## 11. Design review gate

Before implementation, a mobile-first wireframe should demonstrate the Play hierarchy, four-destination navigation, setup flow, active session, rules lookup and campaign checkpoint. The prototype must be checked at narrow mobile widths, with text zoom and keyboard focus, and should validate the hierarchy rather than introduce new feature scope. All text/status token pairings must pass WCAG AA contrast checks before they are locked in CSS.

## 12. Deliberate exclusions

- No multiplayer dashboard or session coordination.
- No digital map or duplicate tracking of physical pieces.
- No fan-made scenarios or house-rule content in the official rules catalogue.
- No ornamental animation that slows a live-play interaction.
- No mandatory account, cloud sync or backend.
