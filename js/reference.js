import {referenceCardGroups} from "./reference-cards.js?v=0.5.102";
import {renderTurnSequences} from "./turn-sequences.js?v=0.5.102";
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
let searchTerm="";
let removeReferenceScroll=null;
function cardsView(root){
 if(removeReferenceScroll){removeReferenceScroll();removeReferenceScroll=null;}
 root.innerHTML=`<div class="reference-floating-bar" id="reference-floating-bar" aria-label="Reference navigation" aria-hidden="true">
  <input class="reference-floating-search" id="card-search-floating" type="search" placeholder="Search references…" autocomplete="off" aria-label="Search reference cards">
  <button type="button" class="reference-floating-jump" id="reference-floating-jump">Cards</button>
 </div>
 <section class="panel reference-panel">
  <input class="search-field" id="card-search" type="search" placeholder="Search reference cards" autocomplete="off" aria-label="Search reference cards">
  
  <div id="card-groups"></div>
 </section>`;
 const input=root.querySelector("#card-search"),floatingInput=root.querySelector("#card-search-floating"),bar=root.querySelector("#reference-floating-bar");
 const draw=()=>{const q=searchTerm.trim().toLowerCase();root.querySelector("#card-groups").innerHTML=referenceCardGroups.map(g=>{const items=g.items.filter(([t,b,iconPath,children])=>!q||t.toLowerCase().includes(q)||(b||"").toLowerCase().includes(q)||(children||[]).some(([name,description])=>name.toLowerCase().includes(q)||description.toLowerCase().includes(q)));return items.length?`<section class="reference-group${g.title?"":" reference-group-contiguous"}">${g.title?`<h2>${esc(g.title)}</h2>`:""}${items.map(([t,b,iconPath,children])=>`<details class="reference-card"><summary>${g.title==="Cities"&&iconPath?`<img class="reference-card-icon" src="${esc(iconPath)}" alt="${esc(t)} icon" loading="lazy" decoding="async" width="96" height="96">`:children?"":t==="Combat with enemies"?"":iconPath?`<img class="reference-card-icon" src="${esc(iconPath)}" alt="${esc(t)} icon" loading="lazy" decoding="async" width="96" height="96">`:`<span class="reference-icon-placeholder" aria-label="Icon artwork placeholder">ICON</span>`}<span>${esc(t)}</span></summary><div class="reference-card-body">${g.title==="Cities"?renderCityLevels(b):children?children.filter(([name,description])=>!q||t.toLowerCase().includes(q)||name.toLowerCase().includes(q)||description.toLowerCase().includes(q)).map(([name,description,childIconPath])=>`<details class="reference-card ability-card"><summary>${childIconPath?`<img class="reference-card-icon" src="${esc(childIconPath)}" alt="${esc(name)} icon" loading="lazy" decoding="async" width="96" height="96">`:`<span class="reference-icon-placeholder" aria-label="Icon artwork placeholder">ICON</span>`}<span>${esc(name)}</span></summary><div class="reference-card-body"><p>${renderDescription(description)}</p></div></details>`).join(""):`<p>${renderDescription(b)}</p>`}</div></details>`).join("")}</section>`:""}).join("")||'<div class="empty-state">No matching entries.</div>';};
 input.addEventListener("input",()=>{searchTerm=input.value;floatingInput.value=input.value;draw();});
 floatingInput.addEventListener("input",()=>{searchTerm=floatingInput.value;input.value=floatingInput.value;draw();});
 root.querySelector("#reference-floating-jump").addEventListener("click",()=>root.querySelector("#card-groups").scrollIntoView({behavior:"smooth",block:"start"}));
 let lastY=window.scrollY;
 const setVisible=visible=>{bar.classList.toggle("is-visible",visible);bar.setAttribute("aria-hidden",String(!visible));};
 const onScroll=()=>{const y=window.scrollY,delta=y-lastY;if(y<140)setVisible(false);else if(delta>4)setVisible(false);else if(delta< -4)setVisible(true);lastY=y;};
 window.addEventListener("scroll",onScroll,{passive:true});
 removeReferenceScroll=()=>window.removeEventListener("scroll",onScroll);
 draw();
}
export async function renderReference(root){
 searchTerm="";
 cardsView(root);
}
