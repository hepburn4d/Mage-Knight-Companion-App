#!/usr/bin/env node
/**
 * Dependency-free repository data checks.
 * Run from the repository root: node tests/validate-data.mjs
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { effectiveGameIds, isRuleApplicable } from "../js/rule-applicability.mjs";
import { opponentDataToRuleRecord, campaignDataToRuleRecord } from "../js/rules.js";

const jsonFiles = [
  "data/references/sources.json",
  "data/scoring/standard-achievements.json",
  "data/heroes/catalog.json",
  "data/rules/catalog.json",
  "data/rules/core-reference.json",
  "data/rules/lost-legion-reference.json",
  "data/rules/shades-reference.json",
  "data/rules/apocalypse-dragon-reference.json",
  "data/scenarios/official-solo-catalog.json",
  "data/scenarios/base-game-solo.json",
  "data/scenarios/volkare-solo.json",
  "data/scenarios/shades-of-tezla-solo.json",
  "data/scenarios/apocalypse-dragon-solo.json",
  "data/progression/core-progression.json",
  "data/campaigns/apocalypse-dragon-campaigns-solo.json",
  "data/opponents/standard-dummy.json",
  "data/opponents/proxy-player.json",
  "assets/manifest.json"
];

const data = Object.fromEntries(await Promise.all(jsonFiles.map(async (path) => {
  const raw = await readFile(new URL(`../${path}`, import.meta.url), "utf8");
  return [path, JSON.parse(raw)];
})));

// Rules catalogue must render structured opponent data as searchable, non-empty rules.
const rulesCatalog = data["data/rules/catalog.json"].rules;
const dummyTopic = rulesCatalog.find(topic => topic.id === "dummy-player");
const proxyTopic = rulesCatalog.find(topic => topic.id === "proxy-player");
const dummyRule = opponentDataToRuleRecord(dummyTopic, data["data/opponents/standard-dummy.json"]);
const proxyRule = opponentDataToRuleRecord(proxyTopic, data["data/opponents/proxy-player.json"]);
assert(dummyRule.procedure.length > 0 && dummyRule.exceptions.length > 0, "Dummy Player Rules entry must render setup, turn and solo Skill detail");
assert(dummyRule.procedure.some(step => step.includes("initial flip count: 3")), "Dummy Player Rules entry must expose its three-card turn algorithm");
assert(dummyRule.procedure.some(step => step.includes("crystals of that colour")), "Dummy Player Rules entry must expose the crystal-triggered additional flips");
assert.deepEqual(dummyRule.source_pages, [14, 15], "Dummy Player Rules entry must cite Ultimate Edition printed pages 14–15");
assert(proxyRule.procedure.length > 0 && proxyRule.exceptions.length > 0, "Proxy Player Rules entry must render its active-opponent procedures and limits");
assert(proxyRule.procedure.some(step => step.toLowerCase().includes("closest unconquered adventure site")), "Proxy Player Rules entry must expose green objectives");
assert(proxyRule.procedure.some(step => step.toLowerCase().includes("rampaging enemy")), "Proxy Player Rules entry must expose movement interruption by rampaging enemies");
assert(proxyRule.procedure.some(step => step.toLowerCase().includes("influence-cost")), "Proxy Player Rules entry must expose interaction priorities");
assert.deepEqual(proxyRule.source_pages, [16, 17, 18, 19], "Proxy Player Rules entry must cite Apocalypse Dragon printed pages 16–19");
const campaignTopic=rulesCatalog.find(topic=>topic.id==="apocalypse-dragon-campaigns");
const campaignRule=campaignDataToRuleRecord(campaignTopic,data["data/campaigns/apocalypse-dragon-campaigns-solo.json"]);
assert.equal(campaignTopic.source_id,"apocalypse_dragon_campaign_book","Apocalypse Dragon campaigns must be tagged from their official Campaign Book source");
assert(campaignRule.procedure.length>20,"Apocalypse Dragon Campaigns Rules entry must contain substantive campaign procedures");
assert(campaignRule.procedure.some(step=>step.includes("Short Campaign: Apocalypse")),"Campaign reference must expose the Short Apocalypse campaign");
assert(campaignRule.procedure.some(step=>step.includes("Long Campaign: The Council of the Void")),"Campaign reference must expose the Long Council of the Void campaign");
assert(campaignRule.procedure.some(step=>step.includes("Solo Conquest Challenge")),"Campaign reference must expose the final campaign branch");
assert(campaignRule.procedure.some(step=>step.includes("Solo Blitz")),"Campaign reference must expose the Solo Blitz campaign branch");
assert(campaignRule.exceptions.some(step=>step.includes("Non-victory does not end the campaign")),"Campaign reference must preserve the one-star non-victory rule");


const unique = (items, label) => {
  const ids = items.map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length, `Duplicate IDs in ${label}`);
};

const sources = data["data/references/sources.json"].sources;
const scoringReference=data["data/scoring/standard-achievements.json"];
assert.equal(scoringReference.achievements.length,6,"Scoring reference must define all six standard achievements");
const standardScoringTopic=rulesCatalog.find(topic=>topic.id==="final-scoring");
assert.equal(standardScoringTopic.source_id,"ultimate_edition_walkthrough_2018","Standard achievements must inherit their Base Game / Ultimate Edition provenance from the official walkthrough");
assert.equal(scoringReference.solo_title_rules.award_titles,false,"Solo scoring must not award achievement titles");
const sourceIds = new Set(sources.map((source) => source.id));
const heroes = data["data/heroes/catalog.json"].heroes;
const topics = data["data/rules/catalog.json"].rules;
const ruleFiles = [
  "data/rules/core-reference.json",
  "data/rules/lost-legion-reference.json",
  "data/rules/shades-reference.json",
  "data/rules/apocalypse-dragon-reference.json"
];
const records = ruleFiles.flatMap((path) => data[path].records);
const topicIds = new Set(topics.map((topic) => topic.id));

unique(sources, "source registry");
unique(heroes, "Hero catalogue");
unique(topics, "rule topic catalogue");
unique(records, "rule records");

for (const hero of heroes) {
  assert(sourceIds.has(hero.source_id), `Unregistered source for Hero: ${hero.id}`);
}
for (const topic of topics) {
  assert(sourceIds.has(topic.source_id), `Unregistered source for topic: ${topic.id}`);
  assert(topic.record_file || topic.data_file, `Topic has no linked content: ${topic.id}`);
  if (topic.record_file) {
    const target = data[topic.record_file];
    assert(target, `Missing rule record file: ${topic.record_file}`);
    const recordIds = new Set(target.records.map((record) => record.id));
    for (const recordId of topic.record_ids ?? []) {
      assert(recordIds.has(recordId), `Broken topic-to-record link: ${topic.id} -> ${recordId}`);
    }
  }
  if (topic.data_file) {
    assert(data[topic.data_file], `Missing structured topic data file: ${topic.id} -> ${topic.data_file}`);
  }
}

const referenceCardsSource=await readFile(new URL("../js/reference-cards.js",import.meta.url),"utf8");
const multipleAttackEntries=referenceCardsSource.match(/^\["Multiple Attacks"/gm)??[];
const cityEntries=referenceCardsSource.split("\n").filter((line)=>/^\["(Blue|White|Green|Red) City"/.test(line));
assert.equal(cityEntries.length,4,"Reference must contain all four city colours");
for(const city of ["Blue","White","Green","Red"]){
  const line=cityEntries.find((entry)=>entry.startsWith(`["${city} City"`));
  assert(line?.includes("interactionShort")&&line.includes("defender"),`${city} City must include defender and interaction reference data`);
}
const villagePosition=referenceCardsSource.indexOf('["Village"');
const monasteryPosition=referenceCardsSource.indexOf('["Monastery"');
assert(villagePosition>=0&&monasteryPosition>villagePosition,"Village must appear before Monastery in the reference list");
assert.equal(multipleAttackEntries.length,1,"Reference must contain exactly one Multiple Attacks entry");
const psychicAttackLine=referenceCardsSource.split("\n").find((line)=>line.startsWith('["Psychic Attack"'));
assert(psychicAttackLine?.includes("assets/icons/reference/pyschic-icon.png"),"Psychic Attack must reference its icon");
await readFile(new URL("../assets/icons/reference/pyschic-icon.png",import.meta.url),"utf8");

const wallsRule = records.find((record) => record.id === "walls");
assert(wallsRule.procedure.some((step) => step.includes("Rampaging enemies never assault a Hero across a wall")), "Walls must state that rampaging enemies cannot assault across a wall");
const wallsReferenceLine = referenceCardsSource.split("\n").find((line) => line.startsWith('["Walls"'));
assert(wallsReferenceLine?.includes("rampaging enemies never attack you across a wall"), "Walls quick reference must preserve the no-assault-across-walls rule");
const mazeLabyrinthRule = data["data/rules/lost-legion-reference.json"].records.find((record) => record.id === "maze-labyrinth");
assert(mazeLabyrinthRule.exceptions.some((note) => note.includes("solo scenarios do not award titles")), "Maze/Labyrinth Greatest Adventurer scoring must be identified as non-solo title scoring");
assert(mazeLabyrinthRule.procedure.some((step) => step.includes("standing on the site") && step.includes("one of your Shield tokens")), "Maze/Labyrinth entry must require standing on the site and prohibit re-entry after a player's Shield is placed");
assert(mazeLabyrinthRule.procedure.some((step) => step.includes("Action-phase Move") && step.includes("excess may carry into combat")), "Maze/Labyrinth must distinguish lost Movement-phase Move from excess Action-phase Move");
assert(mazeLabyrinthRule.procedure.some((step) => step.includes("Heal points generated during the Movement phase") && step.includes("lost when combat begins")), "Maze/Labyrinth must preserve the pre-combat Heal timing clarification");
assert(mazeLabyrinthRule.supporting_source_ids?.includes("community_qa_2026_12_09"), "Maze/Labyrinth community clarifications must cite the Q&A compendium as a secondary source");
const mazeCardLine = referenceCardsSource.split("\n").find((line) => line.startsWith('["Maze"'));
const labyrinthCardLine = referenceCardsSource.split("\n").find((line) => line.startsWith('["Labyrinth"'));
assert(mazeCardLine?.includes("Community Q&A clarification (secondary source)") && labyrinthCardLine?.includes("Community Q&A clarification (secondary source)"), "Maze and Labyrinth cards must label Q&A material as secondary clarification");



const setupRule=records.find((record)=>record.id==="game-setup");
const roundSequenceRule=records.find((record)=>record.id==="round-sequence");
assert(setupRule.procedure.some((step)=>step.includes("one Advanced Action card to the Unit offer")), "Game setup must account for Advanced Actions supplied by monasteries already on the map");
assert(roundSequenceRule.procedure.some((step)=>step.includes("lower position in the Round Order column chooses first")), "Tactic selection ties must use the lower Round Order position");
assert(!roundSequenceRule.procedure.some((step)=>step.includes("Round Order token is currently higher")), "Tactic selection ties must not award priority to the higher Round Order position");

const playerTurnRule=records.find((record)=>record.id==="player-turn");
assert(playerTurnRule.procedure.some((step)=>step.includes("reaction to another player announcing an effect")), "Player Turn must describe reactive off-turn effects");
assert(playerTurnRule.procedure.some((step)=>step.includes("before Tactic selection is complete")), "Player Turn must restrict off-turn effects before Tactic selection completes");
assert(playerTurnRule.procedure.some((step)=>step.includes("cannot announce End of Round on this missed turn")), "A face-down Round Order token must prevent announcing End of Round");
assert(playerTurnRule.procedure.some((step)=>step.includes("cannot claim the benefit of the space")), "Forfeiting a turn must not grant the occupied space benefit");
assert(playerTurnRule.procedure.some((step)=>step.includes("at most one voluntary Action")), "Player Turn must distinguish mandatory and voluntary single-action limits");

const movementRule=records.find((record)=>record.id==="movement");
assert(movementRule.procedure.some((step)=>step.includes("Countryside tile removed from the game during setup")),"Movement must describe tile-deck exhaustion fallback");
assert(movementRule.procedure.some((step)=>step.includes("add it to the Unit offer")),"Movement must describe the monastery reveal offer");
assert(movementRule.procedure.some((step)=>step.includes("safe space")),"Movement must describe safe-space requirements for direct movement");
assert(movementRule.procedure.some((step)=>step.includes("another player's figure")),"Movement must describe movement through player-occupied spaces");

const woundsRule=records.find((record)=>record.id==="wounds-healing");
assert(woundsRule.procedure.some((step)=>step.includes("Healing does not remove Wounds from your discard pile")), "Healing must target Hero Wounds in hand only");
assert(woundsRule.procedure.some((step)=>step.includes("normally removes only one Wound")), "Healing effects must default to one Unit Wound");
assert(woundsRule.procedure.some((step)=>step.includes("A Magical Glade is not a Healing effect")), "Magical Glade removal must remain distinct from Healing");
const knockoutRule=records.find((record)=>record.id==="combat");
assert(knockoutRule.exceptions.some((step)=>step.includes("Poison damage that sends Wounds to the discard pile does not count")), "Poison discard damage must not count toward Knockout");
assert(knockoutRule.exceptions.some((step)=>step.includes("Knocked Out only once per turn")), "Knockout may occur only once per turn");

const enemyAbilities=records.find((record)=>record.id==="enemy-token-abilities");
assert(enemyAbilities.procedure.some((step)=>step.startsWith("Poison:")&&step.includes("additional Wound into the Hero's discard pile")), "Poison must add matching Wounds to the Hero discard pile");
assert(enemyAbilities.procedure.some((step)=>step.startsWith("Paralyze:")&&step.includes("destroy that Unit")), "Paralyze must destroy a Unit that would be Wounded");
assert(enemyAbilities.procedure.some((step)=>step.startsWith("Swift:")&&step.includes("only for determining the Block value")), "Swift must affect the Block threshold, not unblocked damage");
assert(enemyAbilities.procedure.some((step)=>step.startsWith("Summon:")&&step.includes("returns for the final Attack phase")), "Summon must replace the summoner only in the middle combat phases");
assert(enemyAbilities.procedure.some((step)=>step.startsWith("Assassination:")&&step.includes("Units may still contribute to blocking")), "Assassination must still allow Unit Blocks");
const elusiveRule=records.find((record)=>record.id==="elusive-enemies");
assert(elusiveRule.procedure.some((step)=>step.includes("higher Armor value during the Ranged and Siege Attack phase")), "Elusive must use higher Armor in the first Attack phase");
assert(elusiveRule.procedure.some((step)=>step.includes("prevented from attacking")), "Elusive must not treat prevention as a successful Block");
const multipleAttackRule=records.find((record)=>record.id==="multiple-enemy-attacks");
assert.equal(multipleAttackRule.source_id,"shades_of_tezla_rulebook_2015","Detailed multiple-attack procedure must cite the supplied Shades rulebook");
assert(enemyAbilities && topics.some((topic)=>topic.id==="enemy-token-abilities"), "Enemy abilities must be searchable through the rule catalogue");

const possessedRule=records.find((record)=>record.id==="apocalypse-possessed-enemies");
assert(possessedRule.exceptions.some((step)=>step.includes("both of its Armor values")), "Possessed Armor modifier must modify both Elusive Armor values");
assert(possessedRule.exceptions.some((step)=>step.includes("only the circular enemy token")), "Puppet Master must gain only the circular enemy token from a possessed enemy");
const psychicRule=records.find((record)=>record.id==="psychic-attacks");
assert(psychicRule.procedure.some((step)=>step.includes("each allow 1 point of Psychic Attack damage to be ignored")), "Battle Hardened and Elemental Resistance must each ignore one Psychic Attack damage");
const faqRule=records.find((record)=>record.id==="apocalypse-dragon-publisher-faq");
assert(faqRule.procedure.some((step)=>step.includes("Combat Healer")&&step.includes("later in that same combat")), "Official FAQ must preserve the Combat Healer in-combat exception");
assert(woundsRule.exceptions.some((step)=>step.includes("Combat Healer Skill is an exception")), "Wounds reference must distinguish Combat Healer from normal Healing timing");

const interactionRule=records.find((record)=>record.id==="interaction");
const combatRule=records.find((record)=>record.id==="combat");
const endTurnRule=records.find((record)=>record.id==="end-of-turn");
assert(interactionRule.procedure.some((step)=>step.includes("Unit offer (not the Advanced Action offer)")),"Monastery Advanced Actions must come from the Unit offer");
assert(interactionRule.procedure.some((step)=>step.includes("12 Influence")),"Red-city Artifact purchase cost must be represented");
assert(combatRule.procedure.some((step)=>step.includes("Cold Fire is halved only")),"Combat must preserve the Cold Fire dual-resistance exception");
assert(combatRule.procedure.some((step)=>step.includes("fortification no longer restricts targets")),"Fortification must not restrict the final Attack phase");
assert(endTurnRule.procedure.some((step)=>step.includes("draw one more Artifact")),"Artifact reward selection must include the extra draw");
assert(endTurnRule.procedure.some((step)=>step.includes("must discard at least one non-Wound card")),"No-card-played End of Turn discard rule must be represented");
assert.equal(endTurnRule.procedure.filter((step)=>step.startsWith("Take rewards earned from combat")).length,1,"End of Turn combat rewards must appear once in the sequence");
assert(endTurnRule.procedure.findIndex((step)=>step.includes("Use the benefit of the space"))<endTurnRule.procedure.findIndex((step)=>step.startsWith("Take rewards earned from combat")),"Space benefits must resolve before combat rewards");
assert(endTurnRule.procedure.findIndex((step)=>step.startsWith("Take rewards earned from combat"))<endTurnRule.procedure.findIndex((step)=>step.startsWith("If your Fame marker crossed")),"Combat rewards must resolve before Level Ups");
assert(endTurnRule.procedure.findIndex((step)=>step.startsWith("If your Fame marker crossed"))<endTurnRule.procedure.findIndex((step)=>step.startsWith("Before drawing")),"Level Ups must resolve before the draw step");

const coralRule=records.find((record)=>record.id==="coral-set-aside");
const campaignSetupRule=records.find((record)=>record.id==="campaign-higher-level-setup");
const multipleDummyRule=records.find((record)=>record.id==="multiple-dummy-players");
assert(coralRule && isRuleApplicable(coralRule,["apocalypse_dragon"]),"Coral-specific rule must appear with The Apocalypse Dragon selected");
assert(campaignSetupRule && isRuleApplicable(campaignSetupRule,["apocalypse_dragon"]),"Apocalypse Dragon campaign setup rule must appear with its expansion selected");
assert(multipleDummyRule && isRuleApplicable(multipleDummyRule,["apocalypse_dragon"]),"Solo-compatible multiple Dummy Players variant must appear with its expansion selected");
assert(campaignSetupRule.procedure.some((step)=>step.includes("any Advanced Actions in the Units offer")&&step.includes("Do not yet shuffle back Advanced Actions that other players did not choose")),"Campaign setup must specify the exact Advanced Action replenishment pool and preserve unchosen cards");
assert(campaignSetupRule.procedure.some((step)=>step.includes("one Advanced Action for each even-numbered level")),"Campaign setup must state the basic Advanced Action requirement by level");
assert(!isRuleApplicable({source_id:"apocalypse_dragon_rulebook_2026",applies_to:["cooperative"]},["apocalypse_dragon"]),"Cooperative-only rules must remain excluded from the solo companion");
assert(isRuleApplicable({source_id:"apocalypse_dragon_rulebook_2026",applies_to:["cooperative","solo"]},["apocalypse_dragon"]),"Rules explicitly marked for both cooperative and solo play must remain visible in solo");
assert(!isRuleApplicable(coralRule,["base_game"]),"Coral-specific rule must not appear in Base Game only");
assert(isRuleApplicable({source_id:"ultimate_edition_rulebook_2018"},["apocalypse_dragon"]),"Core rules must remain inherited when an expansion is selected");
for (const expansion of ["lost_legion","krang","shades_of_tezla","apocalypse_dragon"]) {
  assert(effectiveGameIds([expansion]).has("base_game"), `Selecting ${expansion} must include the core game`);
  assert(isRuleApplicable({source_id:"ultimate_edition_rulebook_2018"},[expansion]), `Core rules must remain available with ${expansion}`);
}
assert(!effectiveGameIds(["base_game"]).has("apocalypse_dragon"),"Selecting the core game alone must not imply an expansion");
for (const record of records) {
  assert(sourceIds.has(record.source_id), `Unregistered source for rule record: ${record.id}`);
  for (const relatedId of record.related_rule_ids ?? []) {
    assert(topicIds.has(relatedId), `Unresolved related topic: ${record.id} -> ${relatedId}`);
  }
}


const shadesScenarios=data["data/scenarios/shades-of-tezla-solo.json"].scenarios;
const scenarioById=Object.fromEntries(shadesScenarios.map((scenario)=>[scenario.id,scenario]));
for (const id of ["realm_of_the_dead_solo","hidden_valley_solo"]) {
  const rules=scenarioById[id].special_rules.join(" ").toLowerCase();
  assert(rules.includes("start with 1 fame")&&rules.includes("cross a line on the fame track"),`${id} must include its official Blitz Fame bonus`);
  assert(rules.includes("start with +2 reputation"),`${id} must include its official Blitz Reputation bonus`);
  assert(rules.includes("one die to the source")&&rules.includes("one unit to the offer"),`${id} must include its official Blitz supply bonuses`);
}
const lostRelicRules=scenarioById.lost_relic_solo.special_rules.join(" ").toLowerCase();
assert(scenarioById.lost_relic_solo.setup.starting_level===3&&scenarioById.lost_relic_solo.setup.starting_fame===9,"Lost Relic must retain its level 3 / 9 Fame start");
assert(lostRelicRules.includes("cross a line on the fame track"),"Lost Relic must include its official Blitz Fame bonus");


const dragonScenarios=data["data/scenarios/apocalypse-dragon-solo.json"].scenarios;
const soloChallenge=dragonScenarios.find((scenario)=>scenario.id==="solo_conquest_challenge");
assert.equal(soloChallenge.setup.core_city_tiles,2,"Solo Conquest Challenge inherits the two-city Solo Conquest map setup");
assert.equal(soloChallenge.special_rules.filter((rule)=>rule.toLowerCase().includes("subsequent even-numbered")).length,1,"Solo Conquest Challenge must not duplicate its even-level Skill rule");

const scenarioCatalogue = data["data/scenarios/official-solo-catalog.json"].dedicated_solo_scenarios;
unique(scenarioCatalogue, "official solo scenario catalogue");
for (const scenario of scenarioCatalogue) {
  assert(sourceIds.has(scenario.source_id), `Unregistered scenario source: ${scenario.id}`);
  assert(data[scenario.data_file], `Missing scenario data file: ${scenario.data_file}`);
}
for (const scenario of scenarioCatalogue) {
  assert(["none", "standard_dummy", "volkare"].includes(scenario.opponent_type), `Invalid opponent type: ${scenario.id}`);
  assert.equal(scenario.opponent_type, scenario.opponent, `Opponent type mismatch: ${scenario.id}`);
}
const firstRecon = scenarioCatalogue.find((scenario) => scenario.id === "first_reconnaissance_solo");
assert(firstRecon.setup_options?.some((option) => option.id === "introductory_no_dummy"), "First Reconnaissance must expose its official introductory no-Dummy option");
const scenarioSetupClarifications = data["data/scenarios/official-solo-catalog.json"].shared_setup_clarifications;
assert.equal(scenarioSetupClarifications.source_id, "community_qa_2026_12_09", "General scenario map setup clarifications must cite the Q&A compendium");
assert(scenarioSetupClarifications.map_tile_counting.includes("already revealed"), "Initial revealed map tiles must count toward scenario Countryside totals");
assert(scenarioSetupClarifications.countryside_tile_selection.includes("does not mean tiles numbered 1–7"), "Scenario tile counts must not be interpreted as tile numbers");
assert(scenarioSetupClarifications.countryside_tile_order.includes("Only First Reconnaissance"), "First Reconnaissance must be identified as the tile-order exception");
const baseSoloScenarios = data["data/scenarios/base-game-solo.json"].scenarios;
const firstReconSolo = baseSoloScenarios.find((scenario) => scenario.id === "first_reconnaissance_solo");
const soloConquest = baseSoloScenarios.find((scenario) => scenario.id === "solo_conquest");
assert.equal(firstReconSolo.setup.countryside_tile_order, "ascending_tile_number", "First Reconnaissance Countryside tiles must be sorted by number");
assert.equal(soloConquest.setup.initial_revealed_countryside_tiles, 2, "Solo Conquest Wedge setup begins with two Countryside tiles already revealed");
assert.equal(soloConquest.setup.countryside_tiles_remaining_to_explore, 5, "Solo Conquest has five Countryside tiles left to explore after initial placement");
const soloConquestLeaderScoring = soloConquest.scoring.city_leader_points;
assert.equal(soloConquestLeaderScoring.status, "unresolved_open_question", "Solo Conquest City Leader scoring must remain explicitly unresolved");
assert.equal(soloConquestLeaderScoring.source_entry, "O31", "Solo Conquest City Leader scoring ambiguity must cite Q&A O31");
assert(soloConquestLeaderScoring.note.includes("do not hard-code either choice"), "Solo Conquest City Leader scoring must not silently choose a community interpretation");
const achievementScoring = data["data/scoring/standard-achievements.json"];
assert.equal(achievementScoring.solo_conquest_bonus.solo_conquest_city_leader_interpretation.status, "unresolved_open_question", "Scoring reference must not claim a definitive Solo Conquest City Leader ruling");
assert.equal(achievementScoring.solo_conquest_bonus.solo_conquest_city_leader_interpretation.secondary_community_entry, "O31", "Scoring reference must identify the secondary O31 source");
assert.equal(Object.hasOwn(achievementScoring.solo_conquest_bonus, "cooperative_city_leader_bonus_solo"), false, "Remove the unsupported definitive Solo Conquest City Leader exclusion");


const progression = data["data/progression/core-progression.json"];
const thresholds = progression.fame.transcribed_level_thresholds;
assert.equal(thresholds[0].level, 1, "Transcribed Fame thresholds must begin at level 1");
for (let i = 1; i < thresholds.length; i += 1) {
  assert.equal(thresholds[i].level, thresholds[i - 1].level + 1, "Transcribed Fame levels must be consecutive");
  assert(thresholds[i].total_fame > thresholds[i - 1].total_fame, "Transcribed Fame thresholds must increase");
}
const reputation = progression.reputation.track_positions;
assert.equal(reputation.filter((space) => space.initial_position).length, 1, "Exactly one starting Reputation space is required");
assert.deepEqual(reputation.map((space) => space.label), ["X", "-5", "-3", "-2", "-1", "-1", "0", "0", "0", "1", "1", "2", "2", "3", "5"], "Reputation positions must match the confirmed physical track");
assert.equal(reputation.find((space) => space.initial_position)?.index, 7, "Starting Reputation position must be the central zero");
assert.equal(progression.fame.track_printed_maximum, 120, "Fame tracker maximum must match the physical track");

const campaignData = data["data/campaigns/apocalypse-dragon-campaigns-solo.json"];
const allScoreBands = [];
const campaignIds = campaignData.campaigns.map((campaign) => campaign.id);
unique(campaignData.campaigns, "campaign catalogue");

for (const campaign of campaignData.campaigns) {
  const sectionIds = new Set(campaign.sections.map((section) => section.id));
  assert(sectionIds.has(campaign.start), `Campaign start section missing: ${campaign.id}`);
  const inspect = (value) => {
    if (!value || typeof value !== "object") return;
    if (Array.isArray(value.score_bands)) allScoreBands.push({ campaign: campaign.id, bands: value.score_bands });
    if (typeof value.next === "string") assert(sectionIds.has(value.next), `Unresolved campaign transition: ${campaign.id} -> ${value.next}`);
    if (value.next_if && typeof value.next_if === "object") {
      for (const target of Object.values(value.next_if)) {
        if (typeof target === "string") assert(sectionIds.has(target), `Unresolved conditional transition: ${campaign.id} -> ${target}`);
      }
    }
    for (const child of Object.values(value)) inspect(child);
  };
  inspect(campaign.sections);
}

assert.equal(allScoreBands.length, 18, "Expected all campaign scoring tables to be discovered");
for (const { campaign, bands } of allScoreBands) {
  assert(bands.length > 0, `Empty score bands in ${campaign}`);
  assert.equal(bands[0][0], null, `First score band must be unbounded below in ${campaign}`);
  assert.equal(bands.at(-1)[1], null, `Last score band must be unbounded above in ${campaign}`);
  for (let i = 0; i < bands.length; i += 1) {
    const [min, max, stars] = bands[i];
    assert(Number.isInteger(stars) && stars >= 1, `Invalid star value in ${campaign}`);
    if (min !== null) assert(Number.isInteger(min), `Invalid lower score bound in ${campaign}`);
    if (max !== null) assert(Number.isInteger(max), `Invalid upper score bound in ${campaign}`);
    if (min !== null && max !== null) assert(min <= max, `Inverted score band in ${campaign}`);
    if (i > 0) {
      const previousMax = bands[i - 1][1];
      assert.notEqual(previousMax, null, `Premature unbounded score band in ${campaign}`);
      assert.equal(min, previousMax + 1, `Gap or overlap in score bands for ${campaign}`);
    }
  }
}

assert.equal(data["data/opponents/standard-dummy.json"].id, "standard_dummy");
assert.equal(data["data/opponents/proxy-player.json"].replaces, "standard_dummy");
assert.equal(data["data/opponents/proxy-player.json"].default, false);

console.log([
  `PASS: ${jsonFiles.length} JSON files parsed`,
  `PASS: ${sources.length} registered sources`,
  `PASS: ${heroes.length} Heroes`,
  `PASS: ${topics.length} unique rule topics`,
  `PASS: ${records.length} source-linked rule records`,
  `PASS: ${scenarioCatalogue.length} dedicated solo scenarios`,
  `PASS: ${allScoreBands.length} continuous campaign score tables`,
  "PASS: campaign transitions and opponent separation"
].join("\n"));


const shadesRules = data["data/rules/shades-reference.json"].records.find((record) => record.id === "shades-enemy-token-abilities");
const ambushRule = shadesRules.procedure.find((step) => step.startsWith("Ambush:"));
const multipleAttacksRule = shadesRules.procedure.find((step) => step.startsWith("Multiple Attacks:"));
assert(multipleAttacksRule.includes("each attack separately") && multipleAttacksRule.includes("cannot be grouped") && multipleAttacksRule.includes("stop all its attacks") && multipleAttacksRule.includes("only one attack") && multipleAttacksRule.includes("all its attacks are blocked"), "Multiple Attacks must preserve separate attack handling and block conditions");
const unfortifiedRule = shadesRules.procedure.find((step) => step.startsWith("Unfortified:"));
assert(unfortifiedRule.includes("ignore all site fortifications"), "Unfortified must ignore all site fortifications");
const arcaneImmunityRule = shadesRules.procedure.find((step) => step.startsWith("Arcane Immunity:"));
assert(arcaneImmunityRule.includes("non-Attack and non-Block effects") && arcaneImmunityRule.includes("regardless of their source") && arcaneImmunityRule.includes("Attacks and Blocks of any element work normally") && arcaneImmunityRule.includes("only the Attack or Block part applies") && arcaneImmunityRule.includes("not its attacks") && arcaneImmunityRule.includes("affect an enemy attack may still be used"), "Arcane Immunity must preserve its effect exclusions, mixed-effect handling and distinction between enemy and attack protection");
const cumbersomeRule = shadesRules.procedure.find((step) => step.startsWith("Cumbersome:"));
assert(cumbersomeRule.includes("spend Move points") && cumbersomeRule.includes("reduces one attack") && cumbersomeRule.includes("Assign Damage phase") && cumbersomeRule.includes("reduced to 0") && cumbersomeRule.includes("successfully blocked"), "Cumbersome must preserve Move-point reduction, timing and zero-attack blocking");
const elusiveReferenceStep = shadesRules.procedure.find((step) => step.startsWith("Elusive:"));
assert(elusiveReferenceStep.includes("two Armor values") && elusiveReferenceStep.includes("Ranged and Siege Attack phases") && elusiveReferenceStep.includes("all of that enemy's attacks") && elusiveReferenceStep.includes("prevented from attacking") && elusiveReferenceStep.includes("reduced to 0") && elusiveReferenceStep.includes("both values simultaneously"), "Elusive must preserve its two Armor values, attack-phase timing, successful-block condition, zeroed attack and simultaneous modifiers");
const assassinationRule = shadesRules.procedure.find((step) => step.startsWith("Assassination:"));
assert(assassinationRule.includes("go directly after the Hero") && assassinationRule.includes("cannot be assigned to a Unit") && assassinationRule.includes("all damage") && assassinationRule.includes("additional effects") && assassinationRule.includes("blocked with help from Units"), "Assassination must direct unblocked damage and its additional effects to the Hero while retaining Unit-assisted blocking");
assert(ambushRule.includes("cannot contain mountains or lakes") && ambushRule.includes("cannot cross a wall") && ambushRule.includes("adjacent space"), "Ambush must preserve the terrain, wall and rampaging-enemy route restrictions");

const shadesAbilityRules = data["data/rules/shades-reference.json"].records.find((record) => record.id === "shades-enemy-token-abilities");
const pursuitRule = shadesAbilityRules.procedure.filter((step) => step.startsWith("Pursuit:") || step.startsWith("If a pursuing enemy") || step.startsWith("A pursuing enemy") || step.startsWith("If a pursuing"));
assert(shadesAbilityRules.procedure.some((step) => step.includes("Optional Ambush variant") && step.includes("all rampaging enemies") && step.includes("except enemies on the starting tiles")), "Optional Ambush variant must exclude rampaging enemies on starting tiles");
assert(shadesAbilityRules.procedure.some((step) => step.includes("Optional Pursuit variant") && step.includes("all rampaging enemies") && step.includes("except for those on the starting tiles") && step.includes("player who revealed the map tile")), "Optional Pursuit variant must exclude starting-tile enemies and track the player who revealed the tile");
assert(pursuitRule.some((step) => step.includes("ends their movement for the turn") && step.includes("fortified site")), "Pursuit movement must occur at the end of the pursued Hero movement and avoid fortified sites");
assert(pursuitRule.some((step) => step.includes("mountains and lakes") && step.includes("pursued Hero chooses")), "Pursuit movement must allow mountains and lakes and let the pursued Hero choose equally close spaces");
assert(pursuitRule.some((step) => step.includes("already adjacent") && step.includes("fights it as their action")), "An adjacent pursuing enemy that can attack must trigger combat rather than move");
assert(pursuitRule.some((step) => step.includes("Burned monasteries and Magical Glades are allowed")), "Pursuit must preserve legal attack location exceptions");
assert(pursuitRule.some((step) => step.includes("flip it") && step.includes("pursuit continues")), "Undefeated Pursuit tokens must flip before resuming pursuit");
const shadesLocations = data["data/rules/shades-reference.json"].records.find((record) => record.id === "shades-location-tiles");
assert(shadesLocations.procedure.some((step) => step.includes("Hidden Valley acts like a Magical Glade") && step.includes("costs 2 Move")), "Hidden Valley must retain its Magical Glade behaviour and 2 Move entry cost");
assert(shadesLocations.procedure.some((step) => step.includes("During the day") && step.includes("Night rules apply") && step.includes("black mana token")), "Graveyard and Necropolis must apply Night rules by day and grant black mana at night when starting there");
assert(shadesLocations.procedure.some((step) => step.includes("Graveyard") && step.includes("terrain it covers") && step.includes("does not change that terrain movement cost")), "Graveyard movement cost must follow covered terrain rather than use a flat cost");
assert(shadesLocations.procedure.some((step) => step.includes("Necropolis space costs 2 Move")), "Necropolis must retain its fixed 2 Move entry cost");
assert(shadesLocations.procedure.some((step) => step.includes("cannot be used until it is liberated") && step.includes("acts as normal")), "Scenario-gated location effects must remain unavailable until liberation");
const factionLeaders = data["data/rules/shades-reference.json"].records.find((record) => record.id === "shades-faction-leaders");
assert(factionLeaders.procedure.some((step) => step.includes("attack or attacks used in combat") && step.includes("position of its level marker")), "Faction Leader attack selection must be determined by the level marker position");
const cooperativeLeaderRule = factionLeaders.procedure.find((step) => step.startsWith("Cooperative assaults"));
assert(cooperativeLeaderRule.includes("proposed distribution of enemies") && cooperativeLeaderRule.includes("forfeit their next turn") && cooperativeLeaderRule.includes("no other movement") && cooperativeLeaderRule.includes("suffer the leader's attacks normally") && cooperativeLeaderRule.includes("moves to its space"), "Cooperative Faction Leader assaults must preserve city-assault agreement, turn forfeiture, movement, attack and completion rules");
assert(factionLeaders.procedure.some((step) => step.includes("initial level") && step.includes("mana crystal") && step.includes("Armor and Attack")), "Faction Leader setup must use the scenario initial level to set its Armor and Attack values");
assert(factionLeaders.procedure.some((step) => step.includes("Arcane Immunity") && step.includes("matching-faction enemy tokens")), "Both Faction Leaders must retain Arcane Immunity and matching-faction guards");
assert(factionLeaders.procedure.some((step) => step.includes("count as enemy tokens") && step.includes("Flame Wave")), "Faction Leaders must count as enemy tokens for effects such as Flame Wave");
assert(factionLeaders.procedure.some((step) => step.includes("total Attack at least equal to its current Armor") && step.includes("do not move the level marker during combat")), "Successful attacks must mark levels without moving the level marker during combat");
assert(factionLeaders.procedure.some((step) => step.includes("multiple of the leader's Armor") && step.includes("same attack during that combat phase")), "One attack may mark multiple levels and all Attack abilities targeting the leader must be played together");
assert(factionLeaders.procedure.some((step) => step.includes("If level 1 is marked") && step.includes("does not attack")), "A Faction Leader with level 1 marked by a player shield must not attack");
assert(factionLeaders.procedure.some((step) => step.includes("After combat") && step.includes("next level not marked")), "The level marker must advance only after combat to the next unmarked level");
assert(factionLeaders.procedure.some((step) => step.includes("initial scenario level") && step.includes("do not add new enemies")), "Guard count must remain based on the leader's initial scenario level");
assert(factionLeaders.procedure.some((step) => step.includes("Fame shown for the levels defeated") && step.includes("does not award a faction token")), "Faction Leader rewards must award Fame for defeated levels but no faction token");
assert(factionLeaders.procedure.some((step) => step.includes("one by one in turn order") && step.includes("moving into the leader's space before their combat") && step.includes("level marker moves only after all participants finish")), "Cooperative Faction Leader assaults must preserve entry order and defer level-marker movement");
assert(factionLeaders.procedure.some((step) => step.includes("player who initiated the assault moves to its space")), "When a cooperative assault defeats the leader, only the initiating player moves into its space");
const factionEnemies = data["data/rules/shades-reference.json"].records.find((record) => record.id === "shades-faction-enemy-tokens");
assert(factionEnemies.procedure.some((step) => step.includes("separate the relevant enemy tokens into piles by faction") && step.includes("Use regular enemy tokens")), "Faction sorting must be scenario-directed and use regular enemies unless instructed otherwise");
assert(factionEnemies.procedure.some((step) => step.includes("summons tokens from its own faction")), "Summoned enemies must come from the summoning enemy's faction");
assert(factionEnemies.procedure.some((step) => step.includes("Gold, Green or White") && step.includes("Elementalist") && step.includes("Black, Red or Blue") && step.includes("Dark Crusader")), "Random faction selection must preserve the printed mana-die colour mapping");
assert(factionEnemies.procedure.some((step) => step.includes("all tokens of a faction and colour are already in use") && step.includes("regular tokens of the same colour") && step.includes("do not award a faction token")), "Exhausted faction and colour piles must use regular same-colour tokens without a faction-token reward");
assert(factionEnemies.procedure.some((step) => step.includes("may mix faction tokens with regular tokens") && step.includes("use them instead of regular tokens") && step.includes("leave them out")), "Optional faction-token use in other scenarios must retain all three printed approaches");
const factionTokenRules = data["data/rules/shades-reference.json"].records.find((record) => record.id === "shades-faction-tokens");
assert(factionTokenRules.procedure.some((step) => step.includes("shuffle each faction's tokens separately") && step.includes("two face-down draw piles")), "Faction token setup must create two separate face-down faction piles");
assert(factionTokenRules.procedure.some((step) => step.includes("defeat an enemy belonging to a faction") && step.includes("top token from that faction's pile") && step.includes("face up")), "Defeating a faction enemy must award the top token from its own faction pile face up");
assert(factionTokenRules.procedure.some((step) => step.includes("Unless a token says otherwise") && step.includes("only be used on your turn") && step.includes("same name in a turn") && step.includes("Discard a token after use")), "Faction token use must retain turn, same-name and discard restrictions");
assert(factionTokenRules.procedure.some((step) => step.includes("draw pile is exhausted") && step.includes("reshuffle that faction's discarded tokens")), "Exhausted faction token piles must recycle only that faction's discards");
assert(factionTokenRules.procedure.some((step) => step.includes("when interacting") && step.includes("1 Fame") && step.includes("3 Influence")), "Faction tokens may be exchanged during interaction for the printed Fame or Influence choice");
assert(factionTokenRules.procedure.some((step) => step.includes("used while knocked out") && step.includes("Skill tokens")), "Faction tokens remain usable while knocked out like Skill tokens");
assert(factionTokenRules.procedure.some((step) => step.includes("unused faction token") && step.includes("1 Fame")), "Each unused faction token must score 1 Fame at game end");
assert(factionTokenRules.procedure.some((step) => step.includes("without faction tokens") && step.includes("1 additional Fame")), "The Just Fame option must award 1 additional Fame for defeating a faction-marked enemy");
const shadesFaq = data["data/rules/shades-reference.json"].records.find((record) => record.id === "shades-publisher-faq");
assert(shadesFaq.procedure.some((step) => step.includes("Forked Lightning in PvP") && step.includes("Ranged Cold Fire Attack 1") && step.includes("maximum of 3")), "Shades FAQ must retain the Forked Lightning PvP attack cap and value");
assert(shadesFaq.procedure.some((step) => step.includes("at least 1 damage") && step.includes("different enemies") && step.includes("even if the damage has no effect") && step.includes("Hero with 4 Armor") && step.includes("5 Damage remaining") && step.includes("1 useless damage")), "Forked Lightning PvP damage assignment must preserve the FAQ example and minimum distribution requirement");
assert(shadesFaq.procedure.some((step) => step.includes("Tovak gains Shapeshift") && step.includes("Cold Toughness") && step.includes("only 5 Move or Ice Attack")), "Shades FAQ must preserve the Tovak Shapeshift Cold Toughness restriction");
const dragonRules = data["data/rules/apocalypse-dragon-reference.json"].records;
const dragonHeads = dragonRules.find((record) => record.id === "apocalypse-dragon-heads");
const horsemen = dragonRules.find((record) => record.id === "four-horsemen");
assert(dragonHeads.procedure.some((step) => step.includes("all participating players must agree") && step.includes("forfeit their next turn")), "Dragon cooperative attacks must preserve agreement and forfeited-turn conditions");
assert(dragonHeads.procedure.some((step) => step.includes("never distribute the Control head") && step.includes("every participating Hero")), "Dragon cooperative attacks must keep the Control head undistributed and attacking all participants");
assert(dragonHeads.procedure.some((step) => step.includes("Round Order") && step.includes("no other movement is allowed")), "Dragon cooperative attacks must resolve independently in Round Order after entering a Dragon space");
assert(dragonHeads.procedure.some((step) => step.includes("Do not move any head level markers until every participant")), "Dragon head markers must wait until all cooperative combats finish");
assert(horsemen.procedure.some((step) => step.includes("one or more adjacent rampaging enemies")), "Horseman combat must allow adjacent rampaging enemies to be challenged");


const questRules = data["data/rules/apocalypse-dragon-reference.json"].records.find((record) => record.id === "quest-rules");
assert(questRules.procedure.some((step) => step.includes("fewer cards than the number of players plus 2") && step.includes("four in a solo game")), "Quest offer must refill to player count plus two");
assert(questRules.procedure.some((step) => step.includes("discarding the two rightmost Quest cards") && step.includes("Round 2")), "Quest offer must refresh after the Spell offer from Round 2");
assert(questRules.procedure.some((step) => step.includes("abandon their Personal Quest") && step.includes("neutral Shield token")), "Personal Quest abandonment must retain the neutral marker and Reputation cost");
assert(questRules.procedure.some((step) => step.includes("Independent uses a separate Shield token") && step.includes("Collective uses a neutral Shield token")), "Quest types must preserve distinct progress ownership");
assert(questRules.procedure.some((step) => step.includes("may not also challenge rampaging enemies")), "Quest-card combat must prohibit also challenging rampaging enemies");
assert(questRules.procedure.some((step) => step.includes("shuffle its discard pile") && step.includes("reminder")), "Quest deck recycling must check retained reminder cards");


const factionRules = data["data/rules/apocalypse-dragon-reference.json"].records.find((record) => record.id === "faction-tokens");
assert(factionRules.procedure.some((step) => step.includes("used when the player is Knocked Out") && step.includes("Skill tokens")), "Faction tokens must remain usable when Knocked Out");
assert(factionRules.procedure.some((step) => step.includes("without Faction tokens") && step.includes("gain 1 Fame")), "Just Fame variant must replace each gained Faction token with Fame");
assert(factionRules.procedure.some((step) => step.includes("reshuffle its discarded tokens") && step.includes("draw pile")), "Faction token piles must recycle their own discard piles");
assert(factionRules.procedure.some((step) => step.includes("same name in a turn")), "Faction token use must enforce the same-name per-turn limit");


const dragonSites = data["data/rules/apocalypse-dragon-reference.json"].records.find((record) => record.id === "apocalypse-new-map-sites");
assert(dragonSites.procedure.some((step) => step.includes("cannot use Units for any purpose") && step.includes("assign damage")), "Ziggurat and Pyramid actions must prohibit all Unit use, including damage assignment");
assert(dragonSites.procedure.some((step) => step.includes("cannot be prevented from attacking") && step.includes("reduce the value")), "Traps must attack but remain subject to attack-value reduction effects");
assert(dragonSites.procedure.some((step) => step.includes("3 mana dice") && step.includes("2 on floor 2") && step.includes("1 on floor 3")), "Site trap dice count must decrease by floor");



const shadesSolo=data["data/scenarios/shades-of-tezla-solo.json"].scenarios;
const shadesById=Object.fromEntries(shadesSolo.map((scenario)=>[scenario.id,scenario]));
for(const [id,pages] of Object.entries({life_and_death_solo:[6,7],realm_of_the_dead_solo:[9,10],hidden_valley_solo:[10,11],lost_relic_solo:[12,13]})){
  const scenario=shadesById[id];
  assert(scenario,`Missing Shades solo scenario: ${id}`);
  assert.equal(scenario.audit?.status,"verified_against_official_source",`${id} end/scoring audit must be marked verified`);
  assert.equal(scenario.audit?.authority,"official",`${id} audit must retain official authority`);
  assert.deepEqual(scenario.audit?.printed_pages,pages,`${id} audit must cite its printed rulebook pages`);
  for(const dimension of ["end_condition","victory_condition","scoring"]){assert(scenario.audit.dimensions.includes(dimension),`${id} audit must cover ${dimension}`);}
  assert(scenario.end_condition&&scenario.victory_condition&&scenario.scoring,`${id} must retain end, victory and scoring data`);
  assert.equal(scenario.scoring.base,"Fame",`${id} scoring base must remain Fame`);
  assert.equal(scenario.scoring.achievements,"standard",`${id} must use standard Achievements scoring`);
  assert.equal(scenario.scoring.titles,false,`${id} solo scoring must not award titles`);
}
assert.equal(shadesById.life_and_death_solo.scoring.per_avatar_defeated,10);
assert.equal(shadesById.life_and_death_solo.scoring.both_defeated_bonus,15);
assert.equal(shadesById.realm_of_the_dead_solo.scoring.per_graveyard_sealed,5);
assert.equal(shadesById.realm_of_the_dead_solo.scoring.necromancer_defeated,10);
assert.equal(shadesById.realm_of_the_dead_solo.scoring.both_graveyards_and_necromancer_bonus,10);
assert.equal(shadesById.hidden_valley_solo.scoring.high_priestess_defeated,20);
assert.equal(shadesById.lost_relic_solo.scoring.per_relic_piece_found,5);
assert.equal(shadesById.lost_relic_solo.scoring.all_relic_pieces_bonus,10);
assert(shadesById.lost_relic_solo.end_condition.includes("If Round ends during this last-turn sequence, game ends immediately"),"Lost Relic must preserve the immediate end if the Round ends during its last turn");


const apocalypseSolo=data["data/scenarios/apocalypse-dragon-solo.json"];
const apocalypseById=Object.fromEntries(apocalypseSolo.scenarios.map((scenario)=>[scenario.id,scenario]));
const apocalypsePages={solo_blitz:[24],for_the_council_solo:[25],against_the_apocalypse_solo:[28],against_the_horsemen_solo:[28,29,30],against_the_dragon_solo:[31,32,33,34,35,36,37],apocalypse_is_here_solo:[34,38],fractured_lands_solo:[40,41],solo_conquest_challenge:[41,42]};
for(const [id,pages] of Object.entries(apocalypsePages)){
  const scenario=apocalypseById[id];
  assert(scenario,`Missing Apocalypse Dragon solo scenario: ${id}`);
  assert.equal(scenario.audit?.status,"verified_against_official_source",`${id} audit must be marked official-source verified`);
  assert.equal(scenario.audit?.authority,"official",`${id} audit must retain official authority`);
  assert.equal(scenario.audit?.source_id,"apocalypse_dragon_rulebook_2026");
  assert.deepEqual(scenario.audit?.printed_pages,pages,`${id} audit must cite its printed pages`);
  for(const dimension of ["scenario_end","victory_condition","scoring"]){assert(scenario.audit.dimensions.includes(dimension),`${id} audit must cover ${dimension}`);}
  assert(scenario.end_condition,`${id} must define its scenario end`);
  assert(scenario.scoring,`${id} must define scoring`);
}
const firstReconAudit=apocalypseSolo.source_overrides.find((scenario)=>scenario.scenario_id==="first_reconnaissance_solo");
assert.equal(firstReconAudit.audit?.status,"verified_against_official_source");
assert.deepEqual(firstReconAudit.audit?.printed_pages,[23]);
assert.equal(firstReconAudit.scoring.reveal_city,10);
assert.equal(firstReconAudit.scoring.per_round_finished_early,30);
assert.equal(apocalypseById.solo_blitz.scoring.per_city_conquered,10);
assert.equal(apocalypseById.solo_blitz.scoring.all_cities_conquered_bonus,15);
assert.equal(apocalypseById.for_the_council_solo.end_condition,"At the end of the second Day.");
assert.equal(apocalypseById.for_the_council_solo.victory_condition,"Have Reputation +2 or higher at the end of the second Day.");
assert.equal(apocalypseById.for_the_council_solo.scoring.reputation_x_space_penalty,-10);
assert.equal(apocalypseById.against_the_apocalypse_solo.end_conditions.length,2,"Against the Apocalypse requires both objective conditions");
assert.equal(apocalypseById.against_the_apocalypse_solo.scoring.victory_bonus,15);
assert.equal(apocalypseById.against_the_horsemen_solo.scoring.per_horseman_defeated,4);
assert.equal(apocalypseById.against_the_horsemen_solo.scoring.all_four_defeated_bonus,15);
assert.equal(apocalypseById.against_the_dragon_solo.scoring.per_head_defeated_except_control,5);
assert.equal(apocalypseById.apocalypse_is_here_solo.scoring.per_horseman_defeated,3);
assert.equal(apocalypseById.apocalypse_is_here_solo.scoring.per_head_defeated_except_control,5);
assert(apocalypseById.fractured_lands_solo.victory_condition.includes("No separate victory condition"),"Fractured Lands must remain explicitly open-ended");
assert.equal(apocalypseById.solo_conquest_challenge.scoring.inherits,"base_game_solo_conquest");
assert(apocalypseById.solo_conquest_challenge.end_condition.includes("when both cities are conquered"),"Solo Conquest Challenge must inherit the base Solo Conquest end trigger");
assert(!apocalypseById.solo_conquest_challenge.end_condition.includes("end of the second day"),"Solo Conquest Challenge must not inherit Fractured Lands' fixed end");


const volkareSolo=data["data/scenarios/volkare-solo.json"];
const volkareById=Object.fromEntries(volkareSolo.scenarios.map((scenario)=>[scenario.id,scenario]));
const volkarePages={volkares_return_epic:[14,15],volkares_return_blitz:[16],volkares_quest:[17,18,19]};
for(const [id,pages] of Object.entries(volkarePages)){
  const scenario=volkareById[id];
  assert(scenario,`Missing Volkare solo scenario: ${id}`);
  assert.equal(scenario.audit?.status,"verified_against_official_source",`${id} must be audited against the official rulebook`);
  assert.equal(scenario.audit?.authority,"official");
  assert.equal(scenario.audit?.source_id,"lost_legion_rulebook_2013");
  assert.deepEqual(scenario.audit?.printed_pages,pages,`${id} must cite the printed Lost Legion pages`);
  for(const dimension of ["end_conditions","victory_condition","scoring"]){assert(scenario.audit.dimensions.includes(dimension),`${id} audit must cover ${dimension}`);}
  assert(scenario.end_conditions?.length>=2,`${id} must retain its scenario end outcomes`);
  assert(scenario.victory_condition,`${id} must state the victory test`);
  assert(["standalone_scenario","standalone_scenario_inherits_epic_scoring"].includes(scenario.scoring_scope),`${id} scoring scope must be explicit`);
  assert.equal(scenario.campaign_modifiers?.applied,false,`${id} must not silently apply campaign scoring`);
  if(id!=="volkares_return_blitz") assert.deepEqual(scenario.scoring.race_multiplier_by_level,{Fair:1,Tight:1.5,Thrilling:2},`${id} must map the Race Level multiplier`);
}
assert.equal(volkareById.volkares_return_epic.scoring.city_conquered,20,"Return scores 20 for conquering its city");
assert.equal(volkareById.volkares_return_epic.scoring.volkare_defeated_bonus_by_combat_level.Daring,30);
assert.equal(volkareById.volkares_return_epic.scoring.volkare_defeated_bonus_by_combat_level.Heroic,40);
assert.equal(volkareById.volkares_return_epic.scoring.volkare_defeated_bonus_by_combat_level.Legendary,50);
assert.equal(volkareById.volkares_return_epic.scoring.remaining_volkare_deck_card_bonus,2);
assert(volkareById.volkares_return_epic.scoring.volkare_defeat_bonus_formula.includes("Race Level multiplier"));
assert.equal(volkareById.volkares_return_epic.end_conditions.find(x=>x.condition.includes("Round 6"))?.result,"defeat");
assert.equal(volkareById.volkares_return_blitz.rounds,4);
assert.equal(volkareById.volkares_return_blitz.scoring_inherits_from,"volkares_return_epic");
assert.equal(volkareById.volkares_return_blitz.scoring_scope,"standalone_scenario_inherits_epic_scoring");
assert.equal(volkareById.volkares_return_blitz.end_conditions.find(x=>x.condition.includes("Round 6"))?.result,"defeat","Blitz retains inherited Epic end conditions as its baseline");
assert.equal(volkareById.volkares_return_blitz.end_condition_overrides.find(x=>x.replaces.includes("Round 6"))?.condition,"Round 4 ends before entire army is defeated","Return Blitz must explicitly replace the inherited six-Round loss with four Rounds");
assert.equal(volkareById.volkares_quest.scoring.conquered_city_bonus,5,"Quest scores five points per conquered city");
assert.equal(volkareById.volkares_quest.scoring.city_conquest_is_objective,false,"Quest city conquest is not its objective");
assert(volkareById.volkares_quest.end_conditions.some(x=>x.condition.includes("portal")&&x.result==="defeat"));
assert(volkareById.volkares_quest.end_conditions.some(x=>x.condition.includes("army destroyed")&&x.result==="victory"));
assert(volkareById.volkares_quest.victory_condition.includes("before he enters the portal"));
assert(volkareById.volkares_quest.scoring.volkare_defeat_bonus_formula.includes("2 × cards remaining"));
assert(volkareSolo.common.shared_solo_setup.deck_exhaustion.includes("scenario-specific"),"Volkare deck exhaustion must remain scenario-specific");

 
const lostLegionRules=data["data/rules/lost-legion-reference.json"].records;
const offerControl=lostLegionRules.find(record=>record.id==="control-over-offers-solo");
const volkareLevelVariant=lostLegionRules.find(record=>record.id==="adjusting-volkares-level");
assert(offerControl,"Missing Control Over the Offers (Solo) rule");
assert.equal(offerControl.status,"optional_variant","Offer control must remain an optional variant");
assert.deepEqual(offerControl.printed_pages,[12]);
assert(offerControl.procedure.some(step=>step.includes("always remove the bottom-most card from each offer")),"Offer control must preserve normal bottom-card removal");
assert(offerControl.procedure.some(step=>step.includes("middle card from one or both offers")&&step.includes("two to four cards")),"Offer control must permit optional middle-card removal");
assert(offerControl.procedure.some(step=>step.includes("before revealing new cards")),"Offer control choice must happen before revealing replacement cards");
assert(volkareLevelVariant,"Missing Adjusting Volkare's Level variant");
assert.equal(volkareLevelVariant.status,"optional_variant","Volkare level adjustment must remain optional");
assert.deepEqual(volkareLevelVariant.printed_pages,[12]);
assert(volkareLevelVariant.procedure.some(step=>step.includes("All players must agree")),"Volkare level adjustment requires unanimous agreement");
assert(volkareLevelVariant.procedure.some(step=>step.includes("before the first real fight")&&step.includes("troops are revealed")),"Volkare level adjustment must stop before first troop reveal");
assert(volkareLevelVariant.exceptions.some(step=>step.includes("maximum adjustment")&&step.includes("one level")),"Solo level adjustment must be capped at one level per Round");
const lostLegionCatalog=data["data/rules/catalog.json"].rules;
assert(lostLegionCatalog.some(rule=>rule.id==="control-over-offers-solo"&&rule.record_ids.includes("control-over-offers-solo")),"Control Over Offers must be indexed in the rules catalogue");
assert(lostLegionCatalog.some(rule=>rule.id==="adjusting-volkares-level"&&rule.record_ids.includes("adjusting-volkares-level")),"Adjusting Volkare's Level must be indexed in the rules catalogue");
const returnExhaustion=volkareById.volkares_return_epic.deck_exhaustion;
assert.equal(returnExhaustion.status,"official_rule");
assert.deepEqual(returnExhaustion.printed_pages,[15]);
assert(returnExhaustion.rule.includes("as if a Spell were revealed")&&returnExhaustion.rule.includes("blue for direction")&&returnExhaustion.rule.includes("reroll no die"),"Return Frenzy must use Spell movement twice, blue direction and no die reroll");
assert.equal(volkareById.volkares_return_blitz.deck_exhaustion_inherits_from,"volkares_return_epic","Return Blitz must inherit Return's Frenzy rule");
const questExhaustion=volkareById.volkares_quest.deck_exhaustion;
assert.equal(questExhaustion.status,"official_rule_no_frenzy_substitute_specified");
assert.deepEqual(questExhaustion.printed_pages,[19]);
assert.equal(questExhaustion.fallback,"none_specified_by_source","Do not invent a Quest deck-exhaustion Frenzy fallback");
assert(questExhaustion.source_expectation.includes("always have enough cards"),"Quest deck construction must retain the rulebook's sufficient-deck expectation");


// Checkpoint 86 — official Lost Legion Volkare deck/Unit-offer setup.
const sharedVolkareSetup=volkareSolo.common.shared_solo_setup;
assert.deepEqual(sharedVolkareSetup.volkare_deck_definition.components,{basic_action_cards:16,interactive_spell_cards:4,wound_cards:"scenario_and_race_level_specific"},"Volkare deck must contain 16 Basic Actions, four interactive Spells and scenario/Race Level Wounds");
assert.equal(sharedVolkareSetup.volkare_deck_definition.never_reshuffle,true);
assert(sharedVolkareSetup.marked_unit_offer_slots.slot_assignment.includes("first Units dealt at the start of each Round"),"Marked slots are filled from the first Units dealt each Round");
assert(sharedVolkareSetup.marked_unit_offer_slots.mid_round_units.includes("not placed in marked slots"),"Mid-Round Units must never receive a marked colour");
assert(sharedVolkareSetup.marked_unit_offer_slots.camp_tile.includes("not a Core tile"),"Volkare's Camp must not trigger Elite Unit dealing");
assert(sharedVolkareSetup.wound_resolution.common.includes("If the rolled colour matches a marked offer slot containing a Unit"),"Wound resolution must require a matching occupied slot");
assert(sharedVolkareSetup.wound_resolution.return.includes("If and only if a Unit is removed"),"Return grey enemy token is conditional on Unit removal");
assert(sharedVolkareSetup.wound_resolution.quest.includes("do not add any enemy token"),"Quest Wounds never add enemy tokens");
for(const [id,expected] of Object.entries({
 volkares_return_epic:{wounds:{Fair:18,Tight:15,Thrilling:12},slots:{Fair:1,Tight:2,Thrilling:3},total:{Fair:38,Tight:35,Thrilling:32},type:"indecisive"},
 volkares_return_blitz:{wounds:{Fair:16,Tight:13,Thrilling:10},slots:{Fair:1,Tight:2,Thrilling:3},total:{Fair:36,Tight:33,Thrilling:30},type:"indecisive"},
 volkares_quest:{wounds:{Fair:20,Tight:16,Thrilling:12},slots:{Fair:1,Tight:2,Thrilling:3},total:{Fair:40,Tight:36,Thrilling:32},type:"fearful"}
})){
 const scenario=volkareById[id];
 const setup=scenario.deck_setup||volkareById[scenario.deck_setup_inherits_from].deck_setup;
 const offer=scenario.unit_offer||volkareById[scenario.unit_offer_inherits_from].unit_offer;
 const wound=scenario.turn_algorithm?.wound||volkareById[scenario.wound_resolution_inherits_from].turn_algorithm.wound;
 assert.equal(scenario.setup_audit?.status,"verified_against_official_source",id+" setup must be officially audited");
 assert.deepEqual(setup.cards.wound_cards_by_race_level,expected.wounds,id+" Wound-card counts must match its Race Level table");
 assert.deepEqual(setup.total_cards_by_race_level,expected.total,id+" total deck sizes must be correct");
 assert.equal(setup.cards.basic_action_cards,16);
 assert.equal(setup.cards.interactive_spell_cards,4);
 assert.deepEqual(offer.slot_count_by_race_level,expected.slots,id+" marked slot count must match Race Level");
 assert.equal(offer.slot_type,expected.type,id+" must distinguish indecisive from fearful Units");
 assert(offer.refill.includes("until the next Round"),id+" marked slot must refill next Round");
 if(id==="volkares_return_epic"||id==="volkares_return_blitz"){
   assert(wound.includes("add one grey enemy token"),id+" Return Wound effect adds a grey token");
   assert(wound.includes("If no matching occupied slot exists, remove no Unit and add no grey enemy token"),id+" grey token is conditional");
 }else{
   assert(wound.includes("Do not add an enemy token"),"Quest Wound effect must not add enemy tokens");
 }
}
assert.equal(volkareById.volkares_return_blitz.deck_setup_inherits_from,"volkares_return_epic");
assert.equal(volkareById.volkares_return_blitz.unit_offer_inherits_from,"volkares_return_epic");
assert.equal(volkareById.volkares_return_blitz.wound_resolution_inherits_from,"volkares_return_epic");


// Checkpoint 87 — General Volkare combat, immunity and attack situations.
const volkareCombat87=volkareSolo.common.combat;
assert.deepEqual(volkareCombat87.printed_pages,[7,8]);
assert.equal(volkareCombat87.target,"Volkare's troops; Volkare himself cannot be targeted by player attacks.");
assert.equal(volkareCombat87.phases.length,5,"Combat overview must include attack roll plus the four combat phases");
assert(volkareCombat87.phases.find(x=>x.name==="Block").rule.includes("each attack separately"),"Block troop and Volkare attacks separately");
assert(volkareCombat87.phases.find(x=>x.name==="Assign Damage").rule.includes("cannot be assigned to Units"),"Assassination prevents assigning Volkare's attack damage to Units");
assert.equal(volkareCombat87.volkare_attack.brutal,true);
assert.equal(volkareCombat87.volkare_attack.assassination,true);
assert(volkareCombat87.arcane_immunity.immune_to.includes("prevent him from attacking"),"Arcane Immunity protects Volkare from disabling effects");
assert(volkareCombat87.troop_fortification.includes("not fortified by default"));
assert(volkareCombat87.assaulting_volkare.rampaging_enemies.includes("join the battle"));
assert(volkareCombat87.assaulting_volkare.not_defeated.includes("returns to the space attacked from for free"));
assert(volkareCombat87.assaulting_volkare.defeated.includes("move the assaulting figure into his space"));
assert(volkareCombat87.volkare_attacks_hero.terrain.includes("regardless of terrain"));
assert(volkareCombat87.volkare_attacks_hero.rampaging_enemies.includes("never provokes"));
assert(volkareCombat87.volkare_attacks_hero.fortification.includes("Ignore site fortifications and walls"));
assert(volkareCombat87.volkare_attacks_hero.attention.includes("skip their next turn"));
assert(volkareCombat87.volkare_attacks_hero.attention.includes("cannot use their normal mana die"));
assert(volkareCombat87.volkare_attacks_hero.flipped_token.includes("cannot choose"));
const volkareCombat87Rule=lostLegionRules.find(record=>record.id==="combat-versus-volkare");
assert(volkareCombat87Rule,"Missing searchable Combat Versus Volkare rule");
assert.deepEqual(volkareCombat87Rule.printed_pages,[6,7,8]);
assert(lostLegionCatalog.some(rule=>rule.id==="combat-versus-volkare"&&rule.record_ids.includes("combat-versus-volkare")),"Combat Versus Volkare must be indexed");

// Checkpoint 88 — cooperative Volkare procedures.
const coopVolkare=volkareSolo.common.cooperative_combat;
assert.deepEqual(coopVolkare.printed_pages,[7,8]);
assert.deepEqual(coopVolkare.cooperative_assault.distribution.groups.elite,["white","red"]);
assert.deepEqual(coopVolkare.cooperative_assault.distribution.groups.common,["gray","green"]);
assert(coopVolkare.cooperative_assault.distribution.method.includes("shuffle each group separately"));
assert(coopVolkare.cooperative_assault.agreement.includes("adjacent"));
assert(coopVolkare.cooperative_assault.agreement.includes("forfeit their next turn"));
assert(coopVolkare.cooperative_assault.sequence.includes("active player and continuing in Round Order"));
assert(coopVolkare.cooperative_assault.sequence.includes("no other movement"));
assert(coopVolkare.cooperative_assault.shared_attack.includes("once"));
assert(coopVolkare.cooperative_assault.early_finish.includes("do not face Volkare's attack"));
assert(coopVolkare.cooperative_assault.outcome.failure.includes("all participants return"));
assert(coopVolkare.cooperative_assault.outcome.success.includes("player who initiated"));
assert(coopVolkare.cooperative_assault.distribution.rampaging.includes("earlier in Round Order"));
assert(coopVolkare.cooperative_defense.agreement.includes("otherwise cooperative defense fails"));
assert(coopVolkare.cooperative_defense.exception_group.includes("soonest after Volkare"));
assert(coopVolkare.cooperative_defense.distribution.includes("A player assigned no enemies does not participate"));
assert(coopVolkare.cooperative_defense.attention.includes("no non-Wound cards"));
assert(coopVolkare.cooperative_defense.sequence.includes("do not move"));
assert(coopVolkare.cooperative_defense.sequence.includes("fortifications play no role"));
assert(coopVolkare.simultaneous_planning.timing.includes("plan their portions simultaneously"));
assert(coopVolkare.simultaneous_planning.source_dice.includes("not returned until the end of the turn"));
assert(coopVolkare.simultaneous_planning.reverting.includes("random effects"));
assert(coopVolkare.simultaneous_planning.summoning.includes("start of the Block phase"));
assert(coopVolkare.simultaneous_planning.order.includes("all players earlier in Round Order"));
const coopVolkareRule=lostLegionRules.find(record=>record.id==="combat-versus-volkare");
assert(coopVolkareRule.procedure.some(x=>x.includes("Cooperative assault outcome")));
assert(coopVolkareRule.procedure.some(x=>x.includes("Cooperative defense")));
assert(coopVolkareRule.procedure.some(x=>x.includes("Simultaneous planning")));

// Checkpoint 89 — cooperative skills and out-of-turn coordination.
const coopPlay=volkareSolo.common.cooperative_play;
assert.deepEqual(coopPlay.printed_pages,[6,9]);
assert(coopPlay.skills.replacement.includes("replace competitive interactive Skills"));
assert(coopPlay.skills.initiation.includes("own turn"));
assert(coopPlay.skills.secondary.includes("one other player"));
assert(coopPlay.skills.expiry.includes("end of the Round"));
assert(coopPlay.skills.solo.includes("next turn only"));
assert(coopPlay.out_of_turn_coordination.before_turn_effects.includes("between any two of your turns"));
assert(coopPlay.out_of_turn_coordination.before_turn_effects.includes("not in the middle"));
assert(coopPlay.out_of_turn_coordination.prohibited_windows.includes("After your last turn of the Round"));
assert(coopPlay.out_of_turn_coordination.no_other_actions.includes("cannot take other actions"));
assert.equal(coopPlay.out_of_turn_coordination.combat_attention.includes("mandatory"),true);
assert(coopPlay.out_of_turn_coordination.full_attendance_requirements.includes("At least one non-Wound card must be in hand"));
assert(coopPlay.out_of_turn_coordination.full_attendance_permitted.some(x=>x.includes("one mana die from the Source")));
assert(coopPlay.out_of_turn_coordination.partial_attendance.some(x=>x.includes("Turn crystals into mana")));
assert(coopPlay.out_of_turn_coordination.never_permitted.some(x=>x.includes("reveal a new map tile")));
assert(coopPlay.competitive_boundaries.prohibited.some(x=>x.includes("Player-versus-player combat")));
assert(coopPlay.competitive_boundaries.prohibited.some(x=>x.includes("Cooperative assaults")));
assert(coopPlay.competitive_boundaries.prohibited.some(x=>x.includes("only the part benefiting the owner")));
const coopSkillRecord=lostLegionRules.find(record=>record.id==="cooperative-skills");
assert(coopSkillRecord.procedure.some(x=>x.includes("one other player")));
const attendanceRecord=lostLegionRules.find(record=>record.id==="out-of-turn-effects-and-combat-attendance");
assert(attendanceRecord,"Missing searchable out-of-turn combat attendance reference");
assert(lostLegionCatalog.some(rule=>rule.id==="out-of-turn-effects-and-combat-attendance"&&rule.record_ids.includes("out-of-turn-effects-and-combat-attendance")));

// Checkpoint 90 — Lost Legion scenario-specific overrides.
const returnEpic90=volkareSolo.scenarios.find(s=>s.id==="volkares_return_epic");
const returnBlitz90=volkareSolo.scenarios.find(s=>s.id==="volkares_return_blitz");
const quest90=volkareSolo.scenarios.find(s=>s.id==="volkares_quest");
assert(returnEpic90.scenario_overrides.cooperative_city_defense.no_defenders_first_attack.includes("plunders"));
assert(returnEpic90.scenario_overrides.cooperative_city_defense.no_defenders_second_attack.includes("wins"));
assert(returnEpic90.scenario_overrides.cooperative_city_defense.defended_city_outcome.includes("fewer tokens"));
assert(returnEpic90.scenario_overrides.cooperative_city_defense.defended_city_outcome.includes("at least one token per real player"));
assert(returnEpic90.scenario_overrides.phases.second.includes("do not reveal new tiles"));
assert(returnEpic90.scenario_overrides.phases.third.includes("Resolve each Spell movement step separately"));
assert(returnBlitz90.rounds===4);
assert(returnBlitz90.scenario_overrides.overrides.time_limit.includes("four Rounds"));
assert(returnBlitz90.scenario_overrides.overrides.inherited_city_defense.includes("Epic"));
assert(returnBlitz90.end_condition_overrides.some(x=>x.condition.includes("Round 4")));
assert(quest90.scenario_overrides.cooperative_assault.eligibility.includes("at the moment of assault"));
assert(quest90.scenario_overrides.cooperative_assault.consequence.includes("never moves or slows"));
assert(quest90.scenario_overrides.portal.closure.includes("distance 3"));
assert(quest90.scenario_overrides.portal.closure.includes("out of the game"));
assert(quest90.scenario_overrides.movement.unexplored_tiles.includes("without revealing"));
assert(quest90.scenario_overrides.wound_override.includes("do not add"));
assert(quest90.scenario_overrides.combat_outcome.slow_down.includes("twice as many"));
assert(quest90.scenario_overrides.combat_outcome.partial_kills.includes("before Volkare's next turn"));
assert(quest90.scenario_overrides.end_override.includes("another move"));
assert(quest90.deck_exhaustion.fallback==="none_specified_by_source");
const returnCityRule=lostLegionRules.find(record=>record.id==="volkare-return-city-defense");
const questOverrideRule=lostLegionRules.find(record=>record.id==="volkare-quest-special-rules");
assert(returnCityRule.procedure.some(x=>x.includes("at least one token per real player")));
assert(questOverrideRule.procedure.some(x=>x.includes("never moves or slows Volkare")));
assert(questOverrideRule.procedure.some(x=>x.includes("distance 3")));
assert(lostLegionCatalog.some(rule=>rule.id==="volkare-return-city-defense"));
assert(lostLegionCatalog.some(rule=>rule.id==="volkare-quest-special-rules"));

// Checkpoint 91 — Lost Legion optional variants and competitive camp.
const campVariant91=lostLegionRules.find(record=>record.id==="volkare-camp-in-place-of-city");
const morePlayers91=lostLegionRules.find(record=>record.id==="more-players-lost-legion");
const leaderVariants91=lostLegionRules.find(record=>record.id==="slowing-down-the-leader-competitive");
assert(campVariant91,"Missing Volkare Camp in Place of a City variant");
assert(campVariant91.procedure.some(x=>x.includes("does not already include Volkare")));
assert(campVariant91.procedure.some(x=>x.includes("Volkare never moves")));
assert(campVariant91.procedure.some(x=>x.includes("no Reputation")));
assert(campVariant91.procedure.some(x=>x.includes("round down")));
assert(campVariant91.procedure.some(x=>x.includes("camp leader counts as a city leader")));
assert(campVariant91.procedure.some(x=>x.includes("one per Influence")));
assert(campVariant91.community_qa_clarifications.some(x=>x.topic==="Occupancy"));
assert(campVariant91.community_qa_clarifications.some(x=>x.topic==="Additional Source dice and Units"));
assert.equal(campVariant91.supporting_source_ids[0],"community_qa_2026_12_09");
assert(morePlayers91.procedure.some(x=>x.includes("two countryside tiles")));
assert(morePlayers91.procedure.some(x=>x.includes("four-player cooperative")));
assert(leaderVariants91.procedure.some(x=>x.includes("Magic Seals — Mild")));
assert(leaderVariants91.procedure.some(x=>x.includes("Magic Seals — Heavy")));
assert(leaderVariants91.procedure.some(x=>x.includes("Envy and Pity")));
assert(leaderVariants91.procedure.some(x=>x.includes("Ghostly Attacks")));
assert.equal(leaderVariants91.ghostly_attacks.level_up_check.safe_if.length,2);
assert.deepEqual(leaderVariants91.ghostly_attacks.level_up_check.attack_thresholds.map(x=>x.attack),["tan_monster","red_draconum","both"]);
assert(leaderVariants91.ghostly_attacks.level_up_check.first_level_up.includes("Fame is negative"));
assert(leaderVariants91.ghostly_attacks.level_up_check.progression_notes[0].includes("Second level-up"));
assert(leaderVariants91.ghostly_attacks.attack.phases.join("|")==="Ranged and Siege Attack|Block|Assign Damage");
assert(leaderVariants91.ghostly_attacks.attack.omitted_phase.includes("no Attack phase"));
assert(leaderVariants91.ghostly_attacks.attack.rewards.includes("No Fame"));
assert(leaderVariants91.procedure.some(x=>x.includes("replace each revealed token")));
assert(lostLegionCatalog.find(rule=>rule.id==="slowing-down-the-leader-competitive").printed_pages.includes(13));
assert(lostLegionCatalog.some(rule=>rule.id==="volkare-camp-in-place-of-city"));
assert(lostLegionCatalog.some(rule=>rule.id==="more-players-lost-legion"));
assert(lostLegionCatalog.some(rule=>rule.id==="slowing-down-the-leader-competitive"));


// Checkpoint 93 — Optional Volkare camp guidance in the compatible scenario selector.
const selectorCatalog=JSON.parse(await readFile(new URL("../data/scenarios/official-solo-catalog.json",import.meta.url),"utf8"));
const soloConquestSelector=selectorCatalog.dedicated_solo_scenarios.find(s=>s.id==="solo_conquest");
const firstReconSelector=selectorCatalog.dedicated_solo_scenarios.find(s=>s.id==="first_reconnaissance_solo");
assert(soloConquestSelector.optional_variants.some(v=>v.id==="volkare-camp-in-place-of-city"));
assert(soloConquestSelector.optional_variants[0].compatibility.includes("does not already include Volkare"));
assert(soloConquestSelector.optional_variants[0].printed_pages.includes(11));
assert(!firstReconSelector.optional_variants?.some(v=>v.id==="volkare-camp-in-place-of-city"));


// Rules Reference completion checkpoint v0.5.341.
// The only intentionally unindexed rule record is PvP combat, outside this solo-only product.
const completionCoreRecords=data["data/rules/core-reference.json"].records;
const completionLostLegionRecords=data["data/rules/lost-legion-reference.json"].records;
const completionShadesRecords=data["data/rules/shades-reference.json"].records;
const completionApocalypseRecords=data["data/rules/apocalypse-dragon-reference.json"].records;
const allRuleRecords=[...completionCoreRecords,...completionLostLegionRecords,...completionShadesRecords,...completionApocalypseRecords];
const ruleRecordIds=new Set(allRuleRecords.map(record=>record.id));
const soloUnindexed=["forced-withdrawal","greatest-quester","apocalypse-dragon-in-place-of-city","randomized-apocalypse-dragon-head-levels","alternative-random-mana-crystal-rewards","mage-knight-in-a-city","apocalypse-dragon-quest-card-faq","apocalypse-dragon-general-faq"];
for(const id of soloUnindexed){
  const record=allRuleRecords.find(item=>item.id===id);
  assert(record, `Missing solo-scope rule record: ${id}`);
  assert(rulesCatalog.some(topic=>(topic.record_ids||[]).includes(id)), `Solo-scope rule record is not indexed: ${id}`);
}
for(const record of allRuleRecords){
  for(const relatedId of record.related_rule_ids||[]){
    assert(ruleRecordIds.has(relatedId)||rulesCatalog.some(topic=>topic.id===relatedId), `Broken related-rule link: ${record.id} -> ${relatedId}`);
  }
}
const pvpRecord=allRuleRecords.find(record=>record.id==="player-versus-player-combat");
assert(pvpRecord && !rulesCatalog.some(topic=>(topic.record_ids||[]).includes("player-versus-player-combat")), "PvP remains intentionally outside the solo-only searchable reference");
for(const topic of rulesCatalog){
  if(topic.record_ids?.length)for(const id of topic.record_ids)assert(ruleRecordIds.has(id), `Catalogue references missing rule record: ${topic.id} -> ${id}`);
}
const shadesAbilities=completionShadesRecords.find(record=>record.id==="shades-enemy-token-abilities");
const shadesFactionTokens=completionShadesRecords.find(record=>record.id==="shades-faction-tokens");
const shadesSites=completionShadesRecords.find(record=>record.id==="shades-location-tiles");
const shadesLeaders=completionShadesRecords.find(record=>record.id==="shades-faction-leaders");
assert(shadesAbilities.procedure.some(step=>step.startsWith("Defend:")));
assert(shadesAbilities.procedure.some(step=>step.startsWith("Pursuit:")));
assert(shadesAbilities.procedure.some(step=>step.includes("Optional Ambush variant")));
assert(shadesFactionTokens.procedure.some(step=>step.includes("1 Fame or 3 Influence")));
assert(shadesFactionTokens.exceptions.some(step=>step.includes("Just Fame")));
assert(shadesSites.procedure.some(step=>step.includes("Graveyard's movement cost")));
assert(shadesLeaders.procedure.some(step=>step.includes("leader's level marker moves only after all participants finish")));
console.log("Rules Reference catalogue, solo-scope indexing, related links and Shades of Tezla source coverage assertions passed.");
