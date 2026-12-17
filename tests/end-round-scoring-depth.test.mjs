#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = JSON.parse(await readFile(new URL("../data/rules/core-reference.json", import.meta.url), "utf8"));
const byId = new Map(source.records.map((record) => [record.id, record]));
const round = byId.get("round-sequence");
const end = byId.get("end-of-round");
const final = byId.get("final-scoring");
const scenario = byId.get("scenario-scoring");

for (const [id, record, pages, minProcedure, minExceptions] of [
  ["round-sequence", round, [4], 18, 8],
  ["end-of-round", end, [4, 5, 6], 10, 8],
  ["final-scoring", final, [19], 8, 6],
  ["scenario-scoring", scenario, [19, 20], 7, 7]
]) {
  assert.ok(record, `Missing Round/Scoring rule record: ${id}`);
  assert.ok(record.source_id, `${id} must identify its primary source`);
  assert.deepEqual(record.printed_pages, pages);
  assert.ok(record.procedure.length >= minProcedure, `${id} needs detailed procedural coverage`);
  assert.ok(record.exceptions.length >= minExceptions, `${id} needs explicit exception coverage`);
}

const roundText = round.procedure.join(" ");
assert.match(roundText, /empty at the start of their turn, they may announce End of Round/);
assert.match(roundText, /each other player takes one final turn/);
assert.match(roundText, /scenario's end conditions/);
assert.match(roundText, /whichever event occurred first/);
assert.match(roundText, /No effects may be played after a player's last turn/);

const endText = end.procedure.join(" ");
const endExceptions = end.exceptions.join(" ");
assert.match(endText, /If your Deed deck is empty but you have cards in your hand, you may either announce End of Round or take your turn/);
assert.match(endText, /both your Deed deck and hand are empty, you must announce End of Round/);
assert.match(endText, /do not take a turn/);
assert.match(endText, /cannot play cards, use Skills or Units/);
assert.match(endText, /do not gain a Magical Glade benefit/);
assert.match(endText, /each other player takes one final turn/);
assert.match(endText, /cards in hand, discard pile and Deed deck are shuffled together, including Wounds/);
assert.match(endText, /Readies all Units, including Wounded Units \(this does not Heal them\)/);
assert.match(endText, /may return assigned Banner Artifacts/);
assert.match(endText, /ascending Fame order, lowest Fame first/);
assert.match(endExceptions, /cooperative\/competitive Skill tokens in the centre are returned/);
assert.match(endExceptions, /cannot newly affect other players/);
assert.match(endExceptions, /Level Up is processed at the end of their first turn in the new Round/);

const finalText = final.procedure.join(" ");
const finalExceptions = final.exceptions.join(" ");
assert.match(finalText, /2 Fame for each Spell and 1 Fame for each Advanced Action/);
assert.match(finalText, /Greatest Leader.*half its level, rounded down/s);
assert.match(finalText, /2 Fame for each Shield token.*adventure site/);
assert.match(finalText, /2 Fame for each Artifact.*1 Fame for every two crystals/);
assert.match(finalText, /2 Fame for each Shield token.*Keep, Mage Tower or Monastery/);
assert.match(finalText, /2 Fame for each Wound card/);
assert.match(finalExceptions, /Shield tokens on unconquered Cities do not count/);
assert.match(finalExceptions, /scenario that says 'award no titles'/);
assert.match(finalExceptions, /thrown away during the game are out of the game/);

const scenarioText = scenario.procedure.join(" ");
const scenarioExceptions = scenario.exceptions.join(" ");
assert.match(scenarioText, /Full Conquest: apply standard Achievement scoring/);
assert.match(scenarioText, /7 Fame for each City where the player is the leader/);
assert.match(scenarioText, /4 Fame for each City where the player has at least one Shield/);
assert.match(scenarioText, /Solo Conquest: take the Hero's Fame as the base/);
assert.match(scenarioText, /award no titles/);
assert.match(scenarioText, /10 points for each City conquered/);
assert.match(scenarioText, /30 for each Round finished before the Round limit/);
assert.match(scenarioText, /Dummy Player Deed card not yet flipped/);
assert.match(scenarioText, /Full Cooperation: take the lowest Fame among the players/);
assert.match(scenarioText, /only the player with the highest category score/);
assert.match(scenarioText, /every player is leader of at least one conquered City/);
assert.match(scenarioText, /Blitz Cooperation inherits the Full Cooperation scoring framework/);
assert.match(scenarioExceptions, /count only Cities that were intended to be in play/);
assert.match(scenarioExceptions, /underlying Achievement category points/);

console.log("Ultimate Edition End of Round and Final Scoring depth assertions passed.");
