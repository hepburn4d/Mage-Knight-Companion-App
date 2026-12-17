export const defaultApplicability={
  ultimate_edition_rulebook_2018:["base_game","lost_legion","krang","shades_of_tezla"],
  lost_legion_rulebook_2013:["lost_legion"],
  shades_of_tezla_rulebook_2015:["shades_of_tezla"],
  apocalypse_dragon_rulebook_2026:["apocalypse_dragon"],
  apocalypse_dragon_campaign_book:["apocalypse_dragon"]
};
const applicabilityAliases={
  apocalypse_dragon_campaigns:"apocalypse_dragon",
  coral:"apocalypse_dragon"
};
export function effectiveGameIds(selectedGames){
  const selected=new Set(selectedGames||[]);
  // Every expansion is played on top of the core game. Keep core rules
  // available when an expansion is selected on its own.
  if([...selected].some(gameId=>gameId!=="base_game"))selected.add("base_game");
  return selected;
}
export function isRuleApplicable(record,selectedGames){
  const selected=effectiveGameIds(selectedGames);
  const applies=record.applies_to?.length?record.applies_to:defaultApplicability[record.source_id]||[];
  if(applies.includes("solo")&&record.source_id==="apocalypse_dragon_rulebook_2026"&&selected.has("apocalypse_dragon"))return true;
  return applies.some(tag=>selected.has(applicabilityAliases[tag]||tag));
}
