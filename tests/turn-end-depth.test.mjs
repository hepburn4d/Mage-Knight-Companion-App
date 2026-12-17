#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = JSON.parse(await readFile(new URL("../data/rules/core-reference.json", import.meta.url), "utf8"));
const byId = new Map(source.records.map((record) => [record.id, record]));
const end = byId.get("end-of-turn");
const forced = byId.get("forced-withdrawal");
const wounds = byId.get("wounds-healing");

for (const [id, record, pages, minProcedure, minExceptions] of [
  ["end-of-turn", end, [11], 8, 8],
  ["forced-withdrawal", forced, [7, 11], 7, 5],
  ["wounds-healing", wounds, [11], 10, 8]
]) {
  assert.ok(record, `Missing turn-end rule record: ${id}`);
  assert.equal(record.source_id, "ultimate_edition_rulebook_2018");
  assert.deepEqual(record.printed_pages, pages);
  assert.ok(record.procedure.length >= minProcedure, `${id} needs detailed procedural coverage`);
  assert.ok(record.exceptions.length >= minExceptions, `${id} needs explicit exception coverage`);
}

const endText = end.procedure.join(" ");
const endExceptions = end.exceptions.join(" ");
assert.match(endText, /reroll and return every mana die/);
assert.match(endText, /Forced Withdrawal if your Hero is not on a safe space/);
assert.match(endText, /one Wound card into your hand for each space moved/);
assert.match(endText, /return all mana tokens there to the bank/i);
assert.match(endText, /thrown-away Wounds return to the Wound pile/);
assert.match(endText, /Artifact rewards, draw one more Artifact/);
assert.match(endText, /If your Fame marker crossed one or more Level lines/);
assert.match(endText, /If your hand is already above the limit, do not discard down/);
assert.match(endText, /Long Night may be used during the draw itself/);
assert.match(endText, /cannot use Skills, Spells or other effects/);
assert.match(endExceptions, /return mana tokens, not mana crystals/);
assert.match(endExceptions, /no longer be used during the sequence/);

const forcedText = forced.procedure.join(" ");
const forcedExceptions = forced.exceptions.join(" ");
assert.match(forcedText, /accessible under normal conditions/);
assert.match(forcedText, /unconquered fortified site/);
assert.match(forcedText, /Keep owned by an opponent/);
assert.match(forcedText, /another Hero except at a Portal or conquered City/);
assert.match(forcedText, /one Wound card into the Hero's hand for each space moved/);
assert.match(forcedText, /does not cost Move points/);
assert.match(forcedText, /does not provoke Rampaging Enemies/);
assert.match(forcedText, /failed.*assault.*not itself Forced Withdrawal/s);
assert.match(forcedText, /movement ends on a space occupied by another player when Player versus Player combat is not allowed/);
assert.match(forcedText, /spaces traversed on earlier turns/);
assert.match(forcedExceptions, /not itself Forced Withdrawal/);

const woundText = wounds.procedure.join(" ");
const woundExceptions = wounds.exceptions.join(" ");
assert.match(woundText, /Wound cards.*add.*Hero's hand/);
assert.match(woundText, /Standard Rest, Slow Recovery.*discard pile/);
assert.match(woundText, /shuffled into the Deed deck/);
assert.match(woundText, /cannot be activated or assigned damage in combat/);
assert.match(woundText, /retains its Ready or Spent state/);
assert.match(woundText, /including while Resting, but not during combat/);
assert.match(woundText, /one Healing point to throw away one Wound card from your hand/);
assert.match(woundText, /Healing points equal to that Unit's level for each Wound removed/);
assert.match(woundText, /Combat Healer Skill.*during combat/);
assert.match(woundText, /Any unspent Healing points are lost when combat begins/);
assert.match(woundText, /Magical Glade is not a Healing effect/);
assert.match(woundExceptions, /Discarding a Wound through Rest is not Healing/);
assert.match(woundExceptions, /Combat Healer Skill is an official expansion exception/);
assert.match(woundExceptions, /Magical Glade's Wound removal is not Healing/);

console.log("Ultimate Edition End of Turn, Forced Withdrawal, and Wounds/Healing depth assertions passed.");
