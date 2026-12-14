const COLOURS=["red","blue","green","white"];
export function createProxyState({heroId,crystals={red:0,blue:0,green:0},deck=16}){
 if(!heroId)throw new Error("Choose the Proxy Hero.");
 if(!Number.isInteger(deck)||deck<0)throw new Error("Invalid Proxy Deed deck count.");
 return {heroId,deck,discard:0,crystals:{red:crystals.red||0,blue:crystals.blue||0,green:crystals.green||0},objective:null,shieldCount:0,phase:"ready",roundEndAnnounced:false,pending:null,proxyShieldedSites:[],log:[]};
}
export function beginProxyTurn(state,{objective=null}={}){
 if(state.phase!=="ready")throw new Error("Finish the current Proxy turn first.");
 if(state.roundEndAnnounced)throw new Error("The Round has already ended.");
 if(state.deck===0)return {...state,roundEndAnnounced:true,phase:"round-end",pending:{kind:"round-end",instruction:"Announce End of Round. Other players get one final turn."}};
 const existing=Boolean(state.objective);
 const objectiveCard=existing?state.objective:objective;
 if(!existing&&(!objectiveCard||!COLOURS.includes(objectiveCard.colour)||!["basic_action","advanced_action","unique_basic_action"].includes(objectiveCard.type)))throw new Error("Record the revealed objective card and its colour/type.");
 const objectiveShieldCount=existing?state.shieldCount+1:0;
 const flips=Math.min(existing?3:2,state.deck-(existing?0:1));
 const objectiveConsumes=existing?0:1;
 return {...state,objective:objectiveCard,shieldCount:objectiveShieldCount,deck:state.deck-objectiveConsumes-flips,discard:state.discard+flips,phase:"colour-check",pending:{kind:"colour-check",flips,objectiveCreated:!existing,instruction:"Check the colour of the last flipped card. Matching crystals cause additional discard flips; these do not chain."}};
}
export function resolveProxyColour(state,colour){
 if(state.phase!=="colour-check"||!state.pending)throw new Error("Proxy Player is not waiting for a colour check.");
 if(!COLOURS.includes(colour))throw new Error("Choose the last flipped card colour.");
 const extra=Math.min(state.crystals[colour]||0,state.deck);
 return {...state,deck:state.deck-extra,discard:state.discard+extra,phase:"objective-ready",pending:{kind:"objective-ready",extraFlips:extra,instruction:extra?"Discard "+extra+" additional card(s); do not check their colours.":"No matching crystals. Resolve the objective."},log:[...state.log,{event:"objective_draw",colour,extraFlips:extra}]};
}
export function calculateProxyMovement({objective,shieldCount=0,matchingManaDie=false,goldDieAvailable=false,day=true}){
 if(!objective||!COLOURS.includes(objective.colour))throw new Error("A valid objective card is required.");
 const cardBonus=["advanced_action","unique_basic_action"].includes(objective.type)?2:1;
 const manaBonus=matchingManaDie||(day&&goldDieAvailable)?1:0;
 return {allowance:cardBonus+Math.max(0,shieldCount)+manaBonus,rerollDie:matchingManaDie?objective.colour:(day&&goldDieAvailable?"gold":null),objectiveColour:objective.colour};
}
export function completeProxyObjective(state,{siteId,action,shielded=true}){
 if(state.phase!=="objective-ready")throw new Error("Resolve the Proxy objective draw first.");
 if(!siteId||!action)throw new Error("Record the completed objective site and action.");
 const shieldedSites=shielded?[...new Set([...state.proxyShieldedSites,siteId])]:state.proxyShieldedSites;
 return {...state,objective:null,shieldCount:0,phase:"ready",pending:null,proxyShieldedSites:shieldedSites,log:[...state.log,{event:"objective_completed",siteId,action,shielded}]};
}
export function advanceProxyRound(state){
 if(state.phase!=="ready"&&state.phase!=="round-end")throw new Error("Resolve the Proxy turn before advancing the Round.");
 return {...state,deck:state.deck+state.discard+1,discard:0,objective:null,shieldCount:0,phase:"ready",roundEndAnnounced:false,pending:null,log:[...state.log,{event:"new_round"}]};
}
