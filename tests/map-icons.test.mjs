#!/usr/bin/env node
import assert from "node:assert/strict";
import { referenceCardGroups } from "../js/reference-cards.js";

const mapIcons = referenceCardGroups.find((group) => group.title === "Map icons");
assert.ok(mapIcons, "Map Icons reference group must exist");

const sites = new Map(mapIcons.items.map(([name, description, icon, children]) => [
  name,
  { description: description ?? "", icon, sections: new Map((children ?? []).map(([title, body]) => [title, body])) }
]));

for (const siteName of ["Pyramid", "Ziggurat"]) {
  const site = sites.get(siteName);
  assert.ok(site, siteName + " reference must exist");
  assert.match(site.description, /Adventure site/);
  assert.match(site.description, /cannot use any Units/);
  assert.match(site.description, /Healing may be used before combat starts/);
  assert.match(site.sections.get("Traps"), /3 mana dice.*2 mana dice.*1 mana die/s);
  assert.match(site.sections.get("Traps"), /cannot be prevented from attacking/);
  assert.match(site.sections.get("Apocalypse-Possessed Enemy"), /random possessed enemy token/);
  assert.match(site.sections.get("Apocalypse-Possessed Enemy"), /gain an Apocalypse Faction token/);
  assert.match(site.sections.get("Marking and Access"), /may not enter the same site again during the game/);
  assert.match(site.sections.get("Marking and Access"), /If all three floors are marked, no one may enter/);
  assert.match(site.sections.get("Final Scoring"), /2 Fame towards the Greatest Adventurer title/);
}

assert.match(sites.get("Pyramid").sections.get("Floor 1"), /Gray enemy/);
assert.match(sites.get("Pyramid").sections.get("Floor 2"), /White enemy/);
assert.match(sites.get("Pyramid").sections.get("Floor 3"), /Red enemy/);
assert.match(sites.get("Ziggurat").sections.get("Floor 1"), /Green enemy/);
assert.match(sites.get("Ziggurat").sections.get("Floor 2"), /Purple enemy/);
assert.match(sites.get("Ziggurat").sections.get("Floor 3"), /Brown enemy/);

const oasis = sites.get("Oasis");
assert.ok(oasis, "Oasis reference must exist");
assert.match(oasis.description, /During interaction at an oasis/);
assert.match(oasis.description, /recruit Units that can be recruited at villages/);
assert.match(oasis.description, /start your turn on an oasis, gain Move 2/);
assert.match(oasis.sections.get("Healing"), /3 Influence/);
assert.match(oasis.sections.get("Crystal Trading"), /2 Influence for each/);
assert.match(oasis.sections.get("Crystal Trading"), /4 Influence each/);


const crystalMines = sites.get("Crystal Mines");
assert.ok(crystalMines, "Crystal Mines reference must exist");
assert.match(crystalMines.description, /end your turn on a mine/);
assert.match(crystalMines.description, /one mana crystal of the color that the mine produces/);

const magicalGlade = sites.get("Magical Glade");
assert.ok(magicalGlade, "Magical Glade reference must exist");
assert.match(magicalGlade.description, /throw away one Wound card from your hand or discard pile/);
assert.match(magicalGlade.description, /cannot be combined with other Healing effects/);
assert.match(magicalGlade.description, /gold mana token/);
assert.match(magicalGlade.description, /black mana token/);

const village = sites.get("Village");
assert.ok(village, "Village reference must exist");
assert.match(village.description, /village icon can be recruited/);
assert.match(village.description, /1 point of Healing for 3 Influence/);
assert.match(village.description, /plunder a village during another player’s turn/);
assert.match(village.description, /draw two cards and you get Reputation -1/);

const monastery = sites.get("Monastery");
assert.ok(monastery, "Monastery reference must exist");
assert.match(monastery.description, /1 point of Healing for 2 Influence/);
assert.match(monastery.description, /top card of the Advanced Actions deck face up in the Units offer/);
assert.match(monastery.description, /bought at any monastery for 6 Influence/);
assert.match(monastery.description, /Reputation -3/);
assert.match(monastery.description, /random violet enemy token/);
assert.match(monastery.description, /Your Units cannot be used/);
assert.match(monastery.description, /get an Artifact as your reward/);

const monsterDen = sites.get("Monster Den");
assert.ok(monsterDen, "Monster Den reference must exist");
assert.match(monsterDen.description, /draw a brown enemy token/);
assert.match(monsterDen.description, /leave the enemy token face up/);
assert.match(monsterDen.description, /two random mana crystals/);
assert.match(monsterDen.description, /Fame \+1 instead of a crystal/);

const spawningGrounds = sites.get("Spawning Grounds");
assert.ok(spawningGrounds, "Spawning Grounds reference must exist");
assert.match(spawningGrounds.description, /draw two brown enemy tokens/);
assert.match(spawningGrounds.description, /any defeated enemies are replaced with a new face down brown enemy token/);
assert.match(spawningGrounds.description, /gain an Artifact and three random mana crystals/);

const tomb = sites.get("Tomb");
assert.ok(tomb, "Tomb reference must exist");
assert.match(tomb.description, /red Draconum enemy token/);
assert.match(tomb.description, /Night rules apply/);
assert.match(tomb.description, /Units cannot be used/);
assert.match(tomb.description, /one Spell and one Artifact/);
assert.match(tomb.description, /conquered tomb to fight a random red Draconum enemy token/);

const volkareCamp = sites.get("Volkare’s Camp");
assert.ok(volkareCamp, "Volkare’s Camp reference must exist");
assert.match(volkareCamp.sections.get("Pursuit"), /choose to fight a green enemy token, a red enemy token, or both/);
assert.match(volkareCamp.sections.get("Pursuit"), /only Fame/);
assert.match(volkareCamp.sections.get("Bonus"), /counts as a city leader/);
assert.match(volkareCamp.sections.get("Bonus"), /Greatest Conqueror category/);

const walls = sites.get("Walls");
assert.ok(walls, "Walls reference must exist");
assert.match(walls.description, /1 extra Move point/);
assert.match(walls.description, /Terrain discounts cannot negate/);
assert.match(walls.description, /movement invoked directly by an effect/);
assert.match(walls.description, /fortified/);
assert.match(walls.description, /double fortified/);
assert.match(walls.description, /does not provoke rampaging enemies/);

const deepMines = sites.get("Deep Mines");
assert.ok(deepMines, "Deep Mines reference must exist");
assert.match(deepMines.description, /end your turn on a mine/);
assert.match(deepMines.description, /choose and gain one mana crystal/);

const refugeeCamp = sites.get("Refugee Camp");
assert.ok(refugeeCamp, "Refugee Camp reference must exist");
assert.match(refugeeCamp.description, /counts as any of the site types depicted/);
assert.match(refugeeCamp.description, /costs 1 more Influence/);
assert.match(refugeeCamp.description, /costs 3 more Influence/);
assert.match(refugeeCamp.description, /cheapest applicable option/);
assert.match(refugeeCamp.description, /Reputation modifiers count/);
assert.match(refugeeCamp.description, /recruit more than one Unit/);

for (const siteName of ["Maze", "Labyrinth"]) {
  const site = sites.get(siteName);
  assert.ok(site, siteName + " reference must exist");
  assert.match(site.description, /one ready unwounded Unit/);
  assert.match(site.description, /cannot use any Unit other than the chosen one/);
  assert.match(site.description, /Pay 2, 4, or 6 Move/);
  assert.match(site.description, /Move points left from the Move phase cannot be used/);
  assert.match(site.description, /drawn.*afterwards|discard it afterwards/);
  assert.match(site.description, /Partially Conquered/);
}
assert.match(sites.get("Maze").description, /tan enemy token/);
assert.match(sites.get("Labyrinth").description, /red Draconum enemy token/);
assert.match(sites.get("Labyrinth").description, /also gain an Advanced Action/);

console.log("Map Icons audit assertions passed.");
