#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = JSON.parse(await readFile(new URL("../data/rules/core-reference.json", import.meta.url), "utf8"));
const byId = new Map(source.records.map((record) => [record.id, record]));
const movement = byId.get("movement");
const interaction = byId.get("interaction");

for (const [id, record, page] of [
  ["movement", movement, 7],
  ["interaction", interaction, 8]
]) {
  assert.ok(record, `Missing core rule record: ${id}`);
  assert.equal(record.source_id, "ultimate_edition_rulebook_2018");
  assert.deepEqual(record.printed_pages, [page]);
  assert.ok(record.procedure.length >= 14, `${id} needs detailed procedural coverage`);
  assert.ok(record.exceptions.length >= 8, `${id} needs explicit exception coverage`);
}

const move = movement.procedure.join(" ");
const moveExceptions = movement.exceptions.join(" ");
assert.match(movement.summary, /Movement phase of a Regular turn/);
assert.match(move, /terrain of the space you are entering/);
assert.match(move, /city costs 2 Move points/);
assert.match(move, /spend 2 Move points and take the top tile/i);
assert.match(move, /fixed corner symbols and map shape/);
assert.match(move, /Countryside tiles must be placed adjacent to at least two/);
assert.match(move, /Core tiles must be adjacent to at least two/);
assert.match(move, /Orient each tile in the fixed direction matching the starting tile/);
assert.match(move, /Countryside tile removed from the game.*removed non-City Core tiles/s);
assert.match(move, /monastery.*Advanced Action card.*Unit offer/);
assert.match(move, /city.*City card.*garrison enemies/s);
assert.match(move, /additional effects to add Move points.*after revealing a tile/);
assert.match(move, /cannot change or power cards.*before the tile was revealed/);
assert.match(move, /provoke.*movement immediately ends/);
assert.match(move, /adventure-site space.*separate Action/);
assert.match(move, /safe space.*not contain another Hero except at a Portal or conquered City/);
assert.match(moveExceptions, /red X means inaccessible/);
assert.match(moveExceptions, /opponent-owned Keep/);
assert.match(moveExceptions, /Forced Withdrawal/);
assert.match(moveExceptions, /cannot occur outside the Movement phase/);

const interact = interaction.procedure.join(" ");
const interactExceptions = interaction.exceptions.join(" ");
assert.match(interaction.summary, /eligible inhabited site/);
assert.match(interact, /Reputation modifier.*immediately/);
assert.match(interact, /red X space.*cannot interact/);
assert.match(interact, /one Influence for each of your Shield tokens/);
assert.match(interact, /later Reputation changes.*do not alter/i);
assert.match(interact, /Healing points cost 3 Influence.*2 Influence/);
assert.match(interact, /Advanced Action for 6 Influence from the Unit offer/);
assert.match(interact, /Spell.*7 Influence plus one mana matching/);
assert.match(interact, /Red city.*12 Influence/);
assert.match(interact, /Blue city.*Spells/);
assert.match(interact, /White city.*any Unit type.*Elite Unit/);
assert.match(interact, /Green city.*Advanced Action/);
assert.match(interact, /any number and combination/);
assert.match(interact, /recruitment icons matches the site/);
assert.match(interact, /pay the Influence cost printed on that Unit card/);
assert.match(interact, /newly recruited Unit may be used immediately/);
assert.match(interact, /unspent Influence disappears/);
assert.doesNotMatch(interact, /alternate between generating Influence and spending it/);
assert.match(interactExceptions, /Reputation modifier is fixed immediately/);
assert.match(interactExceptions, /applies only once per turn/);
assert.match(interactExceptions, /monastery Advanced Action.*Unit offer/);

console.log("Ultimate Edition Movement and Interacting with Locals depth assertions passed.");
