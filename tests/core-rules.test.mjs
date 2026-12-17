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

// Checkpoint 104 — Deed Cards: printed rules, walkthrough guidance and Compendium clarification.
const deed=byId.get("deed-cards");
assert.ok(deed,"Missing Deed Cards rule record");
assert.equal(deed.source_id,"ultimate_edition_rulebook_2018");
assert.deepEqual(deed.printed_pages,[4]);
assert.ok(deed.procedure.some(x=>/Action card.*basic effect.*strong effect/i.test(x)));
assert.ok(deed.procedure.some(x=>/Spell.*Night.*black mana/i.test(x)));
assert.ok(deed.procedure.some(x=>/Artifact.*thrown away/i.test(x)));
assert.ok(deed.procedure.some(x=>/Wound card cannot be played/i.test(x)));
assert.ok(deed.procedure.some(x=>/sideways.*Move 1.*Influence 1.*Attack 1.*Block 1/i.test(x)));
assert.ok(deed.procedure.some(x=>/sideways.*cannot be powered by mana/i.test(x)));
assert.ok(deed.procedure.some(x=>/Action card.*Basic Action.*Advanced Action/i.test(x)));
assert.ok(deed.exceptions.some(x=>/Ranged Attack, Siege Attack.*elemental/i.test(x)));
assert.ok(deed.exceptions.some(x=>/Wound cards cannot be played, discarded or thrown away/i.test(x)));
assert.ok(deed.exceptions.some(x=>/Walkthrough clarification.*cannot be powered by mana/i.test(x)));
assert.ok(deed.exceptions.some(x=>/Compendium clarification.*at least one Deed card/i.test(x)));
assert.ok(deed.supporting_source_ids.includes("ultimate_edition_walkthrough_2018"));
assert.ok(deed.supporting_source_ids.includes("community_qa_2026_12_09"));
assert.equal(deed.status,"official_rule","Compendium material must remain labelled as clarification, not printed rule text");
// Checkpoint 105 — Using Units: Command tokens, readiness, wounds, recruitment and Banners.
const units=byId.get("using-units");
assert.ok(units,"Missing Using Units rule record");
assert.equal(units.source_id,"ultimate_edition_rulebook_2018");
assert.deepEqual(units.printed_pages,[5]);
assert.ok(units.procedure.some(x=>/Regular and Elite decks/i.test(x)));
assert.ok(units.procedure.some(x=>/Command token above.*Ready.*token on.*Spent.*Wound card.*Wounded/i.test(x)));
assert.ok(units.procedure.some(x=>/Ready\/Spent state and Wounded\/unwounded state are independent/i.test(x)));
assert.ok(units.procedure.some(x=>/newly recruited Unit.*Ready and not Wounded/i.test(x)));
assert.ok(units.procedure.some(x=>/disband one of your Units/i.test(x)));
assert.ok(units.procedure.some(x=>/mana before choosing an ability/i.test(x)));
assert.ok(units.procedure.some(x=>/Banner Artifact may be assigned/i.test(x)));
assert.ok(units.procedure.some(x=>/Banner.*strong effect.*inaccessible/i.test(x)));
assert.ok(units.procedure.some(x=>/end of the Round.*automatically Readied/i.test(x)));
assert.ok(units.procedure.some(x=>/timing significance of Unit ability icons is disputed|phase-related icons/i.test(x)));
assert.ok(units.exceptions.some(x=>/readiness and Wounded state are independent/i.test(x)));
assert.ok(units.exceptions.some(x=>/voluntary disbanding is normally allowed only while recruiting/i.test(x)));
assert.ok(units.exceptions.some(x=>/timing.*Unit ability icons.*disputed/i.test(x)));
assert.ok(units.exceptions.some(x=>/Banner of Command may replace a Command token/i.test(x)));
assert.ok(units.exceptions.some(x=>/Thugs and Heroes have special Reputation-based recruitment modifiers/i.test(x)));
assert.ok(units.supporting_source_ids.includes("ultimate_edition_walkthrough_2018"));
assert.ok(units.supporting_source_ids.includes("lost_legion_rulebook_2013"));
assert.ok(units.supporting_source_ids.includes("community_qa_2026_12_09"));
assert.equal(units.status,"official_rule","Secondary clarifications and expansion modifications remain separately labelled");
// Checkpoint 106 — Using Skills: token acquisition, timing classes and interactive effects.
const skills=byId.get("using-skills");
assert.ok(skills,"Missing Using Skills rule record");
assert.equal(skills.source_id,"ultimate_edition_rulebook_2018");
assert.deepEqual(skills.printed_pages,[5]);
assert.ok(skills.procedure.some(x=>/even-numbered Fame level/i.test(x)));
assert.ok(skills.procedure.some(x=>/own character set or from another character's set/i.test(x)));
assert.ok(skills.procedure.some(x=>/once per Round, normally/i.test(x)));
assert.ok(skills.procedure.some(x=>/Motivation.*another player's turn/i.test(x)));
assert.ok(skills.procedure.some(x=>/persistent\/interactive symbol/i.test(x)));
assert.ok(skills.procedure.some(x=>/once each turn/i.test(x)));
assert.ok(skills.procedure.some(x=>/Cooperative Skills replace Competitive Skills/i.test(x)));
assert.ok(skills.procedure.some(x=>/secondary benefit.*ensuing turn only/i.test(x)));
assert.ok(skills.procedure.some(x=>/eleven Skill tokens/i.test(x)));
assert.ok(skills.exceptions.some(x=>/face-up\/face-down Round Order token/i.test(x)));
assert.ok(skills.exceptions.some(x=>/does not count as the Action phase/i.test(x)));
assert.ok(skills.exceptions.some(x=>/may not take one of their own Skills/i.test(x)));
assert.ok(skills.exceptions.some(x=>/Flip-Back abilities/i.test(x)));
assert.ok(skills.supporting_source_ids.includes("ultimate_edition_walkthrough_2018"));
assert.ok(skills.supporting_source_ids.includes("community_qa_2026_12_09"));
assert.equal(skills.status,"official_rule","Walkthrough and Compendium clarifications remain distinguished from printed rulebook text");
// Checkpoint 107 — Using Mana: pure mana, crystals, Source access and timing exceptions.
const mana=byId.get("using-mana");
assert.ok(mana,"Missing Using Mana rule record");
assert.equal(mana.source_id,"ultimate_edition_rulebook_2018");
assert.deepEqual(mana.printed_pages,[3,5]);
assert.ok(mana.procedure.some(x=>/four basic colours.*red, blue, white and green/i.test(x)));
assert.ok(mana.procedure.some(x=>/mana token in the player's Play area/i.test(x)));
assert.ok(mana.procedure.some(x=>/up to three crystals of each basic colour/i.test(x)));
assert.ok(mana.procedure.some(x=>/A crystal may be turned into pure mana.*during its owner's turn/i.test(x)));
assert.ok(mana.procedure.some(x=>/general effect that grants a crystal/i.test(x))||mana.exceptions.some(x=>/general effect that grants a crystal/i.test(x)));
assert.ok(mana.procedure.some(x=>/number of actual players plus two/i.test(x)));
assert.ok(mana.procedure.some(x=>/at least half must show basic colours/i.test(x)));
assert.ok(mana.procedure.some(x=>/one free mana die/i.test(x)));
assert.ok(mana.procedure.some(x=>/separate use and does not consume.*one free Source die/i.test(x)));
assert.ok(mana.procedure.some(x=>/Take the die only when ready to spend/i.test(x)));
assert.ok(mana.procedure.some(x=>/reroll every Source die they took and used/i.test(x)));
assert.ok(mana.procedure.some(x=>/depleted.*does not itself prevent a player from taking it/i.test(x)));
assert.ok(mana.procedure.some(x=>/Dungeon or Tomb.*always Night/i.test(x)));
assert.ok(mana.procedure.some(x=>/gold die.*immediately choose/i.test(x)));
assert.ok(mana.procedure.some(x=>/Mana tokens gained while it is not the player's turn/i.test(x)));
assert.ok(mana.exceptions.some(x=>/Crystal Mine.*combat-reward procedures.*give nothing rather than a mana token/i.test(x)));
assert.ok(mana.exceptions.some(x=>/additional to the one free Source die/i.test(x)));
assert.ok(mana.exceptions.some(x=>/depleted Source dice may still be taken/i.test(x)));
assert.ok(mana.exceptions.some(x=>/basic effect of Mana Pull/i.test(x)));
assert.ok(mana.exceptions.some(x=>/gold Source die taken during Day must be assigned a basic colour and spent immediately/i.test(x)));
assert.ok(mana.exceptions.some(x=>/red or blue mana.*Attack or Block.*Fire or Ice/i.test(x)));
assert.ok(mana.supporting_source_ids.includes("ultimate_edition_walkthrough_2018"));
assert.ok(mana.supporting_source_ids.includes("community_qa_2026_12_09"));
assert.equal(mana.status,"official_rule","Walkthrough and Compendium clarifications remain separately labelled from printed rulebook rules");