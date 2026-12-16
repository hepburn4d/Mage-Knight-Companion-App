import {renderReference} from "./reference.js";
import {renderPlay} from "./play.js?v=0.5.48";
import {renderCampaigns} from "./campaigns.js";
const root=document.querySelector("#app");
const nav=[...document.querySelectorAll(".bottom-nav [data-view]")];
let view="play";
function setView(next){view=next;nav.forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(view==="play"){renderPlay(root);return;}if(view==="reference"){renderReference(root);return;}if(view==="campaigns"){renderCampaigns();return;}if(view==="guides"){root.innerHTML=`<section class="page-head"><div class="eyebrow">Guides</div><h1 class="page-title">Turn order</h1></section><section class="panel"><div class="result-list"><div class="result"><strong>Start of round</strong><p>Prepare the round and offers.</p></div><div class="result"><strong>Choose a tactic</strong><p>Select a tactic and establish Round Order.</p></div><div class="result"><strong>Player turns</strong><p>Resolve turns in Round Order.</p></div><div class="result"><strong>Dummy Player</strong><p>Resolve the solo opponent procedure.</p></div><div class="result"><strong>End of round</strong><p>Resolve end-of-round effects and advance the round.</p></div></div></section>`;return;}root.innerHTML=`<section class="page-head"><div class="eyebrow">Campaigns</div><h1 class="page-title">Campaigns</h1></section><div class="placeholder">Campaign tracking is the next implementation slice.</div>`;}
nav.forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
root.addEventListener("click",event=>{const target=event.target.closest("[data-view]");if(target)setView(target.dataset.view);});
root.addEventListener("play-home",()=>setView("play"));
root.addEventListener("campaign-launch",event=>{view="play";nav.forEach(b=>b.classList.toggle("active",b.dataset.view===view));renderPlay(root,event.detail);});
root.addEventListener("campaign-result",async event=>{try{const result=await (await import("./campaigns.js")).recordCampaignResult(event.detail);const {clearSession}=await import("./domain/session-store.js");clearSession();alert(`Campaign result recorded: ${result.stars} star${result.stars===1?"":"s"}.`);setView("campaigns");}catch(error){alert(error.message);console.error(error);}});
setView(view);
