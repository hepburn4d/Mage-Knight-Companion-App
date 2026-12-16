import {renderReference} from "./reference.js?v=0.5.49";
import {renderPlay} from "./play.js?v=0.5.49";
import {renderCampaigns} from "./campaigns.js";
const root=document.querySelector("#app"),nav=[...document.querySelectorAll(".bottom-nav [data-view]")];let view="play";
function setView(next){view=next;nav.forEach(b=>b.classList.toggle("active",b.dataset.view===view));if(view==="play"){renderPlay(root);return;}if(view==="reference"){renderReference(root);return;}if(view==="rules"){renderRules(root);return;}renderCampaigns();}
async function renderRules(root){const {renderReference:render}=await import("./reference.js?v=0.5.49");const old=nav.find(b=>b.dataset.view==="reference");if(old)old.classList.remove("active");const {renderRulesReference}=await import("./rules.js?v=0.5.49");renderRulesReference(root);}
nav.forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
root.addEventListener("click",e=>{const t=e.target.closest("[data-view]");if(t)setView(t.dataset.view);});root.addEventListener("play-home",()=>setView("play"));
root.addEventListener("campaign-launch",e=>{view="play";nav.forEach(b=>b.classList.toggle("active",b.dataset.view===view));renderPlay(root,e.detail);});
root.addEventListener("campaign-result",async e=>{try{const result=await(await import("./campaigns.js")).recordCampaignResult(e.detail);const {clearSession}=await import("./domain/session-store.js");clearSession();alert(`Campaign result recorded: ${result.stars} star${result.stars===1?"":"s"}.`);setView("campaign");}catch(error){alert(error.message);console.error(error);}});setView(view);