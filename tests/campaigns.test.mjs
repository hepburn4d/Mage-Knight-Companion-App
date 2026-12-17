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


const againstHorsemen = apocalypseSolo.scenarios.find(s=>s.id==="against_the_horsemen_solo");
assert.equal(againstHorsemen.rounds,4,"Against the Horsemen solo must use its four-round limit");
assert(againstHorsemen.end_condition.includes("all Horsemen are defeated")&&againstHorsemen.end_condition.includes("human player has one last turn")&&againstHorsemen.end_condition.includes("Dummy does not"),"Against the Horsemen solo must grant only the human player a final turn after all Horsemen are defeated");
assert(againstHorsemen.victory_condition.includes("all four Horsemen")&&againstHorsemen.victory_condition.includes("ritual"),"Against the Horsemen solo victory requires defeating all four before the ritual");
assert.equal(againstHorsemen.scoring.per_horseman_defeated,4);
assert.equal(againstHorsemen.scoring.all_four_defeated_bonus,15);

const againstDragon = apocalypseSolo.scenarios.find(s=>s.id==="against_the_dragon_solo");
assert.equal(againstDragon.rounds,4,"Against the Dragon solo must use its four-round limit");
assert(againstDragon.end_condition.includes("Dragon is defeated")&&againstDragon.end_condition.includes("human player has one last turn")&&againstDragon.end_condition.includes("Dummy does not"),"Against the Dragon solo must grant only the human player a final turn after the Dragon is defeated");
assert.equal(againstDragon.victory_condition,"Defeat the Apocalypse Dragon.");
assert.equal(againstDragon.scoring.per_head_defeated_except_control,5);
assert.equal(againstDragon.scoring.all_heads_defeated_bonus,15);


const apocalypseReference = JSON.parse(await readFile(new URL("../data/rules/apocalypse-dragon-reference.json",import.meta.url),"utf8"));
const variantById = new Map(apocalypseReference.records.map(record=>[record.id,record]));
for (const id of ["greatest-quester","apocalypse-dragon-in-place-of-city","randomized-apocalypse-dragon-head-levels","alternative-random-mana-crystal-rewards"]) {
  const record=variantById.get(id);
  assert(record,`Missing official Apocalypse Dragon variant record: ${id}`);
  assert.equal(record.status,"official_variant",`${id} must remain identified as an optional official variant`);
  assert(record.printed_pages.length>0,`${id} must retain printed-page provenance`);
}
assert(variantById.get("greatest-quester").procedure.some(step=>step.includes("3 extra Fame"))&&variantById.get("greatest-quester").procedure.some(step=>step.includes("1 extra Fame")),"Greatest Quester must distinguish sole winner and tie scoring");
assert(variantById.get("randomized-apocalypse-dragon-head-levels").procedure.some(step=>step.includes("Reroll")&&step.includes("black or gold")),"Randomized Dragon head levels must reroll black and gold dice");
assert(variantById.get("alternative-random-mana-crystal-rewards").procedure.some(step=>step.includes("cannot reverse that decision")),"Quest sharing from an alternative crystal reward must be irreversible");


const mageKnightCity = variantById.get("mage-knight-in-a-city");
assert(mageKnightCity, "Mage Knight in a City variant must be catalogued");
assert.deepEqual(mageKnightCity.printed_pages,[43,44]);
for (const hero of ["Arythea","Goldyx","Norowas","Tovak","Wolfhawk","Krang","Braevalar","Coral"]) {
  assert(mageKnightCity.procedure.some(step=>step.startsWith(hero+":")),`Mage Knight in a City must include ${hero}'s effect`);
}
assert(mageKnightCity.procedure.some(step=>step.includes("reshuffle the Hero cards")),"Mage Knight in a City must explain reuse when there are too few Hero cards");
assert(mageKnightCity.procedure.some(step=>step.includes("Dummy Player as the ruler")),"Mage Knight in a City must include the specified Dummy Player fallback");
assert(mageKnightCity.exceptions.some(step=>step.includes("Brutal or Poison")),"Mage Knight in a City must preserve the attack-type city bonus clarification");


const questFaq = variantById.get("apocalypse-dragon-quest-card-faq");
assert(questFaq, "Individual Quest-card FAQ clarifications must be catalogued");
assert.deepEqual(questFaq.printed_pages,[47]);
for (const quest of ["Quest card 5","Quest card 7","Quest card 10","Quest card 12","Quest card 13","Quest card 15"]) {
  assert(questFaq.procedure.some(step=>step.startsWith(quest+",")),`Missing FAQ clarification for ${quest}`);
}
assert(mageKnightCity.procedure.some(step=>step.includes("Wolfhawk's Shield token is defeated")&&step.includes("remaining highest-Fame defender")),"Wolfhawk's city Shield token must transfer after its defender is defeated");


const generalFaq = variantById.get("apocalypse-dragon-general-faq");
assert(generalFaq, "General Apocalypse Dragon FAQ clarifications must be catalogued");
assert.deepEqual(generalFaq.printed_pages,[46,47]);
for (const term of ["Tempered Steel","Coordinated Attack","Combat Healer","Commandeer Vessel","Improve Fate","Change Fate","real player, not a Dummy Player","Refugee Camp","The Fractured Lands","Savage Harvesting"]) {
  assert(generalFaq.procedure.some(step=>step.includes(term)),`Missing FAQ coverage for ${term}`);
}
