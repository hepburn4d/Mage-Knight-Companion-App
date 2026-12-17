const KEY="mage-knight-companion.campaign.v1";

/**
 * Small persistence adapter for campaign records.
 * Storage is injectable so the contract can be tested without a browser.
 */
export function loadCampaignState(storage){
  try{
    const target=storage??globalThis.localStorage;
    return JSON.parse(target.getItem(KEY)||"null");
  }catch{
    return null;
  }
}

export function saveCampaignState(state,storage){
  const target=storage??globalThis.localStorage;
  target.setItem(KEY,JSON.stringify(state));
}

export function clearCampaignState(storage){
  const target=storage??globalThis.localStorage;
  target.removeItem(KEY);
}
