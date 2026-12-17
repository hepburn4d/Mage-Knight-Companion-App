import {isRuleApplicable,defaultApplicability} from "./rule-applicability.mjs?v=0.5.346";
const files=["core-reference.json","lost-legion-reference.json","shades-reference.json","apocalypse-dragon-reference.json"];

const opponentDataFiles=["standard-dummy.json","proxy-player.json"];
const campaignDataFiles=["campaigns/apocalypse-dragon-campaigns-solo.json"];
const scenarioDataFiles=["scenarios/volkare-solo.json","scenarios/shades-of-tezla-solo.json","scenarios/apocalypse-dragon-solo.json"];
const sectionLabels={setup:"Setup",tactics:"Tactics",turn:"Turn procedure",new_round:"Preparing a new Round",solo_skills:"Solo Skills",objectives:"Objectives",movement:"Movement",actions:"Actions",decisions:"Player choices",scenario_compatibility:"Scenario compatibility"};
function flattenOpponentSection(value,prefix=""){
 if(Array.isArray(value))return value.flatMap(item=>flattenOpponentSection(item,prefix));
 if(value&&typeof value==="object")return Object.entries(value).flatMap(([key,item])=>flattenOpponentSection(item,prefix?prefix+" — "+key.replaceAll("_"," "):key.replaceAll("_"," ")));
 return value==null?[]:[(prefix?prefix+": ":"")+String(value)];
}
export function campaignDataToRuleRecord(topic,campaignData){
 const procedure=[];
 procedure.push("Campaign format: official solo campaigns from the Apocalypse Dragon Campaign Book.");
 procedure.push(...(campaignData.rules?.higher_level_procedure||[]).map((step,index)=>`Between scenarios ${index+1}: ${step}`));
 for(const campaign of campaignData.campaigns||[]){
  procedure.push(`— ${campaign.name}`);
  procedure.push(`Start at section ${campaign.start}.`);
  for(const section of campaign.sections||[]){
   procedure.push(`${section.id} — ${section.title}${section.terminal?" (campaign ending)":""}.`);
   const choices=section.choices||[];
   for(const choice of choices){
    const scenarioName=choice.label||choice.scenario||choice.scenario_id||choice.id;
    const expansion=choice.expansion?` [${choice.expansion}]`:"";
    const level=choice.starting_level||choice.level?`; starting level ${choice.starting_level||choice.level}`:"";
    const bands=choice.score_bands?`; solo score bands ${choice.score_bands.map(([min,max,stars])=>`${min??"below"}–${max??"above"}: ${stars} star${stars===1?"":"s"}`).join("; ")}`:"";
    procedure.push(`Choice ${choice.id}: ${scenarioName}${choice.scenario&&choice.label?` — ${choice.scenario}`:""}${expansion}${level}${bands}.`);
    for(const option of choice.scenario_options||[]){
     procedure.push(`Scenario option: ${option.scenario||option.scenario_id}${option.expansion?` [${option.expansion}]`:""}${option.rounds?`; round limit ${option.rounds}`:""}.`);
     if(option.scenario_id)procedure.push(`Scenario link: ${option.scenario_id}.`);
     if(option.score_bands)procedure.push(`Solo score bands: ${option.score_bands.map(([min,max,stars])=>`${min??"below"}–${max??"above"}: ${stars} star${stars===1?"":"s"}`).join("; ")}.`);
    }
    if(choice.scenario_id)procedure.push(`Scenario link: ${choice.scenario_id}.`);
    if(choice.variants?.length)procedure.push(`Variant: ${choice.variants.join(", ")}.`);
    if(choice.faction_tokens)procedure.push(`Faction token allowance: up to ${choice.faction_tokens.max} ${choice.faction_tokens.faction} token(s).`);
    if(choice.rounds)procedure.push(`Round limit: ${choice.rounds}.`);
   }
   if(section.scenario)procedure.push(`Scenario: ${section.scenario}${section.expansion?` [${section.expansion}]`:""}.`);
   if(section.scenario_id)procedure.push(`Scenario link: ${section.scenario_id}.`);
   if(section.starting_level||section.level)procedure.push(`Starting level: ${section.starting_level||section.level}.`);
   if(section.score_bands)procedure.push(`Solo score bands: ${section.score_bands.map(([min,max,stars])=>`${min??"below"}–${max??"above"}: ${stars} star${stars===1?"":"s"}`).join("; ")}.`);
   if(section.next)procedure.push(`Next section: ${section.next}.`);
   if(section.next_if)procedure.push(`Branch: Dragon defeated → ${section.next_if.dragon_defeated}; Dragon not defeated → ${section.next_if.dragon_not_defeated}.`);
   if(section.action)procedure.push(`Campaign action: ${section.action}.`);
  }
 }
 const exceptions=[
  `Non-victory does not end the campaign; it awards one campaign star regardless of score.`,
  `Record the exact Reputation track space after each scenario, including L/H when a modifier appears twice.`,
  `Campaign star thresholds are inclusive score bands and are overridden by the one-star non-victory rule.`,
  `Source transcription covers printed Campaign Book pages ${(campaignData.source?.pages||[]).join("–")}.`
 ];
 return {...topic,summary:"Two official solo campaigns: Short Campaign — Apocalypse and Long Campaign — The Council of the Void. Includes scenario branches, starting levels, variants, score-to-star bands, carry-over and campaign endings.",procedure,exceptions,source_pages:campaignData.source?.pages||[],topic_id:topic.id};
}

export function scenarioDataToRuleRecord(topic,scenarioData){
 const procedure=[];
 const common=scenarioData.common||scenarioData.common_solo||{};
 if(Object.keys(common).length){
  procedure.push("— Shared solo procedure");
  procedure.push(...flattenOpponentSection(common));
 }
 if(scenarioData.source_overrides){
  procedure.push("— Source-specific overrides");
  procedure.push(...flattenOpponentSection(scenarioData.source_overrides));
 }
 for(const scenario of scenarioData.scenarios||[]){
  procedure.push("— "+(scenario.name||scenario.id||"Scenario"));
  const detail={...scenario};
  for(const key of ["id","name","audit","source_pages","printed_page"])delete detail[key];
  procedure.push(...flattenOpponentSection(detail));
 }
 const sourcePages=[...new Set([
  ...(scenarioData.source?.printed_pages||[]),
  ...(scenarioData.scenarios||[]).flatMap(s=>s.source_pages|| (s.printed_page?[s.printed_page]:[]))
 ])].sort((a,b)=>a-b);
 const summary=topic.id==="volkare"
  ?"General Volkare solo rules, including the shared setup, automated turn algorithm, phase transitions, combat outcomes and end conditions."
  :topic.id==="volkare-solo-scenarios"
   ?"Official Volkare solo scenario setups, difficulty levels, round limits, special rules, victory conditions and scoring."
   :topic.id==="shades-solo-scenarios"
    ?"Official Shades of Tezla solo scenarios, including setup, faction rules, objectives, end conditions and scoring."
    :"Official Apocalypse Dragon solo scenarios, including setup, starting modifiers, special rules, objectives, end conditions and scoring.";
 return {...topic,summary,procedure,exceptions:[],source_pages:sourcePages,topic_id:topic.id};
}

export function opponentDataToRuleRecord(topic,opponent){
 const sectionKeys=opponent.id==="standard_dummy"
  ?["setup","tactics","turn","new_round","solo_skills"]
  :["setup","tactics","turn","objectives","movement","actions","decisions","new_round"];
 const procedure=sectionKeys.flatMap(key=>{
  const values=flattenOpponentSection(opponent[key]);
  return values.length?["— "+(sectionLabels[key]||key),...values]:[];
 });
 const exceptions=[
  ...flattenOpponentSection(opponent.automation_boundary).map(value=>"Companion boundary: "+value),
  ...flattenOpponentSection(opponent.scenario_compatibility).map(value=>"Compatibility: "+value),
  ...flattenOpponentSection(opponent.notes).map(value=>"Note: "+value),
  ...flattenOpponentSection(opponent.state_requirements).map(value=>"Tracked state: "+value)
 ];
 const pages=opponent.source?.printed_pages||[];
 return {...topic,...opponent,title:topic.title,summary:opponent.id==="standard_dummy"
  ?"Official automated opponent: setup, Tactic timing, card-flip algorithm, crystal triggers, Round preparation and solo Skill handling."
  :"Optional active Dummy variant: objective selection, movement, map actions, interactions and decision priorities.",
  keywords:[...(topic.keywords||[]),...flattenOpponentSection(opponent).filter(value=>typeof value==="string")],
  procedure,exceptions,source_pages:pages,topic_id:topic.id};
}

let indexPromise;
const gameOptions=[
 {id:"base_game",label:"Base Game",tone:"base"},
 {id:"lost_legion",label:"The Lost Legion",tone:"lost-legion"},
 {id:"krang",label:"Krang",tone:"krang"},
 {id:"shades_of_tezla",label:"Shades of Tezla",tone:"shades"},
 {id:"apocalypse_dragon",label:"The Apocalypse Dragon",tone:"apocalypse"}
];
let activeGameFilters=new Set(["base_game"]);
function filterSummary(){const selected=gameOptions.filter(option=>activeGameFilters.has(option.id));if(!selected.length)return "No games selected";if(selected.length===1)return selected[0].label;return `${selected.length} games/expansions selected`;}
async function loadIndex(){if(indexPromise)return indexPromise;indexPromise=(async()=>{const [catalog,...loaded]=await Promise.all([fetch("./data/rules/catalog.json").then(r=>{if(!r.ok)throw Error("Rules index unavailable");return r.json()}),...files.map(file=>fetch("./data/rules/"+file).then(r=>{if(!r.ok)throw Error("Rule records unavailable");return r.json()})),...opponentDataFiles.map(file=>fetch("./data/opponents/"+file).then(r=>{if(!r.ok)throw Error("Opponent reference unavailable");return r.json()})),...campaignDataFiles.map(file=>fetch("./data/"+file).then(r=>{if(!r.ok)throw Error("Campaign reference unavailable");return r.json()})),...scenarioDataFiles.map(file=>fetch("./data/"+file).then(r=>{if(!r.ok)throw Error("Scenario reference unavailable");return r.json()}))]);const groups=loaded.slice(0,files.length),opponents=new Map(loaded.slice(files.length,files.length+opponentDataFiles.length).map(record=>[record.id,record])),campaigns=new Map(loaded.slice(files.length+opponentDataFiles.length,files.length+opponentDataFiles.length+campaignDataFiles.length).map((record,index)=>[campaignDataFiles[index],record])),scenarios=new Map(loaded.slice(files.length+opponentDataFiles.length+campaignDataFiles.length).map((record,index)=>[scenarioDataFiles[index],record]));const records=new Map(groups.flatMap(group=>group.records).map(record=>[record.id,record]));const topics=[];for(const topic of catalog.rules){if(topic.record_ids?.length){for(const id of topic.record_ids){const record=records.get(id);if(record)topics.push({...topic,...record,topic_id:topic.id});}}else if(topic.record_file){const group=groups.find(item=>item.records.some(record=>record.id===topic.id));const record=group?.records.find(item=>item.id===topic.id);if(record)topics.push({...topic,...record,topic_id:topic.id});}else if(topic.data_file){const opponent=topic.data_file.startsWith("data/opponents/")?opponents.get(topic.id==="dummy-player"?"standard_dummy":topic.id==="proxy-player"?"proxy_player":""):null;const campaignData=topic.data_file.startsWith("data/campaigns/")?campaigns.get(topic.data_file.replace("data/","")):null;const scenarioData=topic.data_file.startsWith("data/scenarios/")?scenarios.get(topic.data_file.replace("data/","")):null;if(opponent)topics.push(opponentDataToRuleRecord(topic,opponent));else if(campaignData)topics.push(campaignDataToRuleRecord(topic,campaignData));else if(scenarioData)topics.push(scenarioDataToRuleRecord(topic,scenarioData));else topics.push({...topic,topic_id:topic.id,summary:topic.summary||topic.title,keywords:topic.keywords||[],applies_to:topic.applies_to||defaultApplicability[topic.source_id]||[]});}}return [...new Map(topics.map(item=>[item.id,item])).values()];})();return indexPromise;}
const esc=value=>String(value??"").replace(/[&<>"]/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[char]));
const sourceLabels={
 ultimate_edition_rulebook_2018:{label:"Base Game",tone:"base",note:"Ultimate Edition rulebook."},
 ultimate_edition_walkthrough_2018:{label:"Base Game",tone:"base",note:"Official Ultimate Edition walkthrough."},
 lost_legion_rulebook_2013:{label:"The Lost Legion",tone:"lost-legion"},
 shades_of_tezla_rulebook_2015:{label:"Shades of Tezla",tone:"shades"},
 apocalypse_dragon_rulebook_2026:{label:"The Apocalypse Dragon",tone:"apocalypse",note:"Apocalypse Dragon rulebook."},
 apocalypse_dragon_campaign_book:{label:"The Apocalypse Dragon",tone:"apocalypse",note:"Apocalypse Dragon Campaign Book."}
};
function authorityLabels(record){
 const labels=[];
 if(record.source_id==="ultimate_edition_walkthrough_2018")labels.push(["Official walkthrough","walkthrough"]);
 else if(record.status==="official_faq")labels.push(["Publisher FAQ","publisher"]);
 else if(record.status==="official_variant")labels.push(["Official variant","variant"]);
 else if(record.status==="optional_variant")labels.push(["Optional variant","variant"]);
 else if(record.status==="official_rule")labels.push(["Official rule","official"]);
 else if(record.status==="community_interpretation")labels.push(["Community interpretation","community"]);
 if(record.supporting_source_ids?.includes("community_qa_2026_12_09"))labels.push(["Community Q&A","community"]);
 return labels;
}
function sourceMarkup(record){
 const source=sourceLabels[record.source_id]||{label:"Source unclassified",tone:"unknown"};
 const game=`<span class="rule-source-badge rule-source-${source.tone}">${esc(source.label)}</span>`;
 const authority=authorityLabels(record).map(([label,tone])=>`<span class="rule-authority-badge rule-authority-${tone}">${esc(label)}</span>`).join("");
 return game+authority;
}
function sourceNote(record){
 const source=sourceLabels[record.source_id];
 const pages=record.source_pages?.length?record.source_pages:record.printed_pages;
 const pageNote=pages?.length?`${source?.note||"Official source"}, printed pp. ${pages.join(", ")}.`:"";
 const supporting=(record.supporting_source_ids||[]).map(id=>{
  if(id==="community_qa_2026_12_09")return "Community Q&A is an unofficial secondary cross-check only; it does not override the rulebook and does not cover Apocalypse Dragon.";
  if(id==="ultimate_edition_walkthrough_2018")return "The official walkthrough is supporting explanation; the rulebook remains primary.";
  return "";
 }).filter(Boolean);
 return [...new Set([source?.note||"",pageNote,...supporting])].filter(Boolean).join(" ");
}
const expandedRuleIds=new Set();
function ruleSearchText(record){return [record.title,record.summary,...(record.keywords||[]),...(record.procedure||[]),...(record.exceptions||[])].join(" ").toLowerCase();}
function renderResults(root,records,allRecords=records){
 const list=root.querySelector("#rule-results");
 root.querySelector("#result-count").textContent=`${records.length} ${records.length===1?"result":"results"}`;
 if(!records.length){list.innerHTML='<div class="empty-state">No matching rules.</div>';return;}
 const lookup=new Map(allRecords.map(record=>[record.id,record]));
 list.innerHTML=records.map(record=>{
  const related=(record.related_rule_ids||[]).map(id=>lookup.get(id)).filter(Boolean);
  const relatedMarkup=related.length?`<div class="rule-related"><span>Related rules:</span>${related.map(item=>`<button type="button" data-related-rule="${esc(item.id)}">${esc(item.title)}</button>`).join("")}</div>`:"";
  return '<details class="rule-entry" data-rule-entry="'+esc(record.id)+'" '+(expandedRuleIds.has(record.id)?"open":"")+'><summary><span class="rule-entry-heading"><span class="result-title-row"><strong>'+esc(record.title)+'</strong>'+sourceMarkup(record)+'</span><span class="rule-entry-summary">'+esc(record.summary)+'</span></span><span class="rule-entry-chevron" aria-hidden="true"></span></summary><div class="rule-entry-body">'+(sourceNote(record)?'<p class="rule-source-note">'+esc(sourceNote(record))+'</p>':"")+(record.procedure?.length?'<h3>Procedure</h3><ol class="detail-list">'+record.procedure.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ol>':"")+(record.exceptions?.length?'<h3>Exceptions and clarifications</h3><ul class="detail-list">'+record.exceptions.map(item=>'<li>'+esc(item)+'</li>').join("")+'</ul>':"")+relatedMarkup+((record.procedure?.length||record.exceptions?.length)?"":'<p class="rule-entry-no-detail">No further detail is available in this entry yet.</p>')+'</div></details>';
 }).join("");
 list.querySelectorAll("[data-rule-entry]").forEach(entry=>entry.addEventListener("toggle",()=>{if(entry.open)expandedRuleIds.add(entry.dataset.ruleEntry);else expandedRuleIds.delete(entry.dataset.ruleEntry);}));
 list.querySelectorAll("[data-related-rule]").forEach(button=>button.addEventListener("click",()=>{
  const id=button.dataset.relatedRule,target=lookup.get(id),input=root.querySelector("#rule-search");
  if(!target||!input)return;
  input.value=target.title;
  input.dispatchEvent(new Event("input",{bubbles:true}));
  const entry=root.querySelector('[data-rule-entry="'+esc(id)+'"]');
  if(entry){entry.open=true;expandedRuleIds.add(id);entry.scrollIntoView({block:"nearest"});}
 }));
}
export async function renderRulesReference(root){root.innerHTML=`<section class="panel"><input class="search-field" id="rule-search" type="search" placeholder="Search rules, details and exceptions" autocomplete="off" aria-label="Search rules, details and exceptions"><details class="rule-game-filter" id="rule-game-filter"><summary><span><strong>Show rules for</strong><small id="rule-filter-summary">${filterSummary()}</small></span><span class="rule-filter-chevron" aria-hidden="true"></span></summary><div class="rule-game-options">${gameOptions.map(option=>`<label class="rule-game-option rule-game-${option.tone}"><input type="checkbox" name="rule-game" value="${option.id}" ${activeGameFilters.has(option.id)?"checked":""}><span>${esc(option.label)}</span></label>`).join("")}</div></details><div class="rule-source-legend" aria-label="Source authority legend"><span><i class="rule-authority-dot rule-authority-official"></i>Official rule</span><span><i class="rule-authority-dot rule-authority-publisher"></i>Publisher FAQ</span><span><i class="rule-authority-dot rule-authority-walkthrough"></i>Official walkthrough</span><span><i class="rule-authority-dot rule-authority-variant"></i>Official variant</span><span><i class="rule-authority-dot rule-authority-community"></i>Community Q&A (secondary)</span></div><div class="search-count" id="result-count">Loading…</div><div class="result-list" id="rule-results"></div></section>`;try{const records=await loadIndex();const input=root.querySelector("#rule-search");const search=()=>{const query=input.value.trim().toLowerCase();const available=records.filter(record=>isRuleApplicable(record,activeGameFilters));const results=query?available.filter(record=>ruleSearchText(record).includes(query)).sort((a,b)=>a.title.localeCompare(b.title)):available;renderResults(root,results,records);};input.addEventListener("input",search);root.querySelectorAll('input[name="rule-game"]').forEach(control=>control.addEventListener("change",()=>{activeGameFilters=new Set([...root.querySelectorAll('input[name="rule-game"]:checked')].map(item=>item.value));root.querySelector("#rule-filter-summary").textContent=filterSummary();search();}));search();}catch(error){root.querySelector("#result-count").textContent="";root.querySelector("#rule-results").innerHTML='<div class="empty-state">Rules could not be loaded. Check your connection and try again.</div>';console.error(error);}}
