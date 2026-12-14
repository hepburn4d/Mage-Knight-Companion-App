# Clickable design prototype

**Status:** Design exploration only; not production application code.

## Open it

Open `prototype/index.html` in a browser, or use the repository's GitHub Pages URL with `/prototype/` if Pages is configured to publish the repository root. No deployment or browser test is implied by this commit.

## UX direction reinforced by first review\n\n- Remove decorative prototype chrome and navigation icons; use words for navigation.\n- Keep dashboard entry points direct: one primary “Set up a solo game” action, then concise text-only links to Reference and Guides.\n- Remove explanatory copy where the control or heading already communicates the purpose. Apply this minimal-copy principle consistently across screens.\n\n## What it demonstrates

- The four-destination navigation: Play, Reference, Guides and Campaigns.
- A compact solo scenario and Hero setup.
- An active session with Fame entry and an explicit physical-board confirmation for level and Reputation.
- A Standard Dummy turn prompt with initial flips, last-card colour selection and capped bonus flips.
- A campaign checkpoint and illustrative branch choice.
- Responsive dark framework / parchment panel styling and touch-sized controls.

## Deliberate boundaries

- This is not a playable game, authoritative rules engine or production app shell.
- Scenario, campaign and reference content is illustrative and incomplete.
- Dummy deck state is a small interaction demonstration; it does not implement all round setup, shuffle, tactic or Hero-skill rules.
- State exists only in memory and is lost on refresh.
- Fame and Reputation automation remain disabled pending physical component verification.
- No map, cards, combat, units or physical tactical decisions are simulated.

## Review tasks

1. Start a session and check whether setup feels short enough to use at the table.
2. Record Fame and notice whether the physical level confirmation is clear.
3. Resolve a Dummy turn with three initial flips and a matching crystal.
4. Repeat with fewer than three cards remaining; confirm that the End of Round message is not shown until the next Dummy turn.
5. Visit Reference, Guides and Campaigns, then return to Play.
6. Repeat at a narrow mobile viewport and a desktop viewport.

## Questions for the design gate

- Is the bottom navigation clear and appropriately sized?
- Does the active Play screen prioritise the information needed most often?
- Is the Dummy Player interaction understandable without excessive explanation?
- Should campaign progress live under Campaigns only, or should the active Play screen surface a campaign checkpoint?
- Which parts of the setup should be remembered as defaults between sessions?

## Known prototype issue to address before design sign-off

The initial visual demo is a conversation aid, not an accessibility-complete implementation. Keyboard focus treatment, reduced-motion behaviour, contrast measurement and screen-reader testing remain to be completed during the production design/system stage.
