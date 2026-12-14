import assert from "node:assert/strict";
import {createDummyState,beginDummyTurn,resolveDummyColour,finishDummyTurn,startNewDummyRound} from "../js/domain/dummy-player.js";

const initial=createDummyState({red:1,blue:2,green:0},16);
const first=beginDummyTurn(initial);
assert.equal(first.deck,13);
assert.equal(first.discard,3);
assert.equal(first.phase,"colour-check");
const bonus=resolveDummyColour(first,"blue");
assert.equal(bonus.deck,11);
assert.equal(bonus.discard,5);
assert.equal(bonus.bonusFlips,2);
assert.equal(finishDummyTurn(bonus).phase,"ready");

const short=beginDummyTurn(createDummyState({red:1,blue:0,green:0},2));
assert.equal(short.initialFlips,2);
assert.equal(short.deck,0);
assert.equal(resolveDummyColour(short,"red").bonusFlips,0);

const exhausted=beginDummyTurn(createDummyState({red:1,blue:1,green:1},0));
assert.equal(exhausted.phase,"round-end");
assert.equal(exhausted.roundEndAnnounced,true);
const next=startNewDummyRound({...exhausted,discard:14});
assert.equal(next.deck,15);
assert.equal(next.discard,0);
assert.equal(next.roundEndAnnounced,false);
console.log("Dummy Player domain tests passed.");
