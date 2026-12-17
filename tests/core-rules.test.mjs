#!/usr/bin/env node
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const source = JSON.parse(await readFile(new URL("../data/rules/core-reference.json", import.meta.url), "utf8"));
const byId = new Map(source.records.map((record) => [record.id, record]));
const setup = byId.get("game-setup");
const round = byId.get("round-sequence");
const turn = byId.get("player-turn");

for (const [id, record, page] of [
  ["game-setup", setup, 3],
  ["round-sequence", round, 4],
  ["player-turn", turn, 6]
]) {
  assert.ok(record, `Missing core rule record: ${id}`);
  assert.equal(record.source_id, "ultimate_edition_rulebook_2018");
  assert.deepEqual(record.printed_pages, [page]);
  assert.ok(record.procedure.length >= 10, `${id} must retain detailed procedure coverage`);
  assert.ok(record.exceptions.length >= 5, `${id} must retain exception coverage`);
}

assert.match(setup.summary, /scenario.*solo setup/i);
assert.match(setup.procedure.join(" "), /number of actual players plus two/);
assert.match(setup.procedure.join(" "), /At least half.*basic colours/);
assert.match(setup.procedure.join(" "), /Core tiles together.*Countryside tiles on top/);
assert.match(setup.procedure.join(" "), /Reveal and orient the required starting tiles as shown by the setup diagram/);
assert.match(setup.procedure.join(" "), /16 Basic Action cards/);
assert.match(setup.exceptions.join(" "), /use the number of actual players, not a standard Dummy Player/);
assert.match(setup.exceptions.join(" "), /Site Description cards own the rules/);

assert.match(round.procedure.join(" "), /Skip Round preparation for the first Round/);
assert.match(round.procedure.join(" "), /return all Units currently offered to the bottoms/);
assert.match(round.procedure.join(" "), /deal Regular Units only.*alternate Elite and Regular Units/s);
assert.match(round.procedure.join(" "), /monastery on the map that has not been burned/);
assert.match(round.procedure.join(" "), /lowest-position card/);
assert.match(round.procedure.join(" "), /lowest Fame first/);
assert.match(round.procedure.join(" "), /No effects may be played after a player's last turn/);
assert.match(round.exceptions.join(" "), /Wounded Units become Ready.*remain Wounded/);

assert.match(turn.procedure.join(" "), /before your turn.*on another player's turn/);
assert.match(turn.procedure.join(" "), /reaction to another player announcing an effect/);
assert.match(turn.procedure.join(" "), /face down.*miss this turn/);
assert.match(turn.procedure.join(" "), /If your hand is also empty, you must announce it/);
assert.match(turn.procedure.join(" "), /Movement, then a single Action/);
assert.match(turn.procedure.join(" "), /Unspent Move and Influence points.*lost/);
assert.match(turn.procedure.join(" "), /Standard Rest/);
assert.match(turn.procedure.join(" "), /Slow Recovery/);
assert.match(turn.procedure.join(" "), /Reroll and return any Source dice/);
assert.match(turn.exceptions.join(" "), /Forfeiting the turn.*does not grant the occupied space's benefit/);

console.log("Ultimate Edition core setup, round sequence and player-turn depth assertions passed.");
