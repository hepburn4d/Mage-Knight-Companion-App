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
