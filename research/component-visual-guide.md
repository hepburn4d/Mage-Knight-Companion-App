# Component Visual Guide — The Mage Knight Field Guide

**Status:** Proposed component styling for the visual prototype.
**Parent specification:** [Visual Identity System](visual-identity-system.md).

This guide translates the visual direction into reusable interface patterns. Components should be shared where practical rather than independently restyled on each screen.

## 1. Chapter header

**Purpose:** Establish the page/chapter identity.

- Deep charcoal base with a subtle grain treatment.
- Page title in warm ivory using the display serif.
- Fine antique-gold separator or restrained border.
- Compact eyebrow/context label only when it helps orientation.
- Avoid tall hero banners; mobile gameplay needs its space.

## 2. Parchment surface

**Purpose:** Hold rules, trackers, scenario details and working content.

- Warm parchment base with subtle tonal texture.
- Dark paper-ink text.
- Fine paper-edge border; minimal or no shadow.
- Comfortable internal spacing and clear section hierarchy.
- On mobile, use the available width without nested card-on-card framing.

## 3. Scenario expansion card

**Purpose:** Make scenario choice and expansion provenance obvious.

- Expansion-specific gradient fill.
- Scenario title always visible and readable.
- Expansion name shown as text where the scenario list could be ambiguous.
- Fine darker edge and restrained highlight.
- Entire card is the touch target; minimum 48px height, larger where card content allows.
- Selected state uses an outline/edge and an additional visual cue, not colour change alone.

## 4. Expansion tag

**Purpose:** Identify which expansion a rule, card or reference entry belongs to.

- Compact label with consistent padding and typography.
- Strong expansion colour for the tag fill; accessible foreground chosen after contrast testing.
- Full expansion name where space allows; agreed short label only when necessary.
- Do not colour ordinary words in paragraphs without a clear provenance reason.

## 5. Expansion rule panel

**Purpose:** Highlight an expansion-specific rule, exception or note.

- Light parchment tint derived from the expansion identity colour.
- Coloured left edge, fine border or heading accent.
- Dark readable body text.
- Expansion name in the heading/tag.
- Reserve stronger gradients for short callouts, not long reading passages.

## 6. Functional controls

Buttons, steppers, checkboxes, select controls and confirmation actions remain modern and practical. They may use the material palette and gold accents, but should not imitate antique physical controls so closely that affordance becomes unclear.

- Minimum 44px touch target; 48–56px preferred for frequent actions.
- Clear hover, pressed, selected, disabled and keyboard-focus states.
- Visible labels and values.
- No interaction communicated only by colour.
- Keep destructive actions distinct and confirmed.

## 7. Navigation

- Persistent dark navigation frame.
- Warm ivory labels/icons, muted inactive state and restrained gold selected state.
- Keep text labels visible.
- Respect device safe-area insets and thumb reach.
- Avoid adding decorative navigation layers that consume vertical space.

## 8. Rules content

- Rule title and concise answer first.
- Expansion provenance near the title or relevant paragraph.
- Body text on parchment with comfortable line length and line height.
- Source and printed page remain visible without dominating the content.
- Expansion-specific exception/callout uses the appropriate pale tint.
- Distinguish official rule, scenario exception, variant and interpretation in text as well as styling.

## 9. Play and tracker components

The active Play screen is a working instrument, not a decorative book page. Use parchment panels and chapter framing, but prioritise glanceable numbers, clear state, large touch targets and compact workflows. Expansion colours should only appear where they communicate scenario/campaign provenance.

## 10. Prototype review

Review these components in context on:
1. Scenario Selection — expansion cards and selection state.
2. Rules Reference — expansion tags, rule panels and source citation.
3. Active Solo Play — chapter frame, parchment trackers and practical controls.

The prototype is accepted only when the three screens feel like one coherent field guide and remain faster to use than a heavily ornamented theme.
