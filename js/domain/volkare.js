const COLOURS=["red","blue","green","white"];
const PHASES={volkares_return_epic:["explore_for_city","race_for_city","battle_for_city"],volkares_return_blitz:["explore_for_city","race_for_city","battle_for_city"],volkares_quest:["approach_portal","portal_reached"]};
export function createVolkareState({scenarioId,combatLevel,raceLevel,wounds,startingLevel=1}){
 if(!PHASES[scenarioId])throw new Error("Unsupported Volkare scenario.");
 if(!Number.isInteger(wounds)||wounds<0)throw new Error("Choose a valid Race Level.");
 const quest=scenarioId==="volkares_quest";
 return {scenarioId,combatLevel,raceLevel,volkareLevel:null,phase:quest?"approach_portal":"explore_for_city",deckRemaining:20+wounds,deckExhausted:false,turns:0,round:1,pending:null,markedSlots:0,grayEnemiesAdded:0,slowed:false,skipNextTurn:false,portalReached:false,portalClosed:false,armyDefeated:false,defeated:false,partialTokensLost:0,cityPlunderCount:0,cityConquered:false,cityPlundered:false,cityRetreatRequired:false,cityWithdrawalRequired:false,startingLevel,log:[]};
}
export function revealVolkareDeed(state,{type,colour=null,day=true}){
 if(state.pending)throw new Error("Resolve the current Volkare turn first.");
 if(state.cityRetreatRequired)state={...state,cityRetreatRequired:false};
 if(state.cityWithdrawalRequired)state={...state,cityWithdrawalRequired:false};
 if(state.partialTokensLost>0&&!state.skipNextTurn)state={...state,partialTokensLost:0};
 if(state.skipNextTurn)return {...state,skipNextTurn:false,slowed:false,partialTokensLost:0,pending:{kind:"skip",instruction:"Volkare's slowed turn is skipped. Turn his Round Order token face up."}};
 if(state.deckRemaining===0&&state.scenarioId!=="volkares_quest")return {...state,deckExhausted:true,turns:state.turns+1,pending:{kind:"exhausted",moves:2,colour:"blue",reroll:null,instruction:"Deck exhausted: resolve two consecutive Spell-like moves/attacks using blue direction. Do not reroll a Source die.",step:0,phaseAtReveal:state.phase}};
 if(!["wound","action","spell"].includes(type))throw new Error("Choose Wound, Action or Spell.");
 if(type==="wound"){
  if(state.deckRemaining===0)throw new Error("No Deed cards remain.");
  return {...state,deckRemaining:state.deckRemaining-1,turns:state.turns+1,pending:{kind:"wound",instruction:state.scenarioId==="volkares_quest"?"Rest. Roll Volkare's mana die; remove a Unit from the matching marked fearful slot if present. Do not add an enemy.":"Rest. Roll Volkare's mana die; remove a Unit from the matching marked indecisive slot if present, then add one gray enemy to Volkare's army."}};
 }
 if(!COLOURS.includes(colour))throw new Error("Choose the Deed card colour.");
 const deckRemaining=Math.max(0,state.deckRemaining-1),phase=state.phase;
 let instruction="",moves=1,target="movement";
 if(state.scenarioId==="volkares_quest"){
  if(colour==="red"){target="attack";instruction=type==="spell"?"Attack the highest-Fame adjacent Hero (earlier Round Order breaks ties); if none is adjacent, attack a Hero two spaces away, then return to the original space.":"Attack the highest-Fame adjacent Hero; earlier Round Order breaks ties. Do not move.";}
  else{moves=type==="spell"?2:1;instruction="Move in the scenario-card direction. Ignore terrain and contents; cross unexplored spaces without revealing. If the direction leaves the map, move one space closer to the portal. If next to the portal, enter it; a subsequent move from the portal causes defeat. Entering a Hero space triggers an attack.";}
 }else if(phase==="explore_for_city"){
  if(colour==="red"){target="attack";instruction=type==="spell"?"Attack an adjacent Hero; if none is adjacent, attack a Hero two spaces away, then return to the original space.":"Do not move; attack the highest-Fame adjacent Hero, with earlier Round Order breaking ties.";}
  else{moves=type==="spell"?2:1;instruction="Move one space in the direction shown on the scenario card, revealing a tile first if entering unexplored area. Ignore terrain and contents. If direction leaves the map shape, choose the closest direction that remains on the map. Entering a Hero space triggers an attack.";}
 }else if(phase==="race_for_city"){
  moves=type==="spell"?2:1;instruction="Move only closer to the revealed city; do not reveal tiles. Break direction ties by choosing the direction closer to the card-colour direction. Red cards move like blue; do not seek Heroes.";
 }else{
  moves=type==="spell"?2:1;instruction="Resolve each movement step separately toward the city. If it is unconquered, Volkare takes it. If conquered, resolve whether it is defended and apply the city battle result.";
 }
 const reroll=colour==="red"?"red":colour;
 const fallback=day&&![ "red","gold"].includes(reroll)?"gold":null;
 return {...state,deckRemaining,turns:state.turns+1,pending:{kind:"deed",type,colour,moves,target,reroll:reroll||fallback,instruction,phaseAtReveal:phase,step:0}};
}
export function resolveVolkareWound(state,{manaColour,matchingUnitRemoved=false}){
 if(state.pending?.kind!=="wound")throw new Error("No Wound effect is awaiting resolution.");
 if(!COLOURS.slice(0,3).includes(manaColour))throw new Error("Choose the mana die colour.");
 const addsEnemy=state.scenarioId!=="volkares_quest";
 return {...state,grayEnemiesAdded:state.grayEnemiesAdded+(addsEnemy?1:0),pending:null,log:[...state.log,{event:"wound",manaColour,matchingUnitRemoved,grayEnemyAdded:addsEnemy}]};
}
export function confirmVolkareStep(state,{event,choice,totalHeroes=1}){
 const p=state.pending;if(!p)throw new Error("No Volkare action is awaiting confirmation.");
 if(p.kind==="skip")return {...state,pending:null,log:[...state.log,{event:"turn_skipped"}]};
 if(p.kind==="wound")throw new Error("Resolve the pending Volkare effect first.");
  if(event==="quest_city_end_position"){
   if(state.scenarioId!=="volkares_quest"||p.kind!=="city_end_check"||typeof choice!=="boolean")throw new Error("Confirm whether Volkare ended his Quest turn on the conquered city.");
   return {...state,cityWithdrawalRequired:Boolean(choice&&p.cityFightOccurred),pending:null,log:[...state.log,{event:"quest_city_end_position",onCity:choice,withdrawalRequired:Boolean(choice&&p.cityFightOccurred)}]};
  }
 if(p.kind==="exhausted"||p.kind==="deed"){
  if(event==="attack_resolved"&&state.scenarioId!=="volkares_quest"&&p.target==="attack"){
   return {...state,pending:null,log:[...state.log,{event:"return_red_attack_resolved",type:p.type,colour:p.colour,instruction:"Resolve the attack using the PvP combat sequence. Volkare returns to his original space; he is not fortified for this attack."}]};
  }
  if(event==="quest_city_attack"){
   if(state.scenarioId!=="volkares_quest"||p.target!=="movement")throw new Error("Movement-triggered city attacks apply only during Quest movement.");
   const nextStep=p.step+1;
   return {...state,pending:{...p,target:"attack",attackTrigger:"movement",step:nextStep,resumePending:nextStep<p.moves?{...p,target:"movement",step:nextStep}:null,instruction:"Volkare has moved into or through the conquered city and attacks the Heroes there. Each Hero in the city must choose to retreat (taking Wounds) or stay and fight."},log:[...state.log,{event:"quest_city_attack",step:nextStep}]};
  }
  if(event==="city_hero_decision"){
   if(state.scenarioId!=="volkares_quest"||p.target!=="attack")throw new Error("City-occupant choices apply only to a Quest attack against a Hero in a conquered city.");
   totalHeroes=Number(p.totalHeroes??totalHeroes);
   if(!Number.isInteger(totalHeroes)||totalHeroes<1)throw new Error("Enter a valid number of Heroes in the city.");
   
   if(!["retreat","fight"].includes(choice))throw new Error("Choose retreat or fight.");
   const decisions=[...(p.cityDecisions||[]),choice];
   if(decisions.length>totalHeroes)throw new Error("All city Hero decisions have already been recorded.");
   const log=[...state.log,{event:"city_hero_decision",hero:decisions.length,choice:choice==="retreat"?"retreat_with_wounds":"stay_and_fight"}];
   if(decisions.length<totalHeroes)return {...state,pending:{...p,totalHeroes,cityDecisions:decisions,kind:"deed",instruction:`Record the decision for Hero ${decisions.length+1} of ${totalHeroes} in the conquered city.`},log};
   const fighters=decisions.filter(x=>x==="fight").length;
   const cityFightOccurred=Boolean(p.cityFightOccurred||fighters>0);
   const resumePending=p.resumePending?{...p.resumePending,cityFightOccurred}:null;
   const endCheck={kind:"city_end_check",instruction:"Did Volkare finish this turn physically on the conquered city? Only answer after all movement steps and any resulting combat are complete.",cityFightOccurred};
   const nextPending=fighters?{kind:"combat_result",instruction:`Resolve the Quest city defence for ${fighters} Hero(es) who stayed to fight. After Volkare has completed his turn, check whether he is still on the conquered city; only then determine whether the Heroes who fought must withdraw.`,totalHeroes,cityDecisions:decisions,resumePending,cityFightOccurred}:resumePending||(cityFightOccurred?endCheck:null);
   return {...state,pending:nextPending,log};
  }
  const step=p.step+1;
  if(event==="army_defeated")return {...state,armyDefeated:true,pending:null,log:[...state.log,{event}]};
  if(event==="portal_closed"&&state.scenarioId==="volkares_quest"){
   return {...state,portalClosed:true,pending:step>=p.moves?null:{...p,step},log:[...state.log,{event,instruction:"The Council closes the portal when Volkare comes within three spaces. Any Hero on the portal is eliminated; the portal becomes an ordinary space."}]};
  }
  if(event==="city_revealed"&&state.scenarioId!=="volkares_quest"){return {...state,phase:"race_for_city",cityRevealed:true,pending:step<p.moves?{...p,phaseAtReveal:"race_for_city",step}:null,log:[...state.log,{event}]};}
  if(event==="adjacent_to_city"&&state.scenarioId!=="volkares_quest")return {...state,phase:"battle_for_city",pending:step<p.moves?{...p,phaseAtReveal:"battle_for_city",step}:null,log:[...state.log,{event}]};
  if(event==="portal_reached"&&state.scenarioId==="volkares_quest")return {...state,phase:"portal_reached",portalReached:true,portalClosed:true,pending:step<p.moves?{...p,step}:null,log:[...state.log,{event}]};
  if(event==="move_from_portal"&&state.scenarioId==="volkares_quest"&&state.portalReached)return {...state,defeated:true,pending:null,log:[...state.log,{event,result:"defeat"}]};
  if(step>=p.moves)return {...state,pending:p.cityFightOccurred?{kind:"city_end_check",cityFightOccurred:true,instruction:"Did Volkare finish this turn physically on the conquered city? Only answer after all movement steps and any resulting combat are complete."}:null,log:[...state.log,{event:"movement_confirmed",steps:step}]};
  return {...state,pending:{...p,step},log:[...state.log,{event}]};
 }
 throw new Error("Unknown Volkare action.");
}
export function applyVolkareCombatResult(state,{tokensLost,players=1,allTroopsDestroyed=false}){
 if(!Number.isInteger(tokensLost)||tokensLost<0)throw new Error("Enter a valid number of Volkare tokens lost.");
 if(!Number.isInteger(players)||players<1)throw new Error("Enter a valid player count.");
 const combinedTokensLost=state.partialTokensLost+tokensLost;
 const slowed=state.scenarioId==="volkares_quest"&&!allTroopsDestroyed&&combinedTokensLost>=players*2;
 const resumePending=state.pending?.kind==="combat_result"?state.pending.resumePending||null:null;
 const cityFightOccurred=Boolean(state.pending?.kind==="combat_result"&&state.pending.cityFightOccurred);
 const endCheck={kind:"city_end_check",cityFightOccurred:true,instruction:"Did Volkare finish this turn physically on the conquered city? Only answer after all movement steps and any resulting combat are complete."};
 const nextPending=allTroopsDestroyed?null:resumePending||(cityFightOccurred?endCheck:null);
 return {...state,armyDefeated:allTroopsDestroyed,partialTokensLost:slowed||allTroopsDestroyed?0:combinedTokensLost,slowed,skipNextTurn:slowed,pending:nextPending,log:[...state.log,{event:"combat",tokensLost,combinedTokensLost,threshold:players*2,allTroopsDestroyed}]};
}
export function resolveVolkareCityOutcome(state,{cityConquered,defended,tokensLost=0,players=1}){
 if(state.scenarioId==="volkares_quest"||state.phase!=="battle_for_city")throw new Error("City battle resolution is only available during Return scenarios.");
 const continueSpell=(result)=>{
  const pending=state.pending;
  if(!result.defeated&&(pending?.kind==="deed"||pending?.kind==="exhausted")&&pending.moves>pending.step+1){
   result.pending={...pending,phaseAtReveal:result.phase,step:pending.step+1};
  }
  return result;
 };
 if(!cityConquered)return continueSpell({...state,defeated:true,pending:null,log:[...state.log,{event:"city_taken",result:"defeat"}]});
 if(!defended){
  const count=state.cityPlunderCount+1;
  return continueSpell({...state,cityConquered:true,cityPlundered:true,cityPlunderCount:count,defeated:count>=2,pending:null,log:[...state.log,{event:"city_plundered",count,result:count>=2?"defeat":"plundered"}]});
 }
 if(!Number.isInteger(tokensLost)||tokensLost<0||!Number.isInteger(players)||players<1)throw new Error("Enter valid combat results.");
 const takesCity=tokensLost<players;
 return continueSpell({...state,phase:takesCity?"battle_for_city":"race_for_city",cityConquered:true,cityRetreatRequired:!takesCity,defeated:takesCity,armyDefeated:false,pending:null,log:[...state.log,{event:"city_defended",tokensLost,players,result:takesCity?"defeat":"repelled"}]});
}
export function advanceVolkareRound(state){
 if(state.pending)throw new Error("Resolve Volkare's pending turn before advancing.");
 if(state.armyDefeated)return state;
 if(state.defeated)throw new Error("The Volkare scenario has already ended.");
 const finalRound=state.scenarioId==="volkares_return_blitz"?4:6;
 if(state.round>=finalRound)return {...state,defeated:true,log:[...state.log,{event:"round_limit",result:"defeat"}]};
 return {...state,round:state.round+1,log:[...state.log,{event:"round_ended",round:state.round}]};
}
