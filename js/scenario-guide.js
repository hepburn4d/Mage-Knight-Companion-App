const files=["base-game-solo.json","volkare-solo.json","shades-of-tezla-solo.json","apocalypse-dragon-solo.json"];
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function resolveScenarioInheritance(record, records, trail = []) {
  if (!record) return null;
  if (!record.inherits) return { ...record };
  if (trail.includes(record.id)) throw new Error("Circular scenario inheritance: " + [...trail, record.id].join(" → "));
  const parent = records.find(item => item.id === record.inherits);
  if (!parent) throw new Error("Inherited scenario not found: " + record.inherits);
  const inherited = resolveScenarioInheritance(parent, records, [...trail, record.id]);
  function merge(base, override) {
    if (Array.isArray(override) || override === null || typeof override !== "object") return override;
    const result = base && typeof base === "object" && !Array.isArray(base) ? { ...base } : {};
    for (const [key, value] of Object.entries(override)) {
      if (key === "inherits") continue;
      result[key] = value && typeof value === "object" && !Array.isArray(value)
        ? merge(result[key], value)
        : value;
    }
    return result;
  }
  return merge(inherited, record);
}
async function findScenario(id){
  const groups=await Promise.all(files.map(file=>fetch("./data/scenarios/"+file).then(r=>{if(!r.ok)throw Error("Scenario data unavailable");return r.json();})));
  const records=groups.flatMap(group=>group.scenarios||[]);
  const record=records.find(item=>item.id===id);
  if (!record) return null;
  const resolved = resolveScenarioInheritance(record, records);
  const sourceGroup = groups.find(group => (group.scenarios || []).some(item => item.id === id));
  const shared = sourceGroup?.common_solo || sourceGroup?.shared || sourceGroup?.common;\n  if (shared) resolved.shared_rules = shared.shared_solo_setup || shared;
  return resolved;
}
function rows(value){if(!value)return "";if(Array.isArray(value))return value.map(item=>`<li>${esc(typeof item==="string"?item:JSON.stringify(item))}</li>`).join("");if(typeof value==="object")return Object.entries(value).map(([key,val])=>`<li><strong>${esc(key.replaceAll("_"," "))}:</strong> ${esc(typeof val==="string"?val:JSON.stringify(val))}</li>`).join("");return `<li>${esc(value)}</li>`;}
export function scenarioGuideSections(record){
  return [
    ["Scenario length",record.rounds == null ? null : `${record.rounds} Rounds`],\n    ["Setup",record.setup],
    ["Map",record.map],
    ["Difficulty",record.difficulty],
    ["Starting modifiers",record.starting_modifiers],
    ["Blitz rules",record.blitz_rules],
    ["Unit offer",record.unit_offer],
    ["Phases",record.phases],
    ["Turn algorithm",record.turn_algorithm],
    ["Portal",record.portal],
    ["Round end",record.round_end],
    ["When Volkare is attacked",record.attacked_player],
    ["Combat outcomes",record.combat_outcome],
    ["Shared solo rules",record.shared_rules],
    ["Special rules",record.special_rules],
    ["End conditions",record.end_conditions||record.end_condition||record.scenario_end],
    ["Scenario-specific end-condition overrides",record.end_condition_overrides],
    ["Victory condition",record.victory_condition],
    ["Scoring",record.scoring],
    ["Notes",record.notes]
  ].filter(([,value])=>value!==undefined&&value!==null);
}
export async function renderScenarioGuide(root,session,onBack){root.innerHTML=`<button class="detail-back" id="guide-back">← Session</button><section class="page-head"><div class="eyebrow">${esc(session.expansion)}</div><h1 class="page-title">${esc(session.scenarioName)}</h1></section><div class="empty-state">Loading scenario…</div>`;root.querySelector("#guide-back").onclick=onBack;try{const record=await findScenario(session.scenarioId);if(!record){root.querySelector(".empty-state").textContent="Scenario details are not yet available.";return;}const sections=scenarioGuideSections(record);root.innerHTML=`<button class="detail-back" id="guide-back">← Session</button><section class="page-head"><div class="eyebrow">${esc(session.expansion)}</div><h1 class="page-title">${esc(session.scenarioName)}</h1></section><section class="panel">${sections.filter(([,value])=>value!==undefined&&value!==null).map(([title,value])=>`<section class="guide-section"><h2>${esc(title)}</h2><ul class="detail-list">${rows(value)}</ul></section>`).join("")}<div class="source-line">Official scenario data · ${esc(session.expansion)} · p. ${esc((record.source_pages||record.printed_pages||(record.printed_page?[record.printed_page]:[])).join(", ")||"see rulebook")}</div></section>`;root.querySelector("#guide-back").onclick=onBack;}catch(error){root.querySelector(".empty-state").textContent="Scenario details could not be loaded.";console.error(error);}}
