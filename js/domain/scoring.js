/**
 * Official Mage Knight solo end-game scoring.
 * Achievement formulas: Ultimate Edition Walkthrough p.19; solo title exclusion: Compendium of Q&A, Final Scoring S4 p.34.
 * This module scores solo Achievement points only; it does not award category titles or resolve Level Ups.
 */
export const STANDARD_ACHIEVEMENTS = [
  {id:"knowledge",label:"Greatest Knowledge"},
  {id:"loot",label:"Greatest Loot"},
  {id:"leader",label:"Greatest Leader"},
  {id:"conqueror",label:"Greatest Conqueror"},
  {id:"adventurer",label:"Greatest Adventurer"},
  {id:"beating",label:"Greatest Beating"}
];
const n=v=>Math.max(0,Number.parseInt(v,10)||0);
export function parseWoundedUnitLevels(value){
  if(Array.isArray(value))return value.map(n).filter(v=>v>0);
  return String(value??"").split(/[\s,;]+/).map(n).filter(v=>v>0);
}
export function calculateStandardAchievements(input={}){
  const wounded=parseWoundedUnitLevels(input.woundedUnitLevels);
  const unwounded=n(input.unwoundedUnitLevels),spells=n(input.spells),actions=n(input.advancedActions),artifacts=n(input.artifacts),crystals=n(input.crystals),conqueror=n(input.conquerorShields),adventurer=n(input.adventurerShields),wounds=n(input.woundCards);
  return [
    {id:"knowledge",label:"Greatest Knowledge",value:spells*2+actions},
    {id:"loot",label:"Greatest Loot",value:artifacts*2+Math.floor(crystals/2)},
    {id:"leader",label:"Greatest Leader",value:unwounded+wounded.reduce((sum,level)=>sum+Math.floor(level/2),0)},
    {id:"conqueror",label:"Greatest Conqueror",value:conqueror*2},
    {id:"adventurer",label:"Greatest Adventurer",value:adventurer*2},
    {id:"beating",label:"Greatest Beating",value:wounds*-2}
  ];
}
const BONUS={
 per_city_conquered:{field:"citiesConquered",label:"Cities conquered",type:"number"},
 all_cities_conquered_bonus:{field:"citiesInPlay",label:"All cities in play conquered",type:"derived",condition:"allCities"},
 per_round_finished_early:{field:"roundsUnplayed",label:"Unplayed rounds",type:"number"},
 dummy_unflipped_cards:{field:"dummyCardsRemaining",label:"Cards remaining in Dummy Player deck",type:"number"},
 last_round_end_not_announced:{field:"lastRoundEndNotAnnounced",label:"End of Round not announced in final round",type:"checkbox"},
 reveal_city:{field:"cityRevealed",label:"City revealed",type:"checkbox"},
 per_avatar_defeated:{field:"avatarsDefeated",label:"Avatars defeated",type:"number"},
 both_defeated_bonus:{field:"avatarsDefeated",label:"Both Avatars defeated",type:"derived",condition:"bothAvatars"},
 per_graveyard_sealed:{field:"graveyardsSealed",label:"Graveyards sealed",type:"number"},
 necromancer_defeated:{field:"necromancerDefeated",label:"Necromancer defeated",type:"checkbox"},
 both_graveyards_and_necromancer_bonus:{field:"graveyardsSealed",label:"Both Graveyards sealed and Necromancer defeated",type:"derived",condition:"graveyards"},
 high_priestess_defeated:{field:"highPriestessDefeated",label:"High Priestess defeated",type:"checkbox"},
 per_relic_piece_found:{field:"relicPiecesFound",label:"Relic pieces found",type:"number"},
 all_relic_pieces_bonus:{field:"allRelicPiecesFound",label:"All Relic pieces found",type:"checkbox"},
 per_destroyed_site_token:{field:"destroyedSiteTokens",label:"Destroyed Site tokens collected",type:"number"},
 per_ziggurat_or_pyramid_with_floor_conquered:{field:"zigguratPyramidFloors",label:"Ziggurat / Pyramid sites with a floor conquered",help:"Count qualifying sites, not individual floors.",type:"number"},
 victory_bonus:{field:"scenarioVictory",label:"Scenario victory achieved",type:"checkbox"},
 per_horseman_defeated:{field:"horsemenDefeated",label:"Horsemen defeated",type:"number"},
 all_four_defeated_bonus:{field:"horsemenDefeated",label:"All four Horsemen defeated",type:"derived",condition:"allHorsemen"},
 per_head_defeated_except_control:{field:"dragonHeadsDefeated",label:"Dragon heads defeated (excluding Control)",type:"number"},
 all_heads_defeated_bonus:{field:"allDragonHeadsDefeated",label:"All Dragon heads defeated",type:"checkbox"}
};
export function getScenarioBonusFields(scoring={}){
 return Object.entries(BONUS).filter(([key,c])=>c.type!=="derived"&&(Number.isFinite(scoring[key])||typeof scoring[key]==="boolean")).map(([key,c])=>({key,...c,points:Number(scoring[key])||0}));
}
export function calculateScenarioScore({fame=0,scoring={},achievements={},bonusInputs={},reputationModifier=0,reputationOnX=false,manualAdjustment=0}={}){
 if(scoring.base==="Quest points"){
  const base=n(bonusInputs.questPoints),rep=reputationOnX?Number(scoring.reputation_x_space_penalty??-10):(scoring.add_reputation_modifier?Number(reputationModifier)||0:0);
  return {base,achievements:[],bonuses:[{label:"Quest points",value:base},{label:reputationOnX?"Reputation X-space penalty":"Reputation modifier",value:rep}],total:base+rep,supported:true};
 }
 if(scoring.base!=="Fame"||scoring.hero_specific_achievement_modifiers||scoring.hero_specific_scoring)return {base:n(fame),achievements:[],bonuses:[],total:n(fame),supported:false};
 const achievementLines=String(scoring.achievements||"").includes("standard")?calculateStandardAchievements(achievements):[];
 const bonusLines=[];
 for(const [key,config] of Object.entries(BONUS).filter(([key])=>Number.isFinite(scoring[key])||typeof scoring[key]==="boolean")){
  const item={key,...config,points:Number(scoring[key])||0};
  const value=bonusInputs[item.field];let count=item.type==="checkbox"?(value?1:0):n(value);
  if(item.key==="all_cities_conquered_bonus")count=n(value)>0&&n(bonusInputs.citiesConquered)>=n(value)?1:0;
  if(item.key==="both_defeated_bonus")count=n(bonusInputs.avatarsDefeated)>=2?1:0;
  if(item.key==="both_graveyards_and_necromancer_bonus")count=n(bonusInputs.graveyardsSealed)>=2&&Boolean(bonusInputs.necromancerDefeated)?1:0;
  if(item.key==="all_four_defeated_bonus")count=n(bonusInputs.horsemenDefeated)>=4?1:0;
  if(item.key==="all_heads_defeated_bonus")count=bonusInputs.allDragonHeadsDefeated?1:0;
  if(item.key==="all_relic_pieces_bonus")count=bonusInputs.allRelicPiecesFound?1:0;
  if(count>0)bonusLines.push({label:item.label,value:item.points*count});
 }
 if(Number(manualAdjustment))bonusLines.push({label:"Additional scenario adjustment (manual)",value:Number(manualAdjustment)});
 const base=n(fame),total=base+achievementLines.reduce((s,x)=>s+x.value,0)+bonusLines.reduce((s,x)=>s+x.value,0);
 return {base,achievements:achievementLines,bonuses:bonusLines,total,supported:true};
}
export function scoringInputDefaults({scenarioId,detail={},dummyCardsRemaining=0}={}){
 return {citiesConquered:0,citiesInPlay:Number(detail.setup?.core_city_tiles??(scenarioId==="solo_conquest"?2:scenarioId==="solo_blitz"?1:0)),roundsUnplayed:0,dummyCardsRemaining:n(dummyCardsRemaining),lastRoundEndNotAnnounced:false,cityRevealed:false,avatarsDefeated:0,graveyardsSealed:0,necromancerDefeated:false,highPriestessDefeated:false,relicPiecesFound:0,allRelicPiecesFound:false,destroyedSiteTokens:0,zigguratPyramidFloors:0,scenarioVictory:false,horsemenDefeated:0,dragonHeadsDefeated:0,allDragonHeadsDefeated:false,questPoints:0};
}
