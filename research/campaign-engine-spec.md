# Campaign Engine — Domain Specification

**Status:** Data/domain design only; no campaign UI or executable feature code yet.
**Primary source:** Owner-supplied *Apocalypse Dragon Campaign Book* photographs, printed pp.1–8; official *Apocalypse Dragon* rulebook p.21 for between-scenario setup.
**Structured source:** `data/campaigns/apocalypse-dragon-campaigns-solo.json`.

## 1. Campaign record

A campaign instance is a player's saved progress through one campaign definition.

Required fields:
- `id`: unique instance ID.
- `campaign_definition_id`: `short_apocalypse` or `long_council_of_the_void`.
- `status`: active / completed / abandoned.
- `current_section_id`.
- `selected_path`: ordered list of choices made, each tied to a section and choice ID.
- `scenario_history`: ordered records of completed scenarios.
- `total_stars`: sum of stars earned in completed campaign scenarios.
- `created_at`, `updated_at`.
- `schema_version`.

## 2. Scenario history record

For each campaign scenario, preserve:
- Scenario ID and campaign section ID.
- Selected branch/choice ID.
- Hero.
- Starting Fame level and any campaign starting-level modifier.
- Starting faction tokens and variants.
- Scenario result: victory / not victorious.
- Scenario score.
- Campaign stars awarded.
- Exact Reputation track position at scenario end, including L/H notation where applicable.
- Confirmed physical outcome required for branching (e.g. Dragon defeated).
- Scenario completion date (optional).
- Notes (optional).

Do not infer victory from score thresholds. The Campaign Book explicitly says a non-victory earns one star regardless of score. Victory must be a separate user-confirmed result.

## 3. Campaign transition algorithm

1. Load the current section and present only valid choices.
2. Player selects a path; persist the choice before launching the scenario.
3. Resolve campaign-specific starting conditions and variants.
4. Launch the selected scenario in the Play session.
5. At scenario end, collect the victory result and score.
6. If not victorious, award exactly one campaign star. If victorious, evaluate the section's inclusive score bands.
7. Record the exact ending Reputation track position. Preserve L/H when the printed modifier appears on two different spaces.
8. Add awarded stars to campaign total.
9. Evaluate branch conditions (e.g. Dragon defeated / not defeated) and determine next section.
10. Present the next section and campaign carry-over checklist. Do not silently begin the next scenario.
11. Before starting the next scenario, confirm the higher-level procedure and campaign-specific adjustments have been completed physically.

## 4. Higher-level carry-over checklist

The Campaign Book p.2 and Apocalypse Dragon rulebook p.21 establish this between-scenario process:

- Select cards for the new scenario from those still available from the previous scenario.
- Handle Skills according to normal Starting at a Higher Level rules.
- Apply the campaign's specified starting level and permitted Faction tokens; crystals may always be bought.
- Remove Wounds from the deck.
- Return basic Action cards thrown away or stolen to the deck.
- Return other thrown-away cards (including disbanded Units, Artifacts used for their strong effect, and thrown-away Deed cards) to their respective decks.
- Ensure Banner Artifacts start in the deck, not attached to a Unit.
- Move the Reputation Shield three spaces toward 0, stopping at 0; apply the next scenario's starting Reputation bonus after this adjustment.

The app should present this as a player-confirmed checklist. It must not attempt to track the physical deck or Unit inventory.

## 5. Score band model

Each score band is an inclusive tuple:

`[minimum_score, maximum_score, stars]`

- `null` minimum means no lower bound.
- `null` maximum means no upper bound.
- The bands must not overlap and must cover all integer scores.
- On a victory, the score determines the star award.
- On a non-victory, override score bands and award exactly one star.

The campaign data uses this normalized format. This avoids the earlier inconsistent two-value/three-value row shape.

## 6. Branch graph requirements

The graph must be complete and have no dangling references:
- Every section's next section ID must exist.
- Every branch outcome target must exist.
- Every scenario reference must resolve to the official solo scenario catalogue.
- Terminal sections have no next section.
- All paths must terminate or have an explicit retry loop.
- The Short Campaign's S3 Dragon result branches to S4 (victory) or S5 (defeat); both are terminal campaign endings.
- The Long Campaign's L4 Dragon result branches to L5 (victory) or L6 (defeat); both continue to L7.
- L7 has three paths. Path A offers a choice of Solo Conquest or Solo Blitz; B uses Solo Conquest Challenge; C uses The Fractured Lands.

## 7. Campaign variants and scenario overrides

Store campaign overrides separately from base scenario definitions:
- Starting level.
- Round-limit reduction.
- Faction token allowance.
- Optional scenario variants (Horsemen's Horses, Mage Knight in a City).
- Dragon head level +1 modifier and its application to lair combat and attacks each Round.
- Any special scoring thresholds.

Do not edit the underlying scenario record when a campaign applies an override. Merge the override at session creation and retain both source references in the active scenario context.

## 8. Current validation results

- Two campaign definitions.
- Thirteen total sections.
- Eighteen scenario references/options resolve to the official solo scenario catalogue.
- All normalized score bands have three values, valid star values and non-inverted bounds.
- Additional graph validation is still required for all transition targets and complete coverage of integer score values.
