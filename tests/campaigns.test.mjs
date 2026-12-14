import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {calculateStars} from "../js/campaigns.js";
const data=JSON.parse(await readFile(new URL("../data/campaigns/apocalypse-dragon-campaigns-solo.json",import.meta.url),"utf8"));
assert.equal(calculateStars(999,[[null,10,1],[11,null,4]],false),1);
assert.equal(calculateStars(10,[[null,10,1],[11,null,4]],true),1);
assert.equal(calculateStars(11,[[null,10,1],[11,null,4]],true),4);
for(const campaign of data.campaigns){for(const section of campaign.sections){for(const choice of section.choices||[]){for(const target of choice.scenario_options||[choice]){if(!target.score_bands)continue;for(const [min,max,stars] of target.score_bands){if(min!==null)assert.equal(calculateStars(min,target.score_bands,true),stars);if(max!==null)assert.equal(calculateStars(max,target.score_bands,true),stars);}}}if(section.score_bands){for(const [min,max,stars] of section.score_bands){if(min!==null)assert.equal(calculateStars(min,section.score_bands,true),stars);if(max!==null)assert.equal(calculateStars(max,section.score_bands,true),stars);}}}}
console.log("Campaign scoring tests passed.");
