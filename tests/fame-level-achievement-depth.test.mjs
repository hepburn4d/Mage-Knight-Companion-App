import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { calculateStandardAchievements, calculateScenarioScore } from "../js/domain/scoring.js";

const core = JSON.parse(await readFile(new URL("../data/rules/core-reference.json", import.meta.url), "utf8"));
const achievementSource = JSON.parse(await readFile(new URL("../data/scoring/standard-achievements.json", import.meta.url), "utf8"));
const records = new Map(core.records.map((record) => [record.id, record]));
const fame = records.get("fame-level-progression");
const endTurn = records.get("end-of-turn");
const final = records.get("final-scoring");

assert.ok(fame && endTurn && final, "Fame, End of Turn and final Achievement references must exist");
assert.equal(fame.source_id, "ultimate_edition_rulebook_2018");
assert.ok(fame.supporting_source_ids.includes("ultimate_edition_walkthrough_2018"));
assert.ok(fame.supporting_source_ids.includes("community_qa_2026_12_09"));
assert.ok(fame.printed_pages.includes(11), "Rulebook End of Turn Level Up procedure must be sourced");
const fameText = fame.procedure.join(" ");
const fameExceptions = fame.exceptions.join(" ");
assert.match(fameText, /immediately move your Shield token forward/);
assert.match(fameText, /Crossing a printed line into a new row grants one Level Up/);
assert.match(fameText, /Level Ups are not resolved at the moment Fame is gained/);
assert.match(fameText, /after combat rewards and before drawing new cards/);
assert.match(fameText, /odd-numbered levels 3, 5, 7 and 9/);
assert.match(fameText, /even-numbered levels 2, 4, 6, 8 and 10/);
assert.match(fameText, /cannot advance beyond level 10/);
assert.match(fameText, /no further Level Up bonuses are gained/);
assert.match(fameExceptions, /printed p\.17/);
assert.match(fameExceptions, /Compendium clarification \(printed p\.34/);
assert.match(fameExceptions, /partially attended PvP combat/);
assert.match(endTurn.procedure.join(" "), /resolve each Level Up now/);

assert.equal(final.source_id, "ultimate_edition_walkthrough_2018");
assert.ok(final.supporting_source_ids.includes("ultimate_edition_rulebook_2018"));
assert.ok(final.supporting_source_ids.includes("community_qa_2026_12_09"));
const finalText = final.procedure.join(" ");
assert.match(finalText, /after the game has concluded and all final turns are complete/);
assert.match(finalText, /move each player's Shield token along the Fame track/);
assert.match(finalText, /Ignore any Level Ups at this stage/);
assert.match(final.exceptions.join(" "), /Achievement points, but ignore Level Ups/);

assert.equal(achievementSource.scope, "official_solo_scoring");
assert.equal(achievementSource.source.primary.id, "ultimate_edition_walkthrough_2018");
assert.deepEqual(achievementSource.source.primary.printed_pages, [19]);
assert.equal(achievementSource.source.solo_title_exception.id, "community_qa_2026_12_09");
assert.equal(achievementSource.source.level_cap_clarification.id, "community_qa_2026_12_09");
assert.equal(achievementSource.solo_title_rules.award_titles, false);
assert.equal(achievementSource.solo_title_rules.exclude_greatest_beating_title_penalty, true);

const input = {
  spells: 1, advancedActions: 1, artifacts: 1, crystals: 2,
  unwoundedUnitLevels: 0, woundedUnitLevels: [1, 3, 4],
  conquerorShields: 1, adventurerShields: 1, woundCards: 2
};
const categories = calculateStandardAchievements(input);
assert.deepEqual(categories.map((entry) => entry.value), [3, 3, 3, 2, 2, -4],
  "Solo Achievement points use the six standard category formulas; wounded Unit levels are halved and rounded down individually");

const solo = calculateScenarioScore({
  fame: 10,
  scoring: { base: "Fame", achievements: "standard", titles: false },
  achievements: input
});
assert.equal(solo.total, 19, "Solo score is base Fame plus category points only; no category-title bonuses or Level Up rewards are added");
assert.equal(solo.achievements.length, 6);
assert.deepEqual(solo.bonuses, []);

console.log("Fame, Level Advancement and Achievement timing tests passed.");
