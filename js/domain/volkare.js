const COLOURS=["red","blue","green","white"];
const PHASES={volkares_return_epic:["explore_for_city","race_for_city","battle_for_city"],volkares_return_blitz:["explore_for_city","race_for_city","battle_for_city"],volkares_quest:["approach_portal","portal_reached"]};
export function createVolkareState({scenarioId,combatLevel,raceLevel,wounds,startingLevel=1}){
 if(!PHASES[scenarioId])throw new Error("Unsupported Volkare scenario.");
 if(!Number.isInteger(wounds)||wounds<0)throw new Error("Choose a valid Race Level.");
 const quest=scenarioId==="volkares_quest";
 return {scenarioId,combatLevel,raceLevel,volkareLevel:null,phase:quest?"approach_portal":"explore_for_city",deckRemaining:20+wounds,deckExhausted:false,turns:0,round:1,pending:null,markedSlots:quest?0:0,grayEnemiesAdded:0,slowed:false,skipNextTurn:false,portalReached:false,portalClosed:false,armyDefeated:false,defeated:false,startingLevel,log:[]};
}
export function revealVolkareDeed(state,{type,colour=null,day=true}){
 if(state.pending)throw new Error("Resolve the current Volkare turn first.");
 if(state.skipNextTurn)return {...state,skipNextTurn:false,slowed:false,pending:{kind:"skip",instruction:"Volkare's slowed turn is skipped. Turn his Round Order token face up."}};
 if(state.deckRemaining===0&&state.scenarioId!=="volkares_quest"){
  return {...state,deckExhausted:true,turns:state.turns+1,pending:{kind:"exhausted",moves:2,colour:"blue",reroll:null,instruction:"Deck exhausted: resolve two consecutive Spell-like moves/attacks using blue direction. Do not reroll a Source die."}};
 }
 if(!["wound","action","spell"].includes(type))throw new Error("Choose Wound, Action or Spell.");
 if(type==="wound"){
  if(state.deckRemaining===0)throw new Error("No Deed cards remain.");
  return {...state,deckRemaining:state.deckRemaining-1,turns:state.turns+1,pending:{kind:"wound",instruction:state.scenarioId==="volkares_quest"?"Rest. Roll Volkare's mana die; remove a Unit from the matching marked fearful slot if present. Do not add an enemy.":"Rest. Roll Volkare's mana die; remove a Unit from the matching marked indecisive slot if present, then add one gray enemy to Volkare's army."}};
 }
 if(!COLOURS.includes(colour))throw new Error("Choose the Deed card colour.");
 const deckRemaining=Math.max(0,state.deckRemaining-1);
 const phase=state.phase;
 let instruction="",moves=1,target="movement";
 if(state.scenarioId==="volkares_quest"){
  if(colour==="red"){target="attack";instruction=type==="spell"?"Attack the highest-Fame adjacent Hero (earlier Round Order breaks ties); if none is adjacent, attack a Hero two spaces away, then return to the original space.":"Attack the highest-Fame adjacent Hero; earlier Round Order breaks ties. Do not move.";}
  else {moves=type==="spell"?2:1;instruction="Move in the scenario-card direction. Ignore terrain and contents; cross unexplored spaces without revealing. If the direction leaves the map, move one space closer to the portal. If next to the portal, enter it; a subsequent move from the portal causes defeat. Entering a Hero space triggers an attack.";}
 } else if(phase==="explore_for_city"){
  if(colour==="red"){target="attack";instruction=type==="spell"?"Attack an adjacent Hero; if none is adjacent, attack a Hero two spaces away, then return to the original space.":"Do not move; attack the highest-Fame adjacent Hero, with earlier Round Order breaking ties.";}
  else {moves=type==="spell"?2:1;instruction="Move one space in the scenario-card direction, revealing a tile first if entering unexplored area. Ignore terrain and contents. If direction leaves the map, choose the closest direction still on the map. Entering a Hero space triggers an attack.";}
 } else if(phase==="race_for_city"){
  if(colour==="red"){moves=type==="spell"?2:1;instruction="Move closer to the revealed city; do not reveal tiles. Break direction ties by choosing the direction closer to the card-colour direction. Red cards move like blue; do not seek Heroes.";}
  else {moves=type==="spell"?2:1;instruction="Move only closer to the revealed city; do not reveal tiles. Break direction ties by choosing the direction closer to the card-colour direction.";}
 } else {
  moves=type==="spell"?2:1;instruction="Resolve each movement step separately toward the city. If Volkare approaches an unconquered city, he takes it. For a conquered city, apply the undefended/defended city rules; a defence may cause him to retreat one space.";
 }
 const reroll=colour==="red"?"red":colour;
 const fallback=day&&!["red","gold"].includes(reroll)?"gold":null;
 return {...state,deckRemaining,turns:state.turns+1,pending:{kind:"deed",type,colour,moves,target,reroll:reroll||fallback,instruction,phaseAtReveal:phase,step:0}};
}
export function resolveVolkareWound(state,{manaColour,matchingUnitRemoved=false}){
 if(state.pending?.kind!=="wound")throw new Error("No Wound effect is awaiting resolution.");
 if(!COLOURS.slice(0,3).includes(manaColour))throw new Error("Choose the mana die colour.");
 const addsEnemy=state.scenarioId!=="volkares_quest";
 return {...state,grayEnemiesAdded:state.grayEnemiesAdded+(addsEnemy?1:0),pending:null,log:[...state.log,{event:"wound",manaColour,matchingUnitRemoved,grayEnemyAdded:addsEnemy}]};
}
export function confirmVolkareStep(state,{event}){
 const p=state.pending;if(!p)throw new Error("No Volkare action is awaiting confirmation.");
 if(p.kind==="skip")return {...state,pending:null,log:[...state.log,{event:"turn_skipped"}]};if(p.kind==="wound")throw new Error("Resolve the pending Volkare effect first.");
 if(p.kind==="exhausted"||p.kind==="deed"){
  const step=p.step+1;
  if(event==="army_defeated")return {...state,armyDefeated:true,pending:null,log:[...state.log,{event}]};
  if(event==="city_revealed"&&state.scenarioId!=="volkares_quest"){const phase="race_for_city";return {...state,phase,pending:step<p.moves?{...p,phaseAtReveal:phase,step}:null,log:[...state.log,{event}]};}
  if(event==="adjacent_to_city"&&state.scenarioId!=="volkares_quest"){const phase="battle_for_city";return {...state,phase,pending:step<p.moves?{...p,phaseAtReveal:phase,step}:null,log:[...state.log,{event}]};}
  if(event==="portal_reached"&&state.scenarioId==="volkares_quest"){const phase="portal_reached";return {...state,phase,portalReached:true,pending:step<p.moves?{...p,step}:null,log:[...state.log,{event}]};}
  if(event==="move_from_portal"&&state.scenarioId==="volkares_quest"&&state.portalReached)return {...state,defeated:true,pending:null,log:[...state.log,{event,result:"defeat"}]};
  if(step>=p.moves)return {...state,pending:null,log:[...state.log,{event:"movement_confirmed",steps:step}]};
  return {...state,pending:{...p,step},log:[...state.log,{event}]};
 }
 throw new Error("Unknown Volkare action.");
}
export function applyVolkareCombatResult(state,{tokensLost,players=1,allTroopsDestroyed=false}){
 if(!Number.isInteger(tokensLost)||tokensLost<0)throw new Error("Enter a valid number of Volkare tokens lost.");
 if(state.scenarioId!=="volkares_quest")return {...state,armyDefeated:allTroopsDestroyed,pending:null,log:[...state.log,{event:"combat",tokensLost,allTroopsDestroyed}]};
 const threshold=players*2;const slowed=tokensLost>=threshold;
 return {...state,armyDefeated:allTroopsDestroyed,slowed,skipNextTurn:slowed,pending:null,log:[...state.log,{event:"combat",tokensLost,threshold,allTroopsDestroyed}]};
}
export function advanceVolkareRound(state){if(state.pending)throw new Error("Resolve Volkare's pending turn before advancing.");return {...state,round:state.round+1};}
