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
