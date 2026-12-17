import assert from "node:assert/strict";
import {clearCampaignState,loadCampaignState,saveCampaignState} from "../js/domain/campaign-store.js";

function createStorage(initial={}){
  const values=new Map(Object.entries(initial));
  return {
    getItem(key){return values.has(key)?values.get(key):null;},
    setItem(key,value){values.set(key,String(value));},
    removeItem(key){values.delete(key);},
    values
  };
}

const key="mage-knight-companion.campaign.v1";
const storage=createStorage();
const state={
  campaignId:"short_apocalypse",
  sectionId:"opening",
  history:[],
  selectedChoice:null,
  selectedOption:null,
  completed:false
};

assert.equal(loadCampaignState(storage),null,"A new campaign store should be empty");
saveCampaignState(state,storage);
assert.deepEqual(loadCampaignState(storage),state,"Campaign state should round-trip unchanged");
clearCampaignState(storage);
assert.equal(loadCampaignState(storage),null,"Clearing campaign state should remove the stored record");

const corrupt=createStorage({[key]:"{invalid json"});
assert.equal(loadCampaignState(corrupt),null,"Unreadable campaign JSON should safely return null");

const unavailable={
  getItem(){throw new Error("Storage unavailable");},
  setItem(){throw new Error("Quota exceeded");},
  removeItem(){throw new Error("Storage unavailable");}
};
assert.equal(loadCampaignState(unavailable),null,"Storage read failures should safely return null");
assert.throws(()=>saveCampaignState(state,unavailable),/Quota exceeded/,"Storage write failures should remain visible to the caller");
assert.throws(()=>clearCampaignState(unavailable),/Storage unavailable/,"Storage clear failures should remain visible to the caller");

console.log("Campaign storage tests passed.");
