// Build v0.5.351
import {createAppRouter} from "./router.js?v=0.5.350";
import {renderReference} from "./reference.js?v=0.5.350";
import {renderPlay} from "./play.js?v=0.5.350";
import {renderTurnSequences} from "./turn-sequences.js?v=0.5.350";
import {renderCampaigns} from "./campaigns.js?v=0.5.351";

const root=document.querySelector("#app");
const nav=[...document.querySelectorAll(".bottom-nav [data-view]")];

async function renderRules(){
  const {renderRulesReference}=await import("./rules.js?v=0.5.350");
  renderRulesReference(root);
}

const router=createAppRouter({
  root,
  nav,
  views:{
    play:context=>renderPlay(root,context),
    reference:()=>renderReference(root),
    flow:()=>renderTurnSequences(root),
    rules:()=>renderRules(),
    campaign:()=>renderCampaigns()
  }
});

root.addEventListener("campaign-result",async event=>{
  try{
    const result=await(await import("./campaigns.js?v=0.5.351")).recordCampaignResult(event.detail);
    const {clearSession}=await import("./domain/session-store.js");
    clearSession();
    alert(`Campaign result recorded: ${result.stars} star${result.stars===1?"":"s"}.`);
    router.navigate("campaign");
  }catch(error){
    alert(error.message);
    console.error(error);
  }
});
