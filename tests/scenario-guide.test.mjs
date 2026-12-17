import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolveScenarioInheritance, scenarioGuideSections, scenarioGuideSourcePages } from "../js/scenario-guide.js";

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
for (const required of ["Map", "Difficulty", "Blitz rules", "Phases", "Turn algorithm", "Shared solo rules", "End conditions", "Scoring"]) {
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
assert(firstRecon.special_rules.some((rule) => rule.includes("No Elite Units are used")), "First Reconnaissance excludes Elite Units");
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


const shades = JSON.parse(await readFile(new URL("../data/scenarios/shades-of-tezla-solo.json", import.meta.url), "utf8"));
assert.equal(shades.scenarios.length, 4, "All four dedicated Shades of Tezla solo scenarios must be catalogued");
assert.deepEqual(shades.common_solo.remove_competitive_spells, [17, 18, 19, 20]);
assert(shades.common_solo.skill_handling.includes("cooperative interactive Skill tokens"));
assert(shades.common_solo.tactic_selection.includes("Human player chooses first"));
assert(shades.common_solo.tactic_removal.includes("each Tactic is picked exactly once"));
for (const scenario of shades.scenarios) {
  assert.equal(scenario.audit.status, "verified_against_official_source", `${scenario.id} must retain its official-source verification status`);
  assert.equal(scenario.audit.audit_depth, "full_targeted_audit_complete", `${scenario.id} must carry full targeted audit depth`);
  for (const dimension of ["round_limit", "map_and_tile_setup", "leader_setup", "dummy_player_and_friendly_city", "card_and_skill_setup", "tactic_procedure", "faction_enemy_setup", "scenario_specific_rules", "end_condition", "last_turn_timing", "victory_condition", "scoring"]) {
    assert(scenario.audit.dimensions.includes(dimension), `${scenario.id} audit must cover ${dimension}`);
  }
  assert.equal(scenario.setup.dummy_player, "standard");
  assert.equal(scenario.scoring.base, "Fame");
  assert.equal(scenario.scoring.titles, false);
}
const lifeDeath = shades.scenarios.find((scenario) => scenario.id === "life_and_death_solo");
assert.equal(lifeDeath.rounds, 6);
assert.deepEqual(lifeDeath.setup.faction_leaders.map((leader) => leader.level), [6, 6]);
assert.equal(lifeDeath.scoring.per_avatar_defeated, 10);
assert.equal(lifeDeath.scoring.both_defeated_bonus, 15);
const realmDead = shades.scenarios.find((scenario) => scenario.id === "realm_of_the_dead_solo");
assert.equal(realmDead.rounds, 4);
assert.equal(realmDead.setup.faction_leader.level, 4);
assert.equal(realmDead.starting_modifiers.fame, 1);
assert.equal(realmDead.starting_modifiers.reputation, 2);
assert.equal(realmDead.scoring.per_graveyard_sealed, 5);
assert.equal(realmDead.scoring.necromancer_defeated, 10);
const hiddenValley = shades.scenarios.find((scenario) => scenario.id === "hidden_valley_solo");
assert.equal(hiddenValley.rounds, 4);
assert.equal(hiddenValley.setup.faction_leader.level, 4);
assert(hiddenValley.special_rules.some((rule) => rule.includes("triple normal Move")));
assert(hiddenValley.special_rules.some((rule) => rule.includes("Ambush")));
assert.equal(hiddenValley.scoring.high_priestess_defeated, 20);
const lostRelic = shades.scenarios.find((scenario) => scenario.id === "lost_relic_solo");
assert.equal(lostRelic.rounds, 2);
assert.equal(lostRelic.setup.starting_level, 3);
assert.equal(lostRelic.setup.starting_fame, 9);
assert.equal(lostRelic.scoring.per_relic_piece_found, 5);
assert.equal(lostRelic.scoring.all_relic_pieces_bonus, 10);
assert(lostRelic.higher_level_setup_summary.length >= 8, "Lost Relic must retain the official higher-level character preparation procedure");


const apocalypse = JSON.parse(await readFile(new URL("../data/scenarios/apocalypse-dragon-solo.json", import.meta.url), "utf8"));
const catalog = JSON.parse(await readFile(new URL("../data/scenarios/official-solo-catalog.json", import.meta.url), "utf8"));
const baseShared = baseSolo.shared;
const scenarioGroups = [baseSolo, volkare, shades, apocalypse];
const allRecords = scenarioGroups.flatMap(group => group.scenarios);
assert.equal(catalog.dedicated_solo_scenarios.length, 17, "Official solo catalogue must contain 17 scenarios");
assert.equal(allRecords.length, 17, "All 17 dedicated solo scenarios must resolve to a data record");
for (const item of catalog.dedicated_solo_scenarios) {
  assert(allRecords.some(record => record.id === item.id), `Catalog scenario ${item.id} must have a matching data record`);
}
const guideFor = (record, group) => {
  const shared = group.common_solo || group.shared || group.common;
  const sharedRules = shared?.shared_solo_setup || shared;
  const resolvedRecord = resolveScenarioInheritance(record, group.scenarios);
  return scenarioGuideSections({ ...resolvedRecord, shared_rules: sharedRules });
};
for (const [group, expectedLabel] of [[baseSolo, "shared"], [volkare, "common"], [shades, "common_solo"], [apocalypse, "common_solo"]]) {
  for (const record of group.scenarios) {
    const sections = guideFor(record, group);
    const names = sections.map(([name]) => name);
    assert(names.includes("Scenario length"), `${record.id} guide must display its Round limit`);
    assert(names.includes("Shared solo rules"), `${record.id} guide must display shared solo procedures`);
    assert(sections.some(([name]) => name === "Scoring"), `${record.id} guide must display scoring`);
  }
}
assert.equal(scenarioGuideSections({ rounds: 4 })[0][1], "4 Rounds");
assert.equal(baseShared.opponent, "standard_dummy");


const guideSectionsFor = (id, group) => {
  const record = group.scenarios.find(item => item.id === id);
  return scenarioGuideSections({ ...resolveScenarioInheritance(record, group.scenarios), shared_rules: group.common_solo || group.shared || group.common });
};
const lostRelicSections = guideSectionsFor("lost_relic_solo", shades).map(([name]) => name);
assert(lostRelicSections.includes("Higher-level character preparation"), "Lost Relic guide must show the full higher-level preparation procedure");
assert(lostRelicSections.includes("Elite Unit exclusions"), "Lost Relic guide must show its Elite Unit exclusion");
const volkareEpicSections = guideSectionsFor("volkares_return_epic", volkare).map(([name]) => name);
for (const section of ["Volkare deck setup", "Volkare deck exhaustion", "Scenario overrides", "Final turn after victory", "Scoring scope"]) {
  assert(volkareEpicSections.includes(section), `Volkare guide must show ${section}`);
}
const soloChallengeSections = guideSectionsFor("solo_conquest_challenge", apocalypse).map(([name]) => name);
assert(soloChallengeSections.includes("Hero objectives"), "Solo Conquest Challenge guide must show Hero objectives");
assert(soloChallengeSections.includes("Hero-specific scoring adjustments"), "Solo Conquest Challenge guide must show Hero scoring adjustments");
const apocalypseSections = guideSectionsFor("against_the_apocalypse_solo", apocalypse).map(([name]) => name);
assert(apocalypseSections.includes("End-condition timing"), "Against the Apocalypse guide must show end-condition timing");
const horsemenSections = guideSectionsFor("against_the_horsemen_solo", apocalypse).map(([name]) => name);
assert(horsemenSections.includes("Campaign variant reference"), "Against the Horsemen guide must show its campaign variant reference");


// Volkare scenario source-to-guide sign-off: audit coverage and printed-page provenance.
for (const scenario of volkare.scenarios) {
  assert.equal(scenario.audit.status, "verified_against_official_source", `${scenario.id} retains official-source verification`);
  assert.equal(scenario.audit.audit_depth, "full_targeted_audit_complete", `${scenario.id} records full targeted audit depth`);
  assert(scenario.audit.dimensions.includes("round_limit"), `${scenario.id} audit includes the Round limit`);
  assert(scenario.audit.dimensions.includes("map_and_tile_setup"), `${scenario.id} audit includes map and tile setup`);
  assert(scenario.audit.dimensions.includes("victory_condition"), `${scenario.id} audit includes the victory condition`);
  assert(scenario.audit.dimensions.includes(scenario.id === "volkares_return_blitz" ? "inherited_scoring" : "scoring"), `${scenario.id} audit includes its own or inherited scoring`);
  const resolvedScenario = resolveScenarioInheritance(scenario, volkare.scenarios);
  const guideSections = scenarioGuideSections({ ...resolvedScenario, shared_rules: volkare.common });
  assert(guideSections.some(([name]) => name === "Scenario length"), `${scenario.id} guide exposes the Round limit`);
  assert(guideSections.some(([name]) => name === "Map"), `${scenario.id} guide exposes the map`);
  assert(guideSections.some(([name]) => name === "Scoring"), `${scenario.id} guide exposes scoring`);
  assert.deepEqual(scenarioGuideSourcePages(scenario), [...new Set([...(scenario.audit.printed_pages || []), ...(scenario.setup_audit?.printed_pages || [])])].sort((a,b)=>a-b), `${scenario.id} guide provenance includes scenario and setup audit pages`);
}


// Shades of Tezla source-to-guide audit: Lost Relic's higher-level setup continues onto printed page 14.
const lostRelicRecord = shades.scenarios.find((scenario) => scenario.id === "lost_relic_solo");
assert.equal(lostRelicRecord.audit.audit_depth, "full_targeted_audit_complete");
assert.equal(lostRelicRecord.setup_audit.source_id, "shades_of_tezla_rulebook_2015");
assert.deepEqual(lostRelicRecord.setup_audit.printed_pages, [13, 14]);
assert(lostRelicRecord.setup_audit.dimensions.includes("higher_level_character_creation"));
assert(lostRelicRecord.higher_level_setup_source.includes("13–14"));
const lostRelicGuideRecord = { ...lostRelicRecord, shared_rules: shades.common_solo };
const lostRelicGuideSections = scenarioGuideSections(lostRelicGuideRecord);
assert(lostRelicGuideSections.some(([name]) => name === "Higher-level character preparation"));
assert.deepEqual(scenarioGuideSourcePages(lostRelicGuideRecord), [12, 13, 14], "Lost Relic guide provenance must include scenario and higher-level setup pages");


// Apocalypse Dragon opening solo scenarios: source-to-data-to-guide checks.
const soloBlitz = apocalypse.scenarios.find((scenario) => scenario.id === "solo_blitz");
assert.equal(soloBlitz.audit.audit_depth, "full_targeted_audit_complete");
assert.deepEqual(soloBlitz.audit.printed_pages, [24]);
assert.equal(soloBlitz.rounds, 4);
assert.equal(soloBlitz.setup.city_levels[0], 6);
assert.equal(soloBlitz.starting_modifiers.fame, 1);
assert.equal(soloBlitz.starting_modifiers.reputation, 2);
assert.equal(soloBlitz.starting_modifiers.extra_fame_each_level_up, 1);
assert.equal(soloBlitz.starting_modifiers.source_dice, 1);
assert.equal(soloBlitz.starting_modifiers.unit_offer, 1);
assert(soloBlitz.special_rules.some((rule) => rule.includes("remove both used Tactics")));
assert.equal(soloBlitz.scoring.per_city_conquered, 10);
assert.equal(soloBlitz.scoring.all_cities_conquered_bonus, 15);
const soloBlitzSections = guideSectionsFor("solo_blitz", apocalypse).map(([name]) => name);
for (const section of ["Scenario length", "Setup", "Starting modifiers", "Special rules", "End conditions", "Victory condition", "Scoring"]) assert(soloBlitzSections.includes(section), `Solo Blitz guide must show ${section}`);
assert.deepEqual(scenarioGuideSourcePages(soloBlitz), [24]);

const councilSolo = apocalypse.scenarios.find((scenario) => scenario.id === "for_the_council_solo");
assert.equal(councilSolo.audit.audit_depth, "full_targeted_audit_complete");
assert.deepEqual(councilSolo.audit.printed_pages, [25]);
assert.equal(councilSolo.rounds, 3);
assert(councilSolo.setup.countryside_tile_stack.includes("randomly select"));
assert(councilSolo.setup.city.includes("human and Dummy"));
assert(councilSolo.special_rules.some((rule) => rule.includes("first Day")));
assert.equal(councilSolo.end_condition, "At the end of the second Day.");
assert.equal(councilSolo.victory_condition, "Have Reputation +2 or higher at the end of the second Day.");
assert.equal(councilSolo.scoring.base, "Quest points");
assert.equal(councilSolo.scoring.add_reputation_modifier, true);
assert.equal(councilSolo.scoring.reputation_x_space_penalty, -10);
const councilSections = guideSectionsFor("for_the_council_solo", apocalypse).map(([name]) => name);
for (const section of ["Scenario length", "Setup", "Special rules", "End conditions", "Victory condition", "Scoring"]) assert(councilSections.includes(section), `For the Council guide must show ${section}`);
assert.deepEqual(scenarioGuideSourcePages(councilSolo), [24, 25]);


// Apocalypse Dragon: Against the Apocalypse solo source-to-data-to-guide audit (printed pp. 26, 28).
const againstApocalypse = apocalypse.scenarios.find((scenario) => scenario.id === "against_the_apocalypse_solo");
assert.equal(againstApocalypse.audit.audit_depth, "full_targeted_audit_complete");
assert.deepEqual(againstApocalypse.audit.printed_pages, [28]);
assert.equal(againstApocalypse.rounds, 3);
assert.equal(againstApocalypse.setup.map_shape, "wedge");
assert.equal(againstApocalypse.setup.countryside_tiles, 4);
assert.equal(againstApocalypse.setup.required_countryside_features.ziggurat_tiles, 1);
assert.equal(againstApocalypse.setup.core_city_tiles, 1);
assert.equal(againstApocalypse.setup.core_non_city_tiles, 1);
assert.equal(againstApocalypse.setup.required_core_features.pyramid_tile, 1);
assert(againstApocalypse.setup.city.includes("human and Dummy each place one Shield"));
assert(againstApocalypse.special_rules.some((rule) => rule.includes("neutral Shield") && rule.includes("mana colour")));
assert(againstApocalypse.special_rules.some((rule) => rule.includes("Do not apply this procedure to tiles revealed after the tile deck is exhausted")));
assert(againstApocalypse.special_rules.some((rule) => rule.includes("restoring a Mage Tower does not grant a Spell")));
assert(againstApocalypse.special_rules.some((rule) => rule.includes("green rampaging enemy defeated")));
assert(againstApocalypse.special_rules.some((rule) => rule.includes("red rampaging enemy defeated")));
assert.equal(againstApocalypse.end_conditions.length, 2);
assert(againstApocalypse.end_condition_timing.includes("human player has one last turn"));
assert(againstApocalypse.victory_condition.includes("Both scenario end conditions"));
assert.equal(againstApocalypse.scoring.per_destroyed_site_token, 3);
assert.equal(againstApocalypse.scoring.per_ziggurat_or_pyramid_with_floor_conquered, 5);
assert.equal(againstApocalypse.scoring.victory_bonus, 15);
const againstApocalypseSections = guideSectionsFor("against_the_apocalypse_solo", apocalypse).map(([name]) => name);
for (const section of ["Setup", "Special rules", "End conditions", "Victory condition", "Scoring"]) {
  assert(againstApocalypseSections.includes(section), `Against the Apocalypse guide must show ${section}`);
}
assert.deepEqual(scenarioGuideSourcePages(againstApocalypse), [26, 28]);


// Apocalypse Dragon: Against the Horsemen solo source-to-data-to-guide audit (printed pp. 28–30).
const againstHorsemen = apocalypse.scenarios.find((scenario) => scenario.id === "against_the_horsemen_solo");
assert.equal(againstHorsemen.audit.audit_depth, "full_targeted_audit_complete");
assert.deepEqual(againstHorsemen.audit.printed_pages, [28, 29, 30]);
assert.equal(againstHorsemen.rounds, 4);
assert.equal(againstHorsemen.setup.map_shape, "predefined_special");
assert.equal(againstHorsemen.setup.countryside_tiles, 11);
assert.equal(againstHorsemen.setup.core_city_tiles, 4);
assert.equal(againstHorsemen.setup.core_non_city_tiles, 4);
assert.equal(againstHorsemen.setup.city_level, 1);
assert.equal(againstHorsemen.setup.horsemen_count, 4);
assert.equal(againstHorsemen.setup.horseman_level_each, 2);
assert(againstHorsemen.setup.predefined_map.includes("six Countryside tiles face down"));
assert(againstHorsemen.setup.horsemen_placement.includes("each six spaces"));
assert(againstHorsemen.setup.solo_preparation.includes("four competitive Spells"));
assert(againstHorsemen.special_rules.some((rule) => rule.includes("Healing Essence") && rule.includes("Imbued With Magic")));
assert(againstHorsemen.special_rules.some((rule) => rule.includes("At the end of each Round except the last")));
assert(againstHorsemen.special_rules.some((rule) => rule.includes("At the end of the third Round")));
assert(againstHorsemen.special_rules.some((rule) => rule.includes("Forced Withdrawal")));
assert(againstHorsemen.special_rules.some((rule) => rule.includes("lowest-numbered Tactic")));
assert(againstHorsemen.special_rules.some((rule) => rule.includes("horse moves with its Horseman")));
assert(againstHorsemen.end_condition.includes("human player has one last turn"));
assert(againstHorsemen.end_condition.includes("If the Round ends during this last-turn sequence"));
assert.equal(againstHorsemen.victory_condition, "Defeat all four Horsemen before the ritual is completed.");
assert.equal(againstHorsemen.scoring.per_horseman_defeated, 4);
assert.equal(againstHorsemen.scoring.all_four_defeated_bonus, 15);
assert.equal(againstHorsemen.scoring.per_round_finished_early, 30);
assert.equal(againstHorsemen.scoring.dummy_unflipped_cards, 1);
assert.equal(againstHorsemen.scoring.last_round_end_not_announced, 5);
const againstHorsemenSections = guideSectionsFor("against_the_horsemen_solo", apocalypse).map(([name]) => name);
for (const section of ["Scenario length", "Setup", "Special rules", "End conditions", "Victory condition", "Scoring", "Campaign variant reference"]) {
  assert(againstHorsemenSections.includes(section), `Against the Horsemen guide must show ${section}`);
}
assert.deepEqual(scenarioGuideSourcePages(againstHorsemen), [28, 29, 30]);

// Apocalypse Dragon: Against the Dragon solo source-to-data-to-guide audit (printed pp. 31–37).
const againstDragon = apocalypse.scenarios.find((scenario) => scenario.id === "against_the_dragon_solo");
assert.equal(againstDragon.audit.audit_depth, "full_targeted_audit_complete");
assert.deepEqual(againstDragon.audit.printed_pages, [31, 32, 33, 34, 35, 36, 37]);
assert.equal(againstDragon.rounds, 4);
assert.equal(againstDragon.setup.map_shape, "wedge");
assert.equal(againstDragon.setup.countryside_tiles, 5);
assert.equal(againstDragon.setup.core_city_tiles, 1);
assert.equal(againstDragon.setup.core_non_city_tiles, 2);
assert.equal(againstDragon.setup.required_core_non_city_tile, "*3*");
assert.equal(againstDragon.setup.horsemen_count, 4);
assert.equal(againstDragon.setup.horseman_level_each, 4);
assert.equal(againstDragon.setup.dragon_head_level_each, 5);
assert(againstDragon.setup.city.includes("human and Dummy each place one Shield"));
assert(againstDragon.setup.cards_and_skills.includes("four competitive Spells"));
assert(againstDragon.special_rules.some((rule) => rule.includes("first turn") && rule.includes("third turn") && rule.includes("fifth")));
assert(againstDragon.special_rules.some((rule) => rule.includes("furthest from the portal") && rule.includes("closest to a lair space")));
assert(againstDragon.special_rules.some((rule) => rule.includes("no Destroyed Site tokens remain")));
assert(againstDragon.special_rules.some((rule) => rule.includes("off-map") && rule.includes("destroy a site instead")));
assert(againstDragon.special_rules.some((rule) => rule.includes("current Round number") && rule.includes("except Control")));
assert(againstDragon.special_rules.some((rule) => rule.includes("Magical Glade") && rule.includes("matching basic colour")));
assert(againstDragon.special_rules.some((rule) => rule.includes("Cities are never destroyed")));
assert(againstDragon.special_rules.some((rule) => rule.includes("attacked in its lair for the first time")));
assert(againstDragon.end_condition.includes("human player has one last turn") && againstDragon.end_condition.includes("Dummy Player does not"));
assert.equal(againstDragon.victory_condition, "Defeat the Apocalypse Dragon.");
assert.equal(againstDragon.scoring.per_horseman_defeated, 3);
assert.equal(againstDragon.scoring.per_head_defeated_except_control, 5);
assert.equal(againstDragon.scoring.all_heads_defeated_bonus, 15);
assert.equal(againstDragon.scoring.per_round_finished_early, 30);
assert.equal(againstDragon.scoring.dummy_unflipped_cards, 1);
assert.equal(againstDragon.scoring.last_round_end_not_announced, 5);
const againstDragonSections = guideSectionsFor("against_the_dragon_solo", apocalypse).map(([name]) => name);
for (const section of ["Scenario length", "Setup", "Special rules", "End conditions", "Victory condition", "Scoring"]) {
  assert(againstDragonSections.includes(section), `Against the Dragon guide must show ${section}`);
}
assert.deepEqual(scenarioGuideSourcePages(againstDragon), [31, 32, 33, 34, 35, 36, 37]);

