# Visual Identity System — The Mage Knight Field Guide

**Status:** Approved direction for prototype development; token values remain subject to contrast and device validation.
**Design reference:** The generated two-screen Scenario Selection / Rules Reference mockup discussed on 17 December 2026.
**Relationship:** Extends [Design Foundations](design-foundations.md); this document is the visual source of truth.

## 1. The north star

The companion should feel like an illustrated field guide or an old book of knowledge opened on a gaming table.

The visual composition has three layers:

1. **The cover and chapter frame:** grainy charcoal/black, antique-gold rules and restrained ornament.
2. **The knowledge pages:** warm, subtly textured parchment with dark, highly legible text.
3. **Expansion illumination:** coloured, softly graduated panels and compact tags that identify the source expansion.

The two-screen reference mockup is the canonical expression of this idea. Future work should preserve its material language, contrast, hierarchy and sense of craft. It is not a requirement to reproduce every decorative detail or its exact layout.

## 2. Material palette

| Token | Starting value | Use |
|---|---|---|
| Obsidian | `#211E1C` | Global frame, chapter/title backgrounds |
| Charcoal grain | `#292522` | Header texture base |
| Dark umber | `#302923` | Raised dark surfaces |
| Antique gold | `#B58A43` | Fine rules, borders, selected details |
| Parchment | `#E5D4B3` | Main reading canvas |
| Warm ivory | `#F3EBD9` | Light text and highlights |
| Paper ink | `#30271E` | Text on parchment |
| Paper edge | `#BCA783` | Parchment borders and separators |

The texture must be subtle. It should enrich the surface, never compete with text or create visual noise. Prefer lightweight CSS gradients and locally stored original textures; avoid large remote background dependencies. A solid-colour fallback must remain attractive when texture assets fail.

## 3. Expansion identity palette

These colours are inspired by the physical expansion boxes supplied in the design discussion. They are intentionally distinct, but the hex values are starting points for prototype tuning rather than exact colour sampling.

| Expansion | Identity | Base token | Intended treatment |
|---|---|---|---|
| Core Game | Burnt orange / amber | `#B96A2C` | Warm orange-to-amber gradient |
| Shades of Tezla | Blue / teal | `#347F9D` | Deep blue-to-teal gradient |
| The Lost Legion | Muted rose pink | `#B65C79` | Rose-to-dusty-pink gradient |
| Krang | Forest green | `#56834B` | Deep green-to-moss gradient |
| The Apocalypse Dragon | Deep purple | `#79518E` | Aubergine-to-violet gradient |

### Application rules

- **Scenario cards:** use a visible expansion-coloured fill, a restrained gradient, a fine darker edge and clear scenario title. The expansion identity should be recognisable at a glance.
- **Rules tags:** use compact coloured labels with the expansion name. Keep them legible and consistent wherever they appear.
- **Rules panels:** use a pale tinted parchment wash derived from the expansion colour, with a stronger coloured edge or heading accent. Do not put long paragraphs on highly saturated fills.
- **Expansion-specific callouts:** use a soft gradient or tinted panel only when the content genuinely applies to that expansion.
- **Mixed-source rules:** show multiple expansion tags or an explicit shared/core label. Never assign a single expansion colour where provenance is ambiguous.
- **Core rules:** identify as Core Game when provenance matters; do not assume an untagged rule is expansion-specific.

### Accessibility

Expansion colour is supplementary, not the only signal. Always retain the written expansion name and, where useful, an icon or other label. Use dark paper-ink text on light tints and white/ivory only on dark fills after contrast testing. Do not assume white text is accessible on every base colour. Check gradients at their lightest and darkest points. Meet WCAG AA for normal text and controls.

Mana colours retain their official game meaning and must not be repurposed as expansion identities or generic app status colours.

## 4. Typography and hierarchy

- **Chapter/page title:** Cinzel or a comparable licensed display serif; ivory on charcoal.
- **Section title:** display serif on parchment, with a fine gold or paper-ink divider where needed.
- **Body and rules:** Inter or a highly legible sans-serif, dark paper ink, comfortable line height.
- **Expansion tag:** compact, high-contrast label; never rely on colour alone.
- **Counters and values:** tabular numerals; functional clarity takes precedence over ornament.

Avoid excessive all-caps, decorative body fonts, text over busy textures and long lines on desktop.

## 5. Texture and ornament

- Charcoal title regions may use a fine grain/noise treatment and a restrained gold edge or separator.
- Parchment may use subtle tonal variation, a faint fibre/grain texture and warm edge shading.
- Expansion fills may use restrained gradients that echo painted cardboard/printed ink.
- Gold is a fine detailing colour, not a thick border around every component.
- Avoid heavy drop shadows, glossy glass effects, neon gradients, excessive corner rounding and ornamental flourishes around frequent controls.
- Do not reuse or extract copyrighted box artwork, card art, logos or character illustrations without permission. The identity should come from original interface treatments, not copied game art.

## 6. Responsive and performance constraints

- The design must work at 320 CSS px without horizontal scrolling.
- Keep title bars compact on mobile; content remains the priority.
- Use textures sparingly and prefer CSS or small local assets over large images.
- Respect reduced-motion preferences. No animation is required to communicate expansion identity.
- Provide solid-colour fallbacks and maintain readability with images disabled.
- Preserve touch targets of at least 44px, with 48–56px preferred for frequent actions.

## 7. Implementation approach

Introduce shared CSS custom properties for material and expansion tokens, then shared visual classes for chapter headers, parchment surfaces, expansion tags, expansion panels and scenario cards. Migrate existing screens incrementally; do not duplicate one-off colour values throughout view stylesheets.

The visual prototype should validate the three representative screens before broad rollout. Game rules, session state, persistence, scoring and opponent logic must remain unchanged during the visual migration.

## 8. Acceptance checklist

- [ ] Scenario cards visibly distinguish all five expansions.
- [ ] Rules show expansion provenance through consistent tags and callouts.
- [ ] Charcoal chapter headings and parchment surfaces feel like one coherent book.
- [ ] Text remains readable on every colour and gradient.
- [ ] Colour is never the sole indicator of expansion or status.
- [ ] Layouts work at 320, 390, 430 CSS px and desktop widths.
- [ ] Existing gameplay behaviour and saved state remain unchanged.
- [ ] The result still resembles the canonical two-screen reference in material, hierarchy and atmosphere.
