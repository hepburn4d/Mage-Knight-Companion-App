#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = JSON.parse(await readFile(new URL("../data/rules/core-reference.json", import.meta.url), "utf8"));
const byId = new Map(source.records.map((record) => [record.id, record]));
const combat = byId.get("combat");
const pvp = byId.get("player-versus-player-combat");

for (const [id, record, pages] of [
  ["combat", combat, [8, 9, 10]],
  ["player-versus-player-combat", pvp, [12, 13]]
]) {
  assert.ok(record, `Missing core combat rule record: ${id}`);
  assert.equal(record.source_id, "ultimate_edition_rulebook_2018");
  assert.deepEqual(record.printed_pages, pages);
  assert.ok(record.procedure.length >= 15, `${id} needs detailed procedural coverage`);
  assert.ok(record.exceptions.length >= 8, `${id} needs explicit exception coverage`);
}

const enemy = combat.procedure.join(" ");
const enemyExceptions = combat.exceptions.join(" ");
assert.match(combat.summary, /four phases exactly once/);
assert.match(enemy, /only Ranged Attacks and Siege Attacks/);
assert.match(enemy, /fortified both by its site and its own Fortified ability cannot be targeted/);
assert.match(enemy, /summoned monster replaces its summoner for the Block and Assign Damage phases/);
assert.match(enemy, /summoned monster.*discard it without Fame/);
assert.match(enemy, /Swift doubles the enemy's Attack value/);
assert.match(enemy, /Unit becomes Wounded when assigned damage regardless of the amount/);
assert.match(enemy, /resistant Unit first absorbs damage up to its Armor without a Wound/);
assert.match(enemy, /Unit that was assigned damage cannot be assigned damage again/);
assert.match(enemy, /Hero is Knocked Out and immediately discards all non-Wound cards/);
assert.match(enemy, /Poison gives a Unit two Wounds/);
assert.match(enemy, /Paralyze destroys a Unit/);
assert.match(enemyExceptions, /Knock Out check counts Wounds added to hand during this combat only/);
assert.match(enemy, /Fortification restrictions no longer apply in this phase/);

const player = pvp.procedure.join(" ");
const pvpExceptions = pvp.exceptions.join(" ");
assert.match(pvp.summary, /Ranged and Siege Attacks followed by Melee Attacks/);
assert.match(player, /Portal or City space/);
assert.match(player, /End of Round has been announced/);
assert.match(player, /move that provokes a rampaging enemy/);
assert.match(player, /Fully Attends.*Round Order token face down/s);
assert.match(player, /Partially Attends.*cannot use a Source die/s);
assert.match(player, /Ranged and Siege Attacks phase, players take turns.*starting with the defender/);
assert.match(player, /only Siege Attacks/);
assert.match(player, /Sideways cards cannot contribute/);
assert.match(player, /partial blocking is allowed/i);
assert.match(player, /1 for every 2 points of total Block/);
assert.match(player, /attacker assigns Player versus Player damage/);
assert.match(player, /Armor is doubled for this assignment/);
assert.match(player, /Melee Attacks phase, the aggressor starts as attacker/);
assert.match(player, /Fortifications are ignored/);
assert.match(player, /sideways as physical Attack 1/);
assert.match(player, /Blocks reduce the attack by 1 for each point/);
assert.match(player, /spend 5 damage to steal an Artifact/);
assert.match(player, /damage equal to that space's unmodified Move cost/);
assert.match(player, /does not provoke rampaging enemies/);
assert.match(player, /both players pass, it is a draw/);
assert.match(player, /1 Fame plus 2 Fame for each Level they are below/);
assert.match(pvpExceptions, /Portal and City spaces/);
assert.match(pvpExceptions, /Fully Attending consumes the defender's next turn/);
assert.match(pvpExceptions, /Partially Attending leaves the defender vulnerable/);
assert.match(pvpExceptions, /Ranged and Siege Attack Blocks reduce the attack by 1 per 2 Block/);
assert.match(pvpExceptions, /Each Artifact stolen during Melee Attacks costs 5 damage/);
assert.match(player, /red card or red-mana Unit effect has no effect against a Unit with Fire Resistance/);
assert.match(player, /blue card or blue-mana Unit effect has no effect against a Unit with Ice Resistance/);
assert.match(player, /if it triggers only on a successful Block, it works only when the blocker reduces the attack to zero/);
assert.match(player, /count the opponent\x27s Ready Unwounded Units, Units contributing to the current attack or Block, and the enemy Hero/);
assert.match(player, /deduct its contribution; that Unit remains Spent/);
assert.match(player, /skips the Blocking and Damage-dealing phases can cancel one Ranged, Siege or Melee attack/);
assert.match(pvpExceptions, /does not cancel enemy special effects or Blocks/);
assert.match(pvpExceptions, /does not undo played cards or Spent Units/);

console.log("Ultimate Edition enemy combat and Player versus Player combat depth assertions passed.");
