import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {calculateStars} from "../js/campaigns.js";
const data=JSON.parse(await readFile(new URL("../data/campaigns/apocalypse-dragon-campaigns-solo.json",import.meta.url),"utf8"));
const catalog=JSON.parse(await readFile(new URL("../data/scenarios/official-solo-catalog.json",import.meta.url),"utf8"));
const scenarioIds=new Set(catalog.dedicated_solo_scenarios.map(s=>s.id));
assert.equal(calculateStars(999,[[null,10,1],[11,null,4]],false),1);
assert.equal(calculateStars(10,[[null,10,1],[11,null,4]],true),1);
assert.equal(calculateStars(11,[[null,10,1],[11,null,4]],true),4);
for(const campaign of data.campaigns){for(const section of campaign.sections){for(const choice of section.choices||[]){for(const target of choice.scenario_options||[choice]){if(!target.score_bands)continue;for(const [min,max,stars] of target.score_bands){if(min!==null)assert.equal(calculateStars(min,target.score_bands,true),stars);if(max!==null)assert.equal(calculateStars(max,target.score_bands,true),stars);}}}if(section.score_bands){for(const [min,max,stars] of section.score_bands){if(min!==null)assert.equal(calculateStars(min,section.score_bands,true),stars);if(max!==null)assert.equal(calculateStars(max,section.score_bands,true),stars);}}}}
console.log("Campaign scoring tests passed.");

const campaignIds=new Set(data.campaigns.map(c=>c.id));
assert.equal(campaignIds.size,data.campaigns.length,"Campaign IDs must be unique.");
for(const campaign of data.campaigns){
  const sections=new Map(campaign.sections.map(s=>[s.id,s]));
  assert.equal(sections.size,campaign.sections.length,`Section IDs must be unique in ${campaign.id}.`);
  assert.ok(sections.has(campaign.start),`Start section must exist in ${campaign.id}.`);
  for(const section of campaign.sections){
    if(section.next)assert.ok(sections.has(section.next),`Dangling next target ${section.next} in ${campaign.id}.`);
    if(section.next_if)for(const target of Object.values(section.next_if))assert.ok(sections.has(target),`Dangling conditional target ${target} in ${campaign.id}.`);
    for(const choice of section.choices||[]){
      const options=choice.scenario_options||[choice];
      for(const option of options)if(option.scenario_id)assert.ok(scenarioIds.has(option.scenario_id),`Unknown official scenario ${option.scenario_id} in ${campaign.id}.`);
    }
    const bands=section.score_bands||(section.choices||[]).flatMap(choice=>(choice.scenario_options||[choice]).map(option=>option.score_bands||[]).flat());
    for(let i=1;i<bands.length;i++){
      if(bands[i-1][1]!==null&&bands[i][0]!==null)assert.equal(bands[i-1][1]+1,bands[i][0],`Score bands must be contiguous in ${campaign.id}/${section.id}.`);
    }
  }
  const visited=new Set();
  const visit=id=>{if(visited.has(id))return;visited.add(id);const s=sections.get(id);if(!s)return;if(s.next)visit(s.next);if(s.next_if)Object.values(s.next_if).forEach(visit);};
  visit(campaign.start);
  assert.equal(visited.size,sections.size,`Every section must be reachable from ${campaign.start} in ${campaign.id}.`);
}
console.log("Campaign graph and scenario-reference tests passed.");

assert(data.rules.higher_level_procedure.some(step=>step.includes("Advanced Actions in the Units offer")&&step.includes("Do not return Advanced Actions that other players did not choose")),"Campaign carry-over must include the full Advanced Action replenishment pool and preserve unchosen cards");

const apocalypseSolo = JSON.parse(await readFile(new URL("../data/scenarios/apocalypse-dragon-solo.json",import.meta.url),"utf8"));
const againstApocalypse = apocalypseSolo.scenarios.find(s=>s.id==="against_the_apocalypse_solo");
assert(againstApocalypse.end_condition.includes("at least 2 Destroyed Site tokens")&&againstApocalypse.end_condition.includes("one floor each of the Ziggurat and Pyramid"),"Against the Apocalypse solo must end only after both inventory and site-conquest conditions are met");
assert(againstApocalypse.end_condition.includes("human player then has one last turn"),"Against the Apocalypse solo must grant the human player one final turn after triggering the end");
