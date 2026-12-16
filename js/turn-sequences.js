const sections=[
{id:"overview",label:"Game flow",title:"The solo game loop",intro:"A round is built around preparation, the Dummy Player and your turns. Use this as the high-level route through the game.",steps:[
["Prepare the first round","Complete the scenario setup, prepare the Dummy Player, create the map-tile pile and offers, populate the board, roll the Source dice and draw your opening hand. The scenario may prescribe setup details that override the general procedure."],
["Choose tactics","Choose your tactic for the round. The Dummy Player also receives a tactic according to the solo procedure. Resolve the resulting order before turns begin."],
["Take turns","Alternate between your turn and the Dummy Player turn as required by the solo flow. Follow the Player Turn guide for your own turn and the Dummy Turn step for the Dummy Player."],
["Check for the end of the round","When the round-end condition is reached, follow the scenario and solo rules for the final turn and round transition. Do not assume every scenario uses identical end conditions."],
["Prepare the next round","Refresh the Day/Night state and Source, refresh offers, ready eligible pieces, rebuild decks and draw hands as required. Then choose tactics for the new round."]
]},
{id:"player",label:"Player turn",title:"Your turn",intro:"A regular turn has movement followed by at most one Action. Resting is an alternative to a regular turn, not an additional action.",steps:[
["Start your turn","Return any cooperative or competitive Skill token in the centre of the play area. If your Round Order token is face down, flip it face up: your turn ends immediately. If your Deed deck is empty and you have no cards in hand, you must announce the end of the round and forfeit this turn. If your Deed deck is empty but you still have cards in hand, you may choose to forfeit your turn and announce the end of the round. Otherwise, continue with your turn. You may use one eligible die from the Source as mana during the turn, subject to Day/Night restrictions."],
["Play cards and generate movement","Play Deed cards, Skills and Unit abilities to generate Move points. Non-Wound cards may generally be played sideways for 1 Move point where permitted."],
["Move and explore","Spend Move points to enter adjacent spaces. Reveal and place a new map tile when exploring an eligible map edge, following tile orientation and placement rules. Resolve any mandatory effects caused by entering or moving between spaces."],
["Choose one Action","After movement, perform no more than one Action: Combat, Interaction, or an Adventure Site action where available. You may also choose to do nothing. You cannot move or reveal tiles after starting the Action phase."],
["Resolve the Action","Use the relevant guide for Combat or Adventure Sites. For an Interaction, apply the location's rules and pay the required Influence or other costs. Unspent Move and Influence points are lost when the Action phase begins."],
["End your turn","Resolve end-of-turn effects, collect rewards, handle level-up choices when triggered, discard played cards, return mana as required and draw up to your Hand limit. Apply location effects and any scenario-specific instructions."]
]},
{id:"combat",label:"Combat",title:"Combat sequence",intro:"Combat with enemies follows four phases in order. Resolve each enemy group and its special abilities carefully.",steps:[
["Ranged and Siege Attack","Play Ranged and/or Siege Attacks against eligible enemy groups. Siege Attacks can target fortified enemies; ordinary Ranged Attacks cannot target a group containing a fortified enemy. Defeat a group by meeting its combined Armor with a qualifying attack."],
["Block","Each undefeated enemy attacks. Resolve its attack and abilities. Play Blocks against individual attacks; match the attack's element where possible and account for inefficient Block values according to the rules."],
["Assign Damage","For each unblocked attack, assign all damage. You may assign damage to eligible unwounded Units, reducing the remaining damage by each Unit's Armor after it is wounded. Assign remaining damage to your Hero, taking Wounds and reducing damage by Hero Armor."],
["Attack","Play regular Attacks against remaining enemies. Ranged and Siege Attacks may also be used in this phase. Reduce enemy Armor by the effective Attack value; defeat enemies when their Armor reaches zero."],
["Finish combat","Discard defeated enemies and resolve Fame and other combat rewards. If enemies remain undefeated, follow the rules for the site or encounter; do not award Fame for enemies that survived."]
]},
{id:"sites",label:"Adventure sites",title:"Adventure sites and special spaces",intro:"Entering or activating a site is usually your one Action for the turn. The exact challenge and reward depend on the site.",steps:[
["Check the space and its action","Identify the site you are on and whether its action is available. Some spaces require you to spend Move points before the encounter; others begin combat immediately."],
["Pay the cost or reveal the challenge","Follow the printed site rules for costs, enemy tokens, night rules, Unit restrictions and other requirements. Do not assume all site combats use the same setup."],
["Resolve combat or the site effect","Use the Combat sequence where required. Apply the site's specific success and failure conditions; some sites retain undefeated enemies or tokens."],
["Record the outcome","Collect the stated reward or apply the failure result. Some rewards are collected immediately, while others are resolved during end-of-turn processing."]
]},
{id:"dummy",label:"Dummy & rounds",title:"Dummy Player and round transition",intro:"The Dummy Player follows its own compact turn procedure. Use the scenario's solo rules where they differ from this general flow.",steps:[
["Resolve the Dummy Player turn","Follow the solo Dummy Player procedure. If its Deed deck is empty when its turn begins, it announces the end of the round; if it empties while flipping cards, it does not announce until its next turn. When the Dummy Player announces the end, you receive one final turn."],
["Announce the end of the round","When you announce the end of the round, you immediately stop: do not play further cards, Skills or Units, and do not perform your End-of-Turn sequence. Return any cooperative or competitive Skill tokens in the centre. Follow any scenario-specific final-turn rule."],
["Refresh the board for a new round","Flip Day/Night and refresh the Source as directed. Refresh Unit, Advanced Action and Spell offers using the appropriate solo offer rules."],
["Ready and rebuild","Ready Units and refresh eligible Skills, banners and other components. Discard all cards from your hand and Deed deck, including Wounds and cards gained during the round, then shuffle them together to form your new Deed deck. Rebuild the Dummy Player deck and draw hands as required. At the start of a Day round, reveal Ruins and eligible enemies in fortified locations adjacent to Mage Knights before tactic selection."],
["Choose new tactics","Return and display the appropriate tactic cards, choose tactics and establish the next round's order. Begin the new round."]
]},
{id:"campaign",label:"Campaign progression",title:"Between campaign scenarios",intro:"Use this flow only when playing a solo campaign. The campaign book determines which scenario comes next and may override the general steps below.",steps:[
["Complete and record the scenario","Resolve the scenario's solo victory or failure condition. Calculate and record your score if required, then record campaign outcomes, choices and rewards on the campaign sheet."],
["Advance the campaign","Follow the campaign book's instructions for the next step. Apply any branching choices or special instructions, and identify the next scenario as directed."],
["Preserve your character","Keep the cards eligible to carry forward. Remove Wounds from your deck. Return basic Action cards that were removed or stolen to your deck; return other discarded cards, including disbanded Units and used Artifacts, to their respective decks. Banner Artifacts must begin the next scenario in your deck, not attached to a Unit."],
["Determine your starting level","Use the starting level specified by the campaign. Apply the campaign version of Starting at a Higher Level rather than automatically using the normal procedure. Handle Skills using the normal higher-level rules."],
["Rebuild your card collection","Choose from the cards retained from the previous scenario rather than drawing a completely new selection. Meet the required Advanced Action count for your starting level. If you do not have enough, follow the rulebook procedure to draw and keep replacement Advanced Actions."],
["Adjust Reputation and campaign resources","Move your Reputation marker three spaces towards zero from its previous position, stopping at zero, then apply any starting Reputation bonus specified by the next scenario. Follow the campaign's instructions for starting Faction tokens; you may always choose to buy crystals."],
["Set up the next solo scenario","Follow the next scenario's solo setup, including its Dummy Player and any campaign-specific starting conditions. Then begin the scenario's normal first-round flow."]
]}
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export function renderTurnSequences(root){
 root.innerHTML=`<section class="turn-guide-list" aria-label="Turn sequence sections">
 ${sections.map((section,index)=>`<details class="turn-guide-section" ${index===0?"open":""}>
  <summary class="turn-guide-section-header"><span class="turn-guide-section-copy"><strong>${esc(section.label)}</strong><small>${esc(section.title)}</small></span><span class="turn-guide-toggle" aria-hidden="true">+</span></summary>
  <div class="turn-guide-section-content"><p class="turn-guide-intro">${esc(section.intro)}</p><div class="turn-guide-steps">${section.steps.map(([title,description],i)=>`<details class="turn-guide-step"><summary><span class="turn-guide-number">${i+1}</span><span>${esc(title)}</span><span class="turn-guide-toggle" aria-hidden="true">+</span></summary><div class="turn-guide-detail"><p>${esc(description)}</p></div></details>`).join("")}</div></div>
 </details>`).join("")}
 </section>`;
}
