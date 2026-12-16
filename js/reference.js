import {referenceCardGroups} from "./reference-cards.js?v=0.5.99";
import {renderTurnSequences} from "./turn-sequences.js?v=0.5.99";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderDescription(value){const text=String(value??"");const label=/\b([A-Z][A-Za-z0-9’'&()/\-]*(?:\s+(?:[A-Z][A-Za-z0-9’'&()/\-]*|a|and|of|the|to|vs\.)){0,4}):(?=\s|$)/g;let html="",cursor=0,match;while((match=label.exec(text))){if(match[1].length>42)continue;const prefix=text.slice(cursor,match.index);html+=esc(prefix);if(text.slice(0,match.index).trim())html+="<br>";html+="<strong>"+esc(match[1])+":</strong>";cursor=match.index+match[0].length;}return html+esc(text.slice(cursor));}
const cityTokenAssets={Grey:"assets/icons/reference/castle-token.png",White:"assets/icons/reference/city-token.png",Purple:"assets/icons/reference/mage-tower-token.png",Tan:"assets/icons/reference/dungeon-token.png"};
function renderCityLevels(description){
 const levels=[...String(description??"").matchAll(/Level\s+(\d+):\s*(.*?)(?=\s*Level\s+\d+:|$)/g)];
 const rows=levels.map(([,level,contents])=>{
  const tokens=[...contents.matchAll(/(Grey|Purple|White|Tan)\s*×\s*(\d+)/g)];
  const tokenMarkup=tokens.map(([,colour,count])=>Array.from({length:Number(count)},()=>`<span class="city-token" role="img" aria-label="${colour} token"><img src="${cityTokenAssets[colour]}" alt="" loading="lazy" decoding="async"></span>`).join("")).join("");
  return `<div class="city-level-row"><span class="city-level-number">Lv ${level}</span><div class="city-level-tokens">${tokenMarkup||'<span class="city-level-empty">No tokens</span>'}</div></div>`;
 }).join("");
 return `<div class="city-levels">${rows}</div>`;
}
let active="cards",searchTerm="",scrollHandler=null;
function cardsView(root){
 root.innerHTML=`<section class="panel reference-panel"><div class="search-count" id="card-count" aria-live="polite"></div><div id="card-groups"></div></section>`;
 const draw=()=>{let n=0;const q=searchTerm.trim().toLowerCase();root.querySelector("#card-groups").innerHTML=referenceCardGroups.map(g=>{const items=g.items.filter(([t,b,iconPath,children])=>!q||t.toLowerCase().includes(q)||(b||"").toLowerCase().includes(q)||(children||[]).some(([name,description])=>name.toLowerCase().includes(q)||description.toLowerCase().includes(q)));n+=items.reduce((total,item)=>total+1+(item[3]?.length||0),0);return items.length?`<section class="reference-group${g.title?"":" reference-group-contiguous"}">${g.title?`<h2>${esc(g.title)}</h2>`:""}${items.map(([t,b,iconPath,children])=>`<details class="reference-card"><summary>${g.title==="Cities"&&iconPath?`<img class="reference-card-icon" src="${esc(iconPath)}" alt="${esc(t)} icon" loading="lazy" decoding="async" width="96" height="96">`:children?"":t==="Combat with enemies"?"":iconPath?`<img class="reference-card-icon" src="${esc(iconPath)}" alt="${esc(t)} icon" loading="lazy" decoding="async" width="96" height="96">`:`<span class="reference-icon-placeholder" aria-label="Icon artwork placeholder">ICON</span>`}<span>${esc(t)}</span></summary><div class="reference-card-body">${g.title==="Cities"?renderCityLevels(b):children?children.filter(([name,description])=>!q||t.toLowerCase().includes(q)||name.toLowerCase().includes(q)||description.toLowerCase().includes(q)).map(([name,description,childIconPath])=>`<details class="reference-card ability-card"><summary>${childIconPath?`<img class="reference-card-icon" src="${esc(childIconPath)}" alt="${esc(name)} icon" loading="lazy" decoding="async" width="96" height="96">`:`<span class="reference-icon-placeholder" aria-label="Icon artwork placeholder">ICON</span>`}<span>${esc(name)}</span></summary><div class="reference-card-body"><p>${renderDescription(description)}</p></div></details>`).join(""):`<p>${renderDescription(b)}</p>`}</div></details>`).join("")}</section>`:""}).join("")||'<div class="empty-state">No matching entries.</div>';root.querySelector("#card-count").textContent=`${n} entries`;};
 draw();
 return draw;
}
function turnsView(root){renderTurnSequences(root);}
export async function renderReference(root){
 if(scrollHandler)window.removeEventListener("scroll",scrollHandler);
 searchTerm="";
 root.innerHTML=`<div class="reference-dock" id="reference-dock">
  <div class="reference-search-panel" id="reference-search-panel" hidden>
   <input class="search-field" id="card-search" type="search" placeholder="Search reference cards" autocomplete="off" aria-label="Search reference cards">
   <button type="button" class="reference-search-close" id="reference-search-close" aria-label="Close search">×</button>
  </div>
  <div class="reference-tabs" role="group" aria-label="Reference section">
   <button type="button" data-ref-section="cards" class="active">Reference Cards</button>
   <button type="button" data-ref-section="turns">Turn Sequences</button>
   <button type="button" class="reference-search-toggle" id="reference-search-toggle" aria-label="Search reference cards" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.6"></circle><path d="m16 16 5 5"></path></svg></button>
  </div>
 </div><div id="reference-content" class="reference-content"></div>`;
 const dock=root.querySelector("#reference-dock"),searchPanel=root.querySelector("#reference-search-panel"),searchInput=root.querySelector("#card-search"),searchToggle=root.querySelector("#reference-search-toggle");
 let drawCards=()=>{},searchOpen=false,lastY=window.scrollY;
 const showSearch=open=>{searchOpen=open;searchPanel.hidden=!open;searchToggle.setAttribute("aria-expanded",String(open));dock.classList.remove("is-hidden");if(open)searchInput.focus();};
 const show=s=>{active=s;root.querySelectorAll("[data-ref-section]").forEach(b=>b.classList.toggle("active",b.dataset.refSection===s));searchToggle.hidden=s!=="cards";if(s==="cards"){drawCards=cardsView(root.querySelector("#reference-content"));if(searchTerm){searchInput.value=searchTerm;drawCards();}}else{showSearch(false);turnsView(root.querySelector("#reference-content"));}dock.classList.remove("is-hidden");};
 root.querySelectorAll("[data-ref-section]").forEach(b=>b.addEventListener("click",()=>show(b.dataset.refSection)));
 searchToggle.addEventListener("click",()=>showSearch(!searchOpen));
 root.querySelector("#reference-search-close").addEventListener("click",()=>showSearch(false));
 searchInput.addEventListener("input",()=>{searchTerm=searchInput.value;drawCards();});
 show(active);
 scrollHandler=()=>{const y=window.scrollY,delta=y-lastY;if(searchOpen){dock.classList.remove("is-hidden");}else if(y<24||delta< -7){dock.classList.remove("is-hidden");}else if(delta>7&&y>80){dock.classList.add("is-hidden");}lastY=y;};
 window.addEventListener("scroll",scrollHandler,{passive:true});
}
