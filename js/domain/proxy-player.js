const COLOURS=["red","blue","green","white"];
const BASIC=["red","blue","green"];
export function createProxyState({heroId,crystals={red:0,blue:0,green:0},deck=16}){
 if(!heroId)throw new Error("Choose the Proxy Hero.");
 if(!Number.isInteger(deck)||deck<0)throw new Error("Invalid Proxy Deed deck count.");
 for(const colour of BASIC)if(!Number.isInteger(crystals[colour]??0)||(crystals[colour]??0)<0)throw new Error("Crystal counts must be non-negative whole numbers.");
 return {heroId,deck,discard:0,crystals:{red:crystals.red||0,blue:crystals.blue||0,green:crystals.green||0},objective:null,shieldCount:0,phase:"ready",roundEndAnnounced:false,proxyHeroOnMap:false,proxyShieldedSites:[],pending:null,log:[]};
}
export function updateProxyCrystals(state,crystals){
 for(const colour of BASIC)if(!Number.isInteger(crystals[colour])||crystals[colour]<0)throw new Error("Crystal counts must be non-negative whole numbers.");
 return {...state,crystals:{red:crystals.red,blue:crystals.blue,green:crystals.green}};
}
export function beginProxyTurn(state,{objective=null}={}){
 if(state.phase!=="ready")throw new Error("Finish the current Proxy turn first.");
 if(state.roundEndAnnounced)throw new Error("The Round has already ended.");
 if(state.deck===0)return {...state,roundEndAnnounced:true,phase:"round-end",pending:{kind:"round-end",instruction:"Announce End of Round. Other players get one final turn."}};
 const existing=Boolean(state.objective);
 const objectiveCard=existing?state.objective:objective;
 if(!existing&&(!objectiveCard||!COLOURS.includes(objectiveCard.colour)||!["basic_action","advanced_action","unique_basic_action"].includes(objectiveCard.type)))throw new Error("Record the new objective card and its colour/type.");
 const objectiveShieldCount=existing?state.shieldCount+1:0;
 const objectiveConsumes=existing?0:1;
 const discardFlips=Math.min(existing?3:2,state.deck-objectiveConsumes);
 return {...state,objective:objectiveCard,shieldCount:objectiveShieldCount,deck:state.deck-objectiveConsumes-discardFlips,discard:state.discard+discardFlips,phase:"colour-check",pending:{kind:"colour-check",flips:discardFlips,objectiveCreated:!existing,finalCardBecameObjective:!existing&&state.deck===1,instruction:existing?"Place one Shield on the current objective, then discard up to three cards.":"Reveal one card as the new objective, then discard up to two more cards."},log:[...state.log,{event:"deed_draw",objectiveCreated:!existing,discardFlips}]};
}
export function resolveProxyColour(state,colour){
 if(state.phase!=="colour-check"||!state.pending)throw new Error("Proxy Player is not waiting for a colour check.");
 if(!COLOURS.includes(colour))throw new Error("Choose the colour of the last discarded card, or the objective card if it was the only card available.");
 const extra=Math.min(state.crystals[colour]||0,state.deck);
 return {...state,deck:state.deck-extra,discard:state.discard+extra,phase:"objective-ready",pending:{kind:"objective-ready",extraFlips:extra,instruction:extra?"Discard "+extra+" additional card(s); do not check their colours.":"Resolve the current objective."},log:[...state.log,{event:"objective_colour",colour,extraFlips:extra}]};
}
export function calculateProxyMovement({objective,shieldCount=0,matchingManaDie=false,goldDieAvailable=false,day=true}){
 if(!objective||!COLOURS.includes(objective.colour))throw new Error("A valid objective card is required.");
 const cardBonus=["advanced_action","unique_basic_action"].includes(objective.type)?2:1;
 const useBasic=matchingManaDie;
 const useGold=!useBasic&&day&&goldDieAvailable;
 const manaBonus=useBasic||useGold?1:0;
 return {allowance:cardBonus+Math.max(0,shieldCount)+manaBonus,rerollDie:useBasic?objective.colour:(useGold?"gold":null),objectiveColour:objective.colour};
}
export function confirmProxyHeroPlaced(state){
 if(state.proxyHeroOnMap)return state;
 return {...state,proxyHeroOnMap:true,log:[...state.log,{event:"proxy_hero_placed_at_portal"}]};
}
export function completeProxyObjective(state,{siteId,action,shielded=true,onPortal=false}){
 if(state.phase!=="objective-ready")throw new Error("Resolve the Proxy objective draw first.");
 if(!siteId||!action)throw new Error("Record the completed objective site and action.");
 const shieldedSites=shielded?[...new Set([...state.proxyShieldedSites,siteId])]:state.proxyShieldedSites;
 return {...state,discard:state.discard+1,objective:null,shieldCount:0,phase:"ready",pending:null,proxyShieldedSites:shieldedSites,proxyHeroOnMap:!onPortal,log:[...state.log,{event:"objective_completed",siteId,action,shielded,onPortal}]};
}
export function advanceProxyRound(state,{advancedActionAdded=false,spellColour=null}={}){
 if(state.phase!=="ready"&&state.phase!=="round-end")throw new Error("Resolve the Proxy turn before advancing the Round.");
 if(spellColour!==null&&!BASIC.includes(spellColour))throw new Error("Choose a valid Spell colour.");
 const discard=state.discard+(state.objective?1:0);
 return {...state,deck:state.deck+discard+(advancedActionAdded?1:0),discard:0,crystals:{...state.crystals,...(spellColour?{[spellColour]:state.crystals[spellColour]+1}:{})},objective:null,shieldCount:0,phase:"ready",roundEndAnnounced:false,pending:null,log:[...state.log,{event:"new_round",advancedActionAdded,spellColour}]};
}
