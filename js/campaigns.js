const KEY="mage-knight-companion.campaign.v1";
const reputation=["X","-5","-3","-2","-1L","-1H","0L","0H","+1L","+1H","+2","+3","+5"];
let definitions=null;let state=read();
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function read(){try{return JSON.parse(localStorage.getItem(KEY)||"null");}catch{return null;}}
function persist(){localStorage.setItem(KEY,JSON.stringify(state));}
async function load(){if(!definitions)definitions=await fetch("./data/campaigns/apocalypse-dragon-campaigns-solo.json").then(r=>{if(!r.ok)throw Error("Campaign data unavailable");return r.json();});}
function campaign(){return definitions.campaigns.find(c=>c.id===state.campaignId);}
function section(){return campaign().sections.find(s=>s.id===state.sectionId);}
export function calculateStars(score,bands,victory){if(!victory)return 1;const band=(bands||[]).find(([min,max])=>(min===null||score>=min)&&(max===null||score<=max));return band?.[2]??1;}
function start(id){const def=definitions.campaigns.find(c=>c.id===id);state={campaignId:id,sectionId:def.start,history:[],selectedChoice:null,selectedOption:null,completed:false};persist();renderCampaign();}
function choiceOptions(section){return section.choices||[];}
function selectChoice(choiceId){state.selectedChoice=choiceId;state.selectedOption=null;persist();renderCampaign();}
function selectOption(scenarioId){state.selectedOption=scenarioId;persist();renderCampaign();}
function selectedScenario(){const sec=section();if(!sec.choices)return sec;const choice=sec.choices.find(c=>c.id===state.selectedChoice);if(!choice)return null;if(choice.scenario_options)return choice.scenario_options.find(o=>o.scenario_id===state.selectedOption)||null;return choice;}
function renderCampaign(){const root=document.querySelector("#app");if(!state){root.innerHTML=`<section class="page-head"><div class="eyebrow">Campaigns</div><h1 class="page-title">Campaigns</h1></section><section class="panel"><h2>Start a campaign</h2><div class="campaign-actions"><button class="primary" data-start="short_apocalypse">Short Campaign: Apocalypse</button><button class="secondary" data-start="long_council_of_the_void">Long Campaign: The Council of the Void</button></div></section>`;root.querySelectorAll("[data-start]").forEach(b=>b.onclick=()=>start(b.dataset.start));return;}
const def=campaign();const sec=section();const total=state.history.reduce((sum,h)=>sum+h.stars,0);const history=state.history.map(h=>`<div class="result"><strong>${esc(h.scenarioName)} · ${h.stars} ★</strong><p>Score ${h.score} · ${h.victory?"Victory":"Not victorious"} · Reputation ${esc(h.reputation)}</p></div>`).join("");
if(sec.terminal){state.completed=true;persist();root.innerHTML=`<section class="page-head"><div class="eyebrow">${esc(def.name)}</div><h1 class="page-title">${esc(sec.title)}</h1></section><section class="panel"><h2>${total} campaign stars</h2><p>${state.history.length} scenarios recorded</p><div class="result-list">${history}</div><button class="primary" id="new-campaign">Start new campaign</button></section>`;root.querySelector("#new-campaign").onclick=()=>{state=null;localStorage.removeItem(KEY);renderCampaign();};return;}
const choices=choiceOptions(sec);const selected=selectedScenario();const selectedChoice=choices.find(c=>c.id===state.selectedChoice);const options=selectedChoice?.scenario_options||[];const directScenario=sec.scenario||sec.scenario_id;const carryover=state.history.length?definitions.rules.higher_level_procedure.map(item=>`<li>${esc(item)}</li>`).join(""):"";
root.innerHTML=`<section class="page-head"><div class="eyebrow">${esc(def.name)} · ${state.history.length} recorded</div><h1 class="page-title">${esc(sec.title)}</h1></section><section class="panel"><div class="campaign-total"><strong>${total}</strong><small>Campaign stars</small></div>${carryover?`<details class="carryover"><summary>Between-scenario carry-over</summary><ul class="detail-list">${carryover}</ul></details>`:""}${choices.length?`<h2>Choose scenario</h2><div class="campaign-actions">${choices.map(c=>`<button class="choice-card ${state.selectedChoice===c.id?"selected":""}" data-choice="${esc(c.id)}">${esc(c.label||c.scenario||c.id)}</button>`).join("")}</div>`:""}${options.length?`<h2>Scenario</h2><div class="campaign-actions">${options.map(o=>`<button class="choice-card ${state.selectedOption===o.scenario_id?"selected":""}" data-option="${esc(o.scenario_id)}">${esc(o.scenario||o.scenario_id)}</button>`).join("")}</div>`:""}${selected||directScenario?`<div class="campaign-selected"><h2>${esc(selected?.scenario||sec.scenario||selected?.scenario_id||sec.scenario_id)}</h2><p>${esc(selected?.expansion||sec.expansion||"")}${(selected?.starting_level||sec.starting_level||sec.level)?` · Starting level ${selected?.starting_level||sec.starting_level||sec.level}`:""}</p><button class="primary" id="launch-campaign-scenario">Launch in Play</button></div>`:""}${!selected&&!directScenario&&sec.next?`<button class="primary" id="continue-campaign">Continue</button>`:""}<div class="source-line">After each scenario, record the exact Reputation space. Non-victory awards one star.</div></section><section class="panel campaign-history"><h2>History</h2>${history||'<p class="muted">No results recorded.</p>'}<button class="text-action" id="reset-campaign">Reset campaign</button></section>`;
root.querySelectorAll("[data-choice]").forEach(b=>b.onclick=()=>selectChoice(b.dataset.choice));root.querySelectorAll("[data-option]").forEach(b=>b.onclick=()=>selectOption(b.dataset.option));
root.querySelector("#launch-campaign-scenario")?.addEventListener("click", () => {
  const scenario = selected || sec;
  const detail = {
    campaignId: state.campaignId,
    sectionId: sec.id,
    choiceId: state.selectedChoice || null,
    scenarioId: scenario.scenario_id || sec.scenario_id,
    scenarioName: scenario.scenario || sec.scenario || scenario.scenario_id || sec.scenario_id,
    expansion: scenario.expansion || sec.expansion || "",
    startingLevel: scenario.starting_level || sec.starting_level || sec.level || 1,
    scoreBands: scenario.score_bands || sec.score_bands || [],
    variants: scenario.variants || sec.variants || [],
    factionTokens: scenario.faction_tokens || sec.faction_tokens || null,
    rounds: scenario.rounds || sec.rounds || null,
    requiresDragonResult: !!sec.next_if
  };
  root.dispatchEvent(new CustomEvent("campaign-launch", { bubbles: true, detail }));
});
root.querySelector("#continue-campaign")?.addEventListener("click", () => {
  state.sectionId = sec.next;
  state.selectedChoice = null;
  state.selectedOption = null;
  persist();
  renderCampaign();
});
root.querySelector("#reset-campaign").onclick=()=>{if(confirm("Reset this campaign and clear its history?")){state=null;localStorage.removeItem(KEY);renderCampaign();}};
}
export async function recordCampaignResult(result){await load();if(!state||state.campaignId!==result.campaignId||state.sectionId!==result.sectionId)throw Error("This result no longer matches the active campaign step.");const def=campaign();const sec=section();const scenario=selectedScenario()||sec;if(scenario.scenario_id!==result.scenarioId)throw Error("The completed scenario does not match the selected campaign path.");if(!reputation.includes(result.reputation))throw Error("Choose a valid ending Reputation position.");if(sec.next_if&&typeof result.dragonDefeated!=="boolean")throw Error("Confirm whether the Apocalypse Dragon was defeated.");const stars=calculateStars(result.score,scenario.score_bands||sec.score_bands,result.victory);const entry={sectionId:sec.id,scenarioId:result.scenarioId,scenarioName:result.scenarioName,hero:result.hero,startingLevel:result.startingLevel,score:result.score,victory:result.victory,reputation:result.reputation,stars,choiceId:result.choiceId,dragonDefeated:result.dragonDefeated,recordedAt:new Date().toISOString()};state.history.push(entry);if(sec.next_if){state.sectionId=sec.next_if[entry.dragonDefeated?"dragon_defeated":"dragon_not_defeated"];}else state.sectionId=sec.next||sec.id;state.selectedChoice=null;state.selectedOption=null;state.completed=false;persist();return {stars,nextSectionId:state.sectionId,campaignName:def.name};}
export async function renderCampaigns(){const root=document.querySelector("#app");try{await load();renderCampaign();}catch(error){root.innerHTML='<div class="empty-state">Campaign data could not be loaded.</div>';console.error(error);}}
