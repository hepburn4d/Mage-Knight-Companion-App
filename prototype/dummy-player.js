const app=document.querySelector("#dummy-app");
const COLOURS=["red","green","blue","white"];
const HEROES={
  Norowas:{red:0,green:1,blue:0,white:2},
  Tovak:{red:1,green:0,blue:2,white:0},
  Goldyx:{red:0,green:2,blue:1,white:0},
  Arythea:{red:2,green:0,blue:0,white:1},
  Wolfhawk:{red:0,green:0,blue:1,white:2},
  Braevalar:{red:0,green:1,blue:2,white:0},
  Krang:{red:2,green:1,blue:0,white:0}
};
const STORAGE_KEY="mk-companion-dummy-prototype-v1";
let state=load();
let selectedHero="Norowas";
function fresh(hero){
  return {hero,round:1,drawPile:shuffle(COLOURS.flatMap(c=>Array(4).fill(c))),discardPile:[],crystals:{...HEROES[hero]},history:[],phase:"ready",pending:null,endAnnounced:false};
}
function shuffle(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function load(){try{const s=JSON.parse(localStorage.getItem(STORAGE_KEY));if(s&&s.drawPile&&s.crystals&&s.phase)return s;}catch{}return null;}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function btn(label,action,secondary=false,disabled=false){return `<button class="button ${secondary?"secondary":""}" data-action="${action}" ${disabled?"disabled":""}>${label}</button>`;}
function colourCards(cards,triggerIndex=-1,bonus=false){return cards.map((c,i)=>`<div class="dummy-card ${c} ${i===triggerIndex?"trigger":""} ${bonus?"bonus":""}" title="${c} card">${c}</div>`).join("");}
function heroPicker(){return `<section class="page-head"><div class="eyebrow">Solo opponent</div><h1 class="page-title">Choose your Dummy Hero</h1><p class="lede">Select an unused Hero. The app will simulate the Dummy's coloured deck and track its crystals.</p></section><section class="dummy-panel"><div class="dummy-hero-grid">${Object.entries(HEROES).map(([h,cr])=>`<button class="dummy-hero" data-hero="${h}" aria-pressed="${selectedHero===h}"><strong>${h}</strong><small>${COLOURS.filter(c=>cr[c]).map(c=>`${cr[c]} ${c}`).join(" · ")}</small></button>`).join("")}</div><div class="dummy-warning">Starting crystal inventories are transcribed from the original fan-made Dummy Player implementation. They are provisional pending confirmation against the official Hero cards.</div><div class="dummy-actions">${btn("Start Dummy Player","start")}</div></section>`;}
function crystalView(){return `<div class="dummy-crystals">${COLOURS.map(c=>`<div class="crystal-count"><span><i class="crystal-dot ${c}"></i>${c}</span><strong>${state.crystals[c]}</strong></div>`).join("")}</div>`;}
function cardHistory(){if(!state.history.length)return `<p class="dummy-muted">No Dummy turns played this round.</p>`;return `<div class="dummy-history"><h3>Turn history</h3>${state.history.slice().reverse().map(t=>`<div class="dummy-history-row"><span>Turn ${t.turn} · ${t.initial.length} initial + ${t.bonus.length} bonus</span><strong>${t.initial.join(", ")}${t.bonus.length?" · "+t.bonus.join(", "):""}</strong></div>`).join("")}</div>`;}
function dashboard(){
 const p=state.pending;
 let turn="";
 if(state.phase==="ready")turn=state.drawPile.length===0?`<div class="dummy-result"><strong>End of Round</strong><br>The deck is empty at the start of the Dummy's turn. Announce End of Round. Each other player gets one final turn.</div>${btn("Prepare next round","prepare")}`:`<p class="dummy-muted">Draw three cards. The colour of the third card determines any bonus draws.</p>${btn("Play Dummy turn","play")}`;
 if(state.phase==="result")turn=`<h3>Cards drawn this turn</h3><p class="dummy-muted">Initial draw · ${p.initial.length} card(s)</p><div class="dummy-cards">${colourCards(p.initial,p.initial.length===3?2:-1)}</div>${p.initial.length===3?`<p class="dummy-muted">Trigger colour: <strong>${p.trigger}</strong>. Bonus draw · ${p.bonus.length} card(s)</p><div class="dummy-cards">${colourCards(p.bonus,-1,true)}</div>`: `<div class="dummy-result">Fewer than three cards remained, so there is no colour check. End of Round will be announced on the next Dummy turn.</div>`}${btn("Continue","continue")}`;
 if(state.phase==="prepare")turn=`<h3>Prepare the next round</h3><p class="dummy-muted">Choose the colour of the lowest Advanced Action added to the Dummy deck and the colour of the lowest Spell, which adds a crystal.</p><label class="dummy-field"><span>NEW ADVANCED ACTION CARD COLOUR</span><div class="dummy-colour-grid">${COLOURS.map(c=>`<button class="dummy-colour" data-card-colour="${c}" aria-pressed="${p?.card===c}"><i class="card-swatch ${c}"></i>${c}</button>`).join("")}</div></label><label class="dummy-field"><span>NEW SPELL / CRYSTAL COLOUR</span><div class="dummy-colour-grid">${COLOURS.map(c=>`<button class="dummy-colour" data-crystal-colour="${c}" aria-pressed="${p?.crystal===c}"><i class="crystal-dot ${c}"></i>${c}</button>`).join("")}</div></label>${btn("Add both and shuffle","confirm-round",false,!p?.card||!p?.crystal)}`;
 return `<section class="page-head"><div class="eyebrow">Opponent · Round ${state.round}</div><div class="dummy-title-row"><h1 class="page-title">Standard Dummy Player</h1><span class="pill">${esc(state.hero)}</span></div><p class="lede">The app simulates the coloured deck. Mirror the revealed colours with the physical Dummy cards at the table.</p></section><div class="dummy-layout"><section class="dummy-panel"><div class="dummy-stats"><div class="dummy-stat"><small>Cards remaining</small><strong>${state.drawPile.length}</strong></div><div class="dummy-stat"><small>Discard pile</small><strong>${state.discardPile.length}</strong></div><div class="dummy-stat"><small>Cards owned</small><strong>${state.drawPile.length+state.discardPile.length}</strong></div></div><h2>Crystal inventory</h2>${crystalView()}<button class="dummy-edit" data-action="edit-crystals">Adjust crystal inventory</button><div id="turn-area">${turn}</div>${cardHistory()}</section><aside class="dummy-panel"><h2>How the turn works</h2><ol class="dummy-muted"><li>Draw three cards.</li><li>Check the third card's colour.</li><li>Draw one additional card per matching crystal.</li><li>Bonus cards do not trigger further draws.</li><li>Announce End of Round only when the deck is empty at the start of a Dummy turn.</li></ol><div class="dummy-warning">This prototype simulates card colours only. It does not model Advanced Action identities, the Spell deck, tactics or other physical game components.</div><div class="dummy-actions">${btn("Choose another Hero","change-hero",true)}${btn("Reset this demo","reset",true)}</div></aside></div>`;
}
function render(){app.innerHTML=state?dashboard():heroPicker();wire();}
function wire(){
 app.querySelectorAll("[data-hero]").forEach(b=>b.onclick=()=>{selectedHero=b.dataset.hero;render();});
 app.querySelectorAll("[data-action]").forEach(b=>b.onclick=()=>act(b.dataset.action));
 app.querySelectorAll("[data-card-colour]").forEach(b=>b.onclick=()=>{state.pending.card=b.dataset.cardColour;save();render();});
 app.querySelectorAll("[data-crystal-colour]").forEach(b=>b.onclick=()=>{state.pending.crystal=b.dataset.crystalColour;save();render();});
}
function act(a){
 if(a==="start"){state=fresh(selectedHero);save();}
 if(a==="play"){
   const initial=state.drawPile.splice(-Math.min(3,state.drawPile.length));
   state.discardPile.push(...initial);
   let trigger=null,bonus=[];
   if(initial.length===3){trigger=initial[2];const count=Math.min(state.crystals[trigger],state.drawPile.length);bonus=count?state.drawPile.splice(-count):[];state.discardPile.push(...bonus);}
   state.pending={initial,trigger,bonus};state.phase="result";
   state.history.push({turn:state.history.length+1,initial:[...initial],trigger,bonus:[...bonus]});
   save();
 }
 if(a==="continue"){state.pending=null;state.phase="ready";save();}
 if(a==="prepare"){state.phase="prepare";state.pending={card:null,crystal:null};save();}
 if(a==="confirm-round"){
   if(!state.pending?.card||!state.pending?.crystal)return;
   state.discardPile.push(state.pending.card);
   state.crystals[state.pending.crystal]++;
   state.drawPile=shuffle([...state.drawPile,...state.discardPile]);
   state.discardPile=[];state.history=[];state.round++;state.pending=null;state.phase="ready";save();
 }
 if(a==="edit-crystals"){
   const vals=COLOURS.map(c=>`${c}: ${state.crystals[c]}`).join("\n");
   const answer=prompt("Adjust crystal inventory. Enter four non-negative counts in order: red, green, blue, white.\nCurrent: "+vals,COLOURS.map(c=>state.crystals[c]).join(","));
   if(answer!==null){const ns=answer.split(/[,\s]+/).map(Number);if(ns.length===4&&ns.every(n=>Number.isInteger(n)&&n>=0)){COLOURS.forEach((c,i)=>state.crystals[c]=ns[i]);save();}else alert("Enter four whole numbers of zero or more.");}
 }
 if(a==="change-hero"){state=null;selectedHero="Norowas";localStorage.removeItem(STORAGE_KEY);}
 if(a==="reset"){if(confirm("Reset this Dummy Player demo?")){state=null;selectedHero="Norowas";localStorage.removeItem(STORAGE_KEY);}}
 render();
}
render();
