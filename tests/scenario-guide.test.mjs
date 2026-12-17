import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolveScenarioInheritance, scenarioGuideSections } from "../js/scenario-guide.js";

const volkare = JSON.parse(await readFile(new URL("../data/scenarios/volkare-solo.json", import.meta.url), "utf8"));
const blitz = volkare.scenarios.find((scenario) => scenario.id === "volkares_return_blitz");
const epic = volkare.scenarios.find((scenario) => scenario.id === "volkares_return_epic");

const resolved = resolveScenarioInheritance(blitz, volkare.scenarios);

assert.equal(resolved.id, "volkares_return_blitz");
assert.equal(resolved.rounds, 4, "Blitz round limit must override Epic");
assert.deepEqual(resolved.map, blitz.map, "Blitz map must override Epic map");
assert.deepEqual(resolved.difficulty.combat_level, blitz.difficulty.combat_level, "Blitz combat levels must override Epic values");
assert.deepEqual(resolved.difficulty.race_level, blitz.difficulty.race_level, "Blitz Race Level values must override Epic values");
assert.equal(resolved.difficulty.axes_independent, true, "Unspecified shared difficulty metadata must remain inherited");
assert.deepEqual(resolved.blitz_rules, blitz.blitz_rules, "Blitz-only rules must remain available");
assert.deepEqual(resolved.phases, epic.phases, "Epic phases must be inherited");
assert.deepEqual(resolved.turn_algorithm, epic.turn_algorithm, "Epic turn algorithm must be inherited");
assert.deepEqual(resolved.end_conditions, epic.end_conditions, "Epic end conditions must be inherited");
assert.deepEqual(resolved.end_condition_overrides, blitz.end_condition_overrides, "Blitz-specific Round 4 loss must be displayed separately from inherited Epic conditions");
assert.deepEqual(resolved.scoring, epic.scoring, "Epic scoring must be inherited");
assert.equal("inherits" in resolved, false, "Resolved record must not retain inheritance metadata");
assert.equal("inherits" in blitz, true, "Source record must not be mutated");
const sectionNames = scenarioGuideSections({ ...resolved, shared_rules: volkare.common }).map(([name]) => name);
for (const required of ["Map", "Difficulty", "Blitz rules", "Phases", "Turn algorithm", "Shared Volkare rules", "End conditions", "Scoring"]) {
  assert(sectionNames.includes(required), `Blitz guide must display ${required}`);
}

assert.throws(
  () => resolveScenarioInheritance({ id: "child", inherits: "missing" }, []),
  /Inherited scenario not found/
);
assert.throws(
  () => resolveScenarioInheritance(
    { id: "a", inherits: "b" },
    [{ id: "a", inherits: "b" }, { id: "b", inherits: "a" }]
  ),
  /Circular scenario inheritance/
);

console.log("Scenario guide inheritance tests passed.");


const baseSolo = JSON.parse(await readFile(new URL("../data/scenarios/base-game-solo.json", import.meta.url), "utf8"));
const firstRecon = baseSolo.scenarios.find((scenario) => scenario.id === "first_reconnaissance_solo");
const soloConquest = baseSolo.scenarios.find((scenario) => scenario.id === "solo_conquest");

assert.equal(firstRecon.rounds, 4, "Ultimate Edition First Reconnaissance Solo lasts four Rounds");
assert.equal(firstRecon.setup.countryside_tiles, 8);
assert.equal(firstRecon.setup.countryside_tile_order, "ascending_tile_number");
assert(firstRecon.special_rules.some((rule) => rule.includes("1 Fame") && rule.includes("new tile")), "First Reconnaissance awards Fame for each newly revealed tile");
assert(firstRecon.special_rules.some((rule) => rule.includes("Elite Units are not used")), "First Reconnaissance excludes Elite Units");
assert(firstRecon.special_rules.some((rule) => rule.includes("Do not reveal Spells and Advanced Action cards")), "First Reconnaissance delays revealing Spells and Advanced Actions");
assert(!("remove_competitive_spells" in baseSolo.shared), "Competitive Spell removal must not be shared with First Reconnaissance");
assert(!("remove_competitive_interactive_skill" in baseSolo.shared), "Interactive Skill removal must not be shared with First Reconnaissance");
assert(firstRecon.special_rules.some((rule) => rule.includes("optionally be ignored")), "Ignoring the Dummy Player is explicitly optional");
assert.equal(firstRecon.scoring.titles, false);
assert.equal(soloConquest.rounds, 6);
assert.deepEqual(soloConquest.setup.city_levels_in_reveal_order, [5, 8]);
assert(soloConquest.special_rules.some((rule) => rule.includes("109–112")), "Solo Conquest removes the four competitive Spells");
assert(soloConquest.special_rules.some((rule) => rule.includes("interactive Skill")), "Solo Conquest removes the marked interactive Skill");
assert.equal(soloConquest.scoring.city_leader_points.status, "unresolved_open_question", "City Leader scoring ambiguity remains visible");
