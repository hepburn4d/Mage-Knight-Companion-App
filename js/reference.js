import {referenceCardGroups} from "./reference-cards.js?v=0.5.266";
import {renderTurnSequences} from "./turn-sequences.js?v=0.5.266";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderDescription(value){const text=String(value??"");const label=/\b([A-Z][A-Za-z0-9’'&()/\-]*(?:\s+(?:[A-Z][A-Za-z0-9’'&()/\-]*|a|and|of|the|to|vs\.)){0,4}):(?=\s|$)/g;let html="",cursor=0,match;while((match=label.exec(text))){if(match[1].length>42)continue;const prefix=text.slice(cursor,match.index);html+=esc(prefix);if(text.slice(0,match.index).trim())html+="<br>";html+="<strong>"+esc(match[1])+":</strong>";cursor=match.index+match[0].length;}return html+esc(text.slice(cursor));}
const cityTokenAssets={Grey:"assets/icons/reference/castle-token.png",White:"assets/icons/reference/city-token.png",Purple:"assets/icons/reference/mage-tower-token.png",Tan:"assets/icons/reference/dungeon-token.png"};
function renderCityLevels(description){
 const levels=[...String(description??"").matchAll(/Level\s+(\d+):\s*(.*?)(?=\s*Level\s+\d+:|$)/g)];
 const rows=levels.map(([,level,contents])=>{
  const tokens=[...contents.matchAll(/(Grey|Purple|White|Tan)\s*×\s*(\d+)/g)];
  const tokenMarkup=tokens.map(([,colour,count])=>Array.from({length:Number(count)},()=>`<span class="city-token" role="img" aria-label="${colour} enemy token"><img src="${cityTokenAssets[colour]}" alt="" loading="lazy" decoding="async"></span>`).join("")).join("");
  return `<div class="city-level-row"><span class="city-level-number">Lv ${level}</span><div class="city-level-tokens">${tokenMarkup||'<span class="city-level-empty">No tokens</span>'}</div></div>`;
 }).join("");
 return `<div class="city-levels">${rows}</div>`;
}
function renderCityReference(cityData,description){
 return `<div class="city-reference">
  <section class="city-reference-section city-defender-effect"><h3>Defender effect</h3><p>${esc(cityData.defender)}</p></section>
  <section class="city-reference-section city-interaction"><h3>After conquest · Interacting with locals</h3><p>${esc(cityData.interaction)}</p><small>Choose Interacting with Locals as your Action. The city’s options are available on later turns, not on the turn you conquer it.</small></section>
  <section class="city-reference-section"><h3>Garrison by city level</h3>${renderCityLevels(description)}</section>
 </div>`;
}
let searchTerm="";
const categorySlug=title=>String(title||"").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const previewText=(value,limit=112)=>{const text=String(value||"").replace(/\s+/g," ").trim();return text.length>limit?text.slice(0,limit-1).trimEnd()+"…":text;};
function cardsView(root){
 const categories=referenceCardGroups.filter(g=>g.title);
 root.innerHTML=`<section class="panel reference-panel">
  <header class="page-head reference-page-head">
   <span class="eyebrow">FIELD GUIDE</span>
   <h1 class="page-title">Reference</h1>
   <p>Quick access to locations, abilities, enemies and expansion details.</p>
  </header>
  <label class="reference-search-wrap">
   <span class="reference-search-icon" aria-hidden="true">⌕</span>
   <input class="search-field" id="card-search" type="search" placeholder="Search reference cards…" autocomplete="off" aria-label="Search reference cards">
  </label>
  <nav class="reference-category-nav" aria-label="Reference categories">
   ${categories.map(g=>`<button type="button" data-category-target="${categorySlug(g.title)}">${esc(g.title)}</button>`).join("")}
  </nav>
  <div id="card-groups"></div>
 </section>`;

 const draw=()=>{
  const q=searchTerm.trim().toLowerCase();
  root.querySelector("#card-groups").innerHTML=referenceCardGroups.map(g=>{
   const groupMatches=!!q&&String(g.title||"").toLowerCase().includes(q);
   const items=g.items.map(([t,b,iconPath,children,extra])=>{
    const titleMatches=t.toLowerCase().includes(q);
    const bodyMatches=(b||"").toLowerCase().includes(q);
    const childMatches=(children||[]).some(([name,description])=>name.toLowerCase().includes(q)||description.toLowerCase().includes(q));
    const extraMatches=!!(extra&&Object.values(extra).some(value=>String(value).toLowerCase().includes(q)));
    if(q&&!groupMatches&&!titleMatches&&!bodyMatches&&!childMatches&&!extraMatches)return "";
    const visibleChildren=(children||[]).filter(([name,description])=>!q||groupMatches||titleMatches||name.toLowerCase().includes(q)||description.toLowerCase().includes(q));
    const itemOpen=!!q&&!groupMatches&&(titleMatches||bodyMatches||childMatches||extraMatches);
    const icon=g.title==="Enemy movement"?"":g.title==="Cities"&&iconPath?'<img class="reference-card-icon" src="'+esc(iconPath)+'" alt="'+esc(t)+' icon" loading="lazy" decoding="async" width="96" height="96">':children?"":t==="Combat with enemies"?"":iconPath?'<img class="reference-card-icon" src="'+esc(iconPath)+'" alt="'+esc(t)+' icon" loading="lazy" decoding="async" width="96" height="96">':'<span class="reference-icon-placeholder" aria-label="Icon artwork placeholder">ICON</span>';
    let body="";
    if(g.title==="Cities"&&extra)body=renderCityReference(extra,b);
    else if(g.title==="Cities")body=renderCityLevels(b);
    else if(children)body=visibleChildren.map(([name,description,childIconPath])=>{
     const childOpen=!!q&&(titleMatches||groupMatches||name.toLowerCase().includes(q)||description.toLowerCase().includes(q));
     const childIcon=childIconPath?'<img class="reference-card-icon" src="'+esc(childIconPath)+'" alt="'+esc(name)+' icon" loading="lazy" decoding="async" width="96" height="96">':'<span class="reference-icon-placeholder" aria-label="Icon artwork placeholder">ICON</span>';
     return '<details class="reference-card ability-card" '+(childOpen?'open':'')+'><summary>'+childIcon+'<span class="reference-card-copy"><span class="reference-card-title">'+esc(name)+'</span><span class="reference-card-preview">'+esc(previewText(description))+'</span></span><span class="reference-expand-icon" aria-hidden="true"></span></summary><div class="reference-card-body"><p>'+renderDescription(description)+'</p></div></details>';
    }).join("");
    else body='<p>'+renderDescription(b)+'</p>';
    return '<details class="reference-card" '+(itemOpen?'open':'')+'><summary>'+icon+'<span class="reference-card-copy"><span class="reference-card-title">'+esc(t)+'</span>'+(b?'<span class="reference-card-preview">'+esc(previewText(b))+'</span>':'')+'</span><span class="reference-expand-icon" aria-hidden="true"></span></summary><div class="reference-card-body">'+body+'</div></details>';
   }).filter(Boolean).join("");
   if(!items)return "";
   const expansionClass=/apocalypse dragon/i.test(g.title)?" reference-category-apocalypse":/quest reference/i.test(g.title)?" reference-category-quest":"";return g.title?'<details class="reference-category'+expansionClass+'" id="reference-'+categorySlug(g.title)+'" '+(q?'open':'')+'><summary class="reference-category-heading"><span class="reference-category-title">'+esc(g.title)+'</span><span class="reference-category-count">'+g.items.length+' entries</span><span class="reference-category-icon" aria-hidden="true"></span></summary><div class="reference-category-content">'+items+'</div></details>':'<section class="reference-group reference-group-contiguous">'+items+'</section>';
  }).join("")||'<div class="empty-state">No matching entries.</div>';
 };
 root.querySelector("#card-search").addEventListener("input",event=>{searchTerm=event.target.value;draw();root.querySelector(".reference-category-nav").hidden=!!searchTerm.trim();const input=root.querySelector("#card-search");input.focus();input.setSelectionRange(searchTerm.length,searchTerm.length);});
 root.querySelector(".reference-category-nav").addEventListener("click",event=>{
  const button=event.target.closest("[data-category-target]");
  if(!button)return;
  const category=root.querySelector("#reference-"+button.dataset.categoryTarget);
  if(!category)return;
  category.open=true;
  const top=category.getBoundingClientRect().top+window.scrollY-8;
  window.scrollTo({top:Math.max(0,top),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  root.querySelectorAll(".reference-category-nav button").forEach(item=>item.classList.toggle("active",item===button));
 });
 draw();
 // When a category opens, bring its heading to the top of the viewport.
 root.addEventListener("toggle",event=>{
  const category=event.target;
  if(!(category instanceof HTMLDetailsElement)||!category.matches(".reference-category")||!category.open)return;
  requestAnimationFrame(()=>{
   root.querySelectorAll(".reference-category-nav button").forEach(item=>item.classList.toggle("active",item.dataset.categoryTarget===category.id.replace("reference-","")));
   const top=category.getBoundingClientRect().top+window.scrollY-8;
   window.scrollTo({top:Math.max(0,top),behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  });
 },true);
}
export async function renderReference(root){
 searchTerm="";
 cardsView(root);
}
