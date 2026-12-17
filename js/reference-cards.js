export const referenceCardGroups=[
{title:"Map icons",items:[
["Crystal Mines","Mining: If you end your turn on a mine, gain one mana crystal of the color that the mine produces to your Inventory.","assets/icons/reference/crystal-mines.svg"],
["Magical Glade","Healing Essence: If you end your turn on a magical glade, you can throw away one Wound card from your hand or discard pile. This is not the same as Healing and the effect cannot be combined with other Healing effects. Imbued With Magic: If you start your turn on a magical glade during the day, you gain a gold mana token. If you start your turn on a magical glade during the Night, you gain a black mana token.","assets/icons/reference/magical-glade.webp"],
["Village","Recruiting: Units with the village icon can be recruited here. Healing: You can buy 1 point of Healing for 3 Influence here. Plundering: You can plunder a village during another player’s turn. You can only plunder a village once between each of your turns. If you do, draw two cards and you get Reputation -1.","assets/icons/reference/village-icon.png"],
["Monastery","Recruiting: Units with the monastery icon can be recruited here. Healing: You can buy 1 point of Healing for 2 Influence here. Training: When a monastery is revealed, put the top card of the Advanced Actions deck face up in the Units offer. Advanced Actions in the Units offer can be bought at any monastery for 6 Influence. Burning a Monastery: You can try to burn a monastery as your action for the turn. If you do, you get Reputation -3. Draw a random violet enemy token to fight. Your Units cannot be used in this combat. If you defeat the enemy, mark the space with a Shield token and get an Artifact as your reward. The monastery is now destroyed.", "assets/icons/reference/monastery-icon.png"],
["Monster Den","While Unconquered: You may enter a monster den as your action for the turn. If you do, draw a brown enemy token to fight. If you fail to defeat it, leave the enemy token face up on the space. Next time a player chooses to enter the den, he fights this token. Reward: If you defeat the enemy, mark the space as conquered with your Shield token and get two random mana crystals as your reward. Roll a mana die two times to determine their color. If gold is rolled, you choose the color you gain; if black is rolled you get Fame +1 instead of a crystal.", "assets/icons/reference/monster-den-icon.png"],
["Spawning Grounds","While Unconquered: You may enter the spawning grounds as your action for the turn. If you do, draw two brown enemy tokens and fight them. If you fail to defeat them both, any undefeated tokens remain face up on the space and any defeated enemies are replaced with a new face down brown enemy token - next time a player chooses to enter the grounds, he reveals and fights these tokens. Reward: If you defeat both enemies, mark the space as conquered with your Shield token and gain an Artifact and three random mana crystals as your reward. Roll a mana die three times to determine their color. If gold is rolled, you choose the color you gain; if black is rolled you get Fame +1 instead of a crystal.", "assets/icons/reference/spawning-grounds-icon.png"],
["Tomb","While Unconquered: You can enter a tomb as your action for the turn. If you do, draw a red Draconum enemy token to fight. Night rules apply for this combat, and Units cannot be used. If you defeat the enemy, mark the tomb with a Shield token and gain one Spell and one Artifact as your reward. Otherwise, discard the enemy token. While Conquered: You can enter a conquered tomb to fight a random red Draconum enemy token with the same limitations (Night and no Units). If you defeat it, you get no reward (other than the Fame) and you do not mark the space with a Shield token.", "assets/icons/reference/tomb-icon.png"],
["Walls","Movement: To cross a wall on the map, you have to pay 1 extra Move point. Terrain discounts cannot negate this extra cost. Walls have no effect on movement invoked directly by an effect (Flight, etc). Combat: When challenging rampaging enemies across a wall, consider the enemies to be fortified (walls count as site fortifications). When attacking another player or Volkare across a wall, consider the target to be fortified. When assaulting a fortified site across a wall, consider the garrison to be double fortified. Provoking: Your move does not provoke rampaging enemies if the target space of that move is separated from the enemy by a wall (i.e. rampaging enemies never attack you across a wall).", "assets/icons/reference/walls-icon.png"],
["Deep Mines","Mining: If you end your turn on a mine, choose and gain one mana crystal of one of the colors that the mine produces to your Inventory.", "assets/icons/reference/deep-mines-icon.png"],
["Refugee Camp","Recruiting: You can interact to recruit Units here. For purposes of recruiting, you may consider this to be any of the depicted sites. Units that require more advanced sites for recruitment have their cost increased. For Units that can be recruited on multiple sites, choose the cheapest option.", "assets/icons/reference/refugee-camp-icon.png"],
["Maze","Entering: You may enter a maze as your action. If you do so, you may choose one ready unwounded Unit to accompany you. You cannot use any Unit other than the chosen one during the entire action. Then choose a path and fight. Choosing Path: Pay 2, 4, or 6 Move. Move points left from the Move phase cannot be used for this. Community Q&A clarification (secondary source): You must be standing on the site to enter, and cannot enter if one of your Shield tokens is already there. Move left from the Movement phase is lost; excess Move generated during the Action phase can carry into combat. Heal generated during the Movement phase remains available while walking through the site, but is lost when combat begins. Combat: Draw and fight a tan enemy token. Whether you defeat it or not, discard it afterwards (next time, a new token will be drawn). Reward: If you defeat it, claim your reward according to the amount of Move points you have paid: Two crystals of your choice, a Spell, or an Artifact. Put your shield on the corresponding spot on the map to mark this path as conquered. Partially Conquered: Another player may enter the maze, but will have to choose another path. No player may successfully conquer the same maze twice, and each path may be conquered only once.", "assets/icons/reference/maze-icon.png"],
["Labyrinth","Entering: You may enter a labyrinth as your action. If you do so, you may choose one ready unwounded Unit to accompany you. You cannot use any Unit other than the chosen one during the entire action. Then choose a path and fight. Choosing Path: Pay 2, 4, or 6 Move. Move points left from the Move phase cannot be used for this. Community Q&A clarification (secondary source): You must be standing on the site to enter, and cannot enter if one of your Shield tokens is already there. Move left from the Movement phase is lost; excess Move generated during the Action phase can carry into combat. Heal generated during the Movement phase remains available while walking through the site, but is lost when combat begins. Combat: Draw and fight a red Draconum enemy token. Whether you defeat it or not, discard it afterwards (next time, a new token will be drawn). Reward: If you defeat it, claim your reward according to the amount of Move points you have paid: Two crystals of your choice, a Spell, or an Artifact. In all three cases, you also gain an Advanced Action. Put your shield on the corresponding spot on the map to mark this path as conquered. Partially Conquered: Another player may enter the labyrinth, but will have to choose another path. No player may successfully conquer the same labyrinth twice, and each path may be conquered only once.", "assets/icons/reference/mabyrinth-icon.png"],
["Volkare’s Camp","When revealed: Put Volkare’s figure on the camp space, Volkare’s token next to the map, and the corresponding enemy tokens face down next to that token. They are revealed when a player is adjacent to the camp.",null,[
["While Unconquered","The camp can be assaulted by one or more players (no Reputation loss). Volkare joins the battle. Each player puts a Shield token on Volkare’s token for each white or red enemy, and for each two gray or green enemies, they defeat. If all enemies are defeated, the player who initiated the assault moves into the camp space. The player with the most Shield tokens (the one who placed first in case of a tie) becomes the camp leader."],
["Recruiting","Units with the keep and village symbols can be recruited in the camp and adjacent spaces. Regular Units may be added to the offer for 1 Influence each. Each player gets an Influence bonus equal to the number of their Shield tokens on Volkare’s token."],
["Pursuit","On the camp or an adjacent space, you may invoke combat with a random green or red enemy, or both. If you defeat at least one, mark the space with a Shield token; another pursuit cannot be invoked here."],
["Bonus","If you have at least one Shield on Volkare’s token and end your turn on or adjacent to the conquered camp, your Hand limit is higher by the number of Keeps you have on the map. For the camp leader, the camp also counts as a Keep."]
]],
["Pyramid","Adventure site. Entering: You may enter a pyramid as your action. Units cannot be used. Start on Floor 1 and continue until you leave.",null,[
["Floor 1","Roll 3 mana dice and choose one color rolled. Block or assign damage from the corresponding trap. Ascend to Floor 2, or fight an Apocalypse-possessed Gray enemy and leave."],
["Floor 2","Roll 2 mana dice and choose one color rolled. Block or assign damage from the corresponding trap. Ascend to Floor 3, or fight an Apocalypse-possessed White enemy and leave."],
["Floor 3","Roll 1 mana die. Encounter the corresponding trap. Fight an Apocalypse-possessed Red enemy and leave."],
["Traps","Block the attack or assign the damage, as if in combat. The trap effects are represented by the symbols on the physical card."],
["Reward","If you defeated the enemy, claim that floor’s reward: two crystals of your choice, a Spell and two crystals of your choice, or an Artifact and two crystals of your choice. Put your Shield token on the corresponding spot on the map to mark that floor as conquered."],
["Partially Conquered","The printed card says: “A player with a shield on a ziggurat may not enter that ziggurat again.” You may not leave on a conquered floor."]
]],
["Ziggurat","Adventure site. Entering: You may enter a ziggurat as your action. Units cannot be used. Start on Floor 1 and continue until you leave.",null,[
["Floor 1","Roll 3 mana dice and choose one color rolled. Block or assign damage from the corresponding trap. Ascend to Floor 2, or fight an Apocalypse-possessed Green enemy and leave."],
["Floor 2","Roll 2 mana dice and choose one color rolled. Block or assign damage from the corresponding trap. Ascend to Floor 3, or fight an Apocalypse-possessed Purple enemy and leave."],
["Floor 3","Roll 1 mana die. Encounter the corresponding trap. Fight an Apocalypse-possessed Brown enemy and leave."],
["Traps","Block the attack or assign the damage, as if in combat. The trap effects are represented by the symbols on the physical card."],
["Reward","If you defeated the enemy, claim that floor’s reward: two random crystals, a Spell, or an Artifact. Put your Shield token on the corresponding spot on the map to mark that floor as conquered."],
["Partially Conquered","A player with a Shield on a ziggurat may not enter that ziggurat again. You may not leave on a conquered floor."]
]],
["Oasis","Recruiting: Units with the village icon may be recruited here.",null,[
["Healing","You may buy 1 point of Healing for 3 Influence."],
["Crystal Trading","You may sell mana crystals to get 2 Influence for each. You may buy mana crystals for 4 Influence each."],
["Revitalized","If you start your turn on an oasis, gain Move 2."]
]]

]},

{title:"Tokens",items:[
["Ancient Ruins","When Revealed: Place a yellow token here face up if it is Day, face down if it is Night. A face down token is revealed at the start of the next Day Round, or if someone enters the space. While Unconquered: You can enter the ancient ruins as your action for the turn. There will either be an altar there, or enemies to fight. Altar: You can pay 3 mana of the color shown on the yellow token as tribute to the altar. If you do, mark the space with a Shield token and gain 7 Fame as your reward. Enemies: Draw the enemies depicted on the yellow token and fight them. Any undefeated enemies remain on the space and can be fought later. If you defeat the last enemy here, mark the space with a Shield token and get the reward depicted on the yellow token.", "assets/icons/reference/ancient-ruins-token-optimised.webp"],
["Hidden Valley Tile","Healing Essence: If you end your turn on a Hidden Valley Tile, you can throw away one Wound card from your hand or discard pile. This is not the same as Healing and the effect cannot be combined with other Healing effects. Imbued With Magic: If you start your turn on a Hidden Valley Tile during the day, you gain a gold mana token. If you start your turn on a Hidden Valley Tile during the Night, you gain a black mana token. Movement: The move cost of the hidden valley space is 2.", "assets/icons/reference/hidden-valley-icon.png"],
["Necropolis Tile","Eternal Night: During the Day, Night rules apply in a Necropolis Tile. Imbued With Magic: At Night, if you start your turn on a Necropolis Tile, then you gain a black mana token. Movement: The move cost of the necropolis space is 2.", "assets/icons/reference/necropolis-icon.png"],
["Graveyard Tile","Eternal Night: During the Day, Night rules apply in a graveyard. Imbued With Magic: At Night, if you start your turn in a graveyard, then you gain a black mana token. Movement: The move cost of the graveyard space is determined by the terrain type shown on the space it covers (just like a ruins tile). The fact that Night rules apply while in a graveyard does not affect the Move cost of the terrain it is in (so to move into a forest space that has a graveyard in it will still cost 3 Move points during the day).", "assets/icons/reference/graveyard-icon.png"],
["Marauding Orcs","When Revealed: Place a green Orc enemy token face up on this space. Effect: No one can enter a space that is occupied by an Orc enemy token. Orcs can be provoked into combat by a player who moves from one space adjacent to them to another space adjacent to them. Action: You can challenge Orcs from an adjacent space as your action. Reward: If you defeat the Orcs, discard their token and gain Reputation +1.","assets/icons/reference/orc-token.png"],
["Mage Tower","When Revealed: Place a violet enemy token face down on this space. The token is revealed during the Day if a player is adjacent to it. While Unconquered: Can be assaulted and you get Reputation -1. The defending enemy is fortified. If successfully assaulted, mark it with a Shield token and gain a Spell as your reward. While Conquered: Any player can recruit Units and buy Spells here. Spells can be bought for 7 Influence plus a mana that is the same color as the Spell being bought.", "assets/icons/reference/mage-tower-token.png"],
["Keep","When Revealed: Place a grey enemy token face down on this space. This token is revealed during the Day if a player is adjacent to it. Unconquered Keep: Can be assaulted and you get Reputation -1. The defending enemies are fortified. If successfully assaulted, mark it with a Shield token. You now own that keep. Other Players’ Keeps: Can be assaulted and you get Reputation -1. If the owner is not present, draw a random grey enemy token as the defenders. They are fortified. If successful, you get half Fame (rounded up) for defeating the defenders and you replace the owner’s Shield token with one of your own. Your Keep: You can recruit Units with the keep icon here. If you end your turn on or adjacent to a keep you own, your Hand limit is 1 higher for each Keep you own.", "assets/icons/reference/castle-token.png"],
["Dungeon","While Unconquered: You can enter a dungeon as your action for the turn. If you do, reveal a brown enemy token and fight it. Night rules apply for this combat and Units cannot be used. If you defeat the enemy, mark the space with a Shield token and roll a mana die to determine your reward. For gold or black, gain a Spell; otherwise, gain an Artifact. While Conquered: You can enter a conquered dungeon to fight a random brown enemy token with the same limitations (Night and no Units). If you defeat it, you get no reward (other than the Fame) and you do not mark the space with a Shield token.", "assets/icons/reference/dungeon-token.png"],
["Draconum","When Revealed: Place a red Draconum enemy token face up on this space. Effect: No one can enter a space that is occupied by a Draconum enemy token. Draconum can be provoked into combat by a player who moves from one space adjacent to them to another space adjacent to them. Action: You can challenge a Draconum from an adjacent space as your action. Reward: If you defeat the Draconum, discard its token and gain Reputation +2.","assets/icons/reference/draconum-token.png"]
]},

{title:"Defensive abilities",items:[

["Fortified","Only Siege Attacks can be used against this enemy in the Ranged and Siege Attacks phase (no attacks at all if it also defends a fortified site).", "assets/icons/reference/fortified-type.png"],
["Physical Resistance","All physical Attacks (including cards played sideways) are inefficient (halved).", "assets/icons/reference/physical-resistance-type.png"],
["Fire Resistance","All Fire Attacks are inefficient (halved). The enemy ignores any non-Attack effects of red cards or Unit abilities powered by red mana.", "assets/icons/reference/fire-resistance-type.png"],
["Ice Resistance","All Ice Attacks are inefficient (halved). The enemy ignores any non-Attack effects of blue cards or Unit abilities powered by blue mana.", "assets/icons/reference/ice-resistance-type.png"],
["Both Fire and Ice Resistance","Also all Cold Fire Attacks are inefficient (halved).", "assets/icons/reference/fire-and-ice-resistance-type.png"],
["Elusive","An elusive enemy has an increased Armor value. The lower value is used only in the Attack phase, and only if all of the enemy attacks are successfully Blocked. Any Armor modifications apply to both values.", "assets/icons/reference/elusive-type.png"],
["Unfortified","All site fortifications are ignored for such an enemy.", "assets/icons/reference/unfortified-type.png"],
["Arcane Immunity","The enemy is not affected by any non-Attack/Block effects. Effects that directly affect enemy attacks still apply.", "assets/icons/reference/arcane-immunity-type.png"],
["Defend","When you attack an enemy with Defend, it increases the Armor of the first enemy you attack in that combat by its Defend value, until the end of combat. An enemy with Defend may protect itself or another enemy. Each Defend ability can be applied to only one attacked enemy, and you choose which eligible enemy receives it. If the enemy with Defend is defeated before using its ability, ignore that ability.", "assets/icons/reference/defense-type.png"]
]},
{title:"Attack types and combat properties",items:[
["Fire Attack","Only Ice and Cold Fire Blocks are efficient when blocking this attack; other Block types are halved.", "assets/icons/reference/fire-attack-type.png"],
["Ice Attack","Only Fire and Cold Fire Blocks are efficient when blocking this attack; other Block types are halved.", "assets/icons/reference/ice-attack-type.png"],
["Cold Fire Attack","Only Cold Fire Blocks are efficient when blocking this attack; all other Block types are halved.", "assets/icons/reference/cold-fire-attack-type.png"],
["Summon Attack","At the start of the Block phase, draw the enemy token specified by the scenario or faction rules. It replaces the summoning enemy for the Block and Assign Damage phases, then is discarded. If the summoning enemy was defeated in the Ranged and Siege Attack phase, ignore its Summon ability. While the summoned enemy is present, effects cannot target the summoner.", "assets/icons/reference/summon-attack-type.png"],
["Multiple Attacks","Handle each separate attack individually during the Block phase or Assign Damage phase. Effects that prevent an enemy from attacking prevent all of its attacks. An enemy is successfully blocked only if all of its attacks are blocked.", "assets/icons/reference/multiple-attack.png"],
["Psychic Attack","Apocalypse Dragon attack type. A Psychic Attack is neither physical nor elemental and cannot benefit from an enemy's offensive abilities. Only Psychic Block is efficient; all other Block types are halved. Influence may be spent as Psychic Block, and Influence from the same source may be used against different Psychic Attacks. When assigning Psychic damage to a Unit, use the Unit's level as its Armor; use the Hero's normal Armor for damage assigned to the Hero.","assets/icons/reference/pyschic-icon.png"],
]},
{title:"Offensive abilities",items:[





["Swift","To block this enemy, you need twice as much Block as its Attack value.", "assets/icons/reference/swift-type.png"],
["Brutal","If unblocked, it deals twice as much damage as its Attack value.", "assets/icons/reference/brutal-type.png"],
["Poison","If a Unit gets wounded because of an attack from an enemy with Poison, it is given two Wound cards instead of one. For each Wound a Hero takes into his hand from a Poisonous attack, he also puts one Wound into his discard pile.", "assets/icons/reference/poison-type.png"],
["Paralyze","If a Unit gets wounded because of an attack from an enemy with Paralyze, it is immediately destroyed (removed from the game). If a Hero takes one or more Wounds into his hand from a Paralyzing attack, he must immediately discard any non-Wound cards from his hand.", "assets/icons/reference/paralyse-type.png"],
["Assassination","Damage from this attack cannot be assigned to Units; if unblocked, it has to be all assigned to the hero.", "assets/icons/reference/assassin-type.png"],
["Cumbersome","In the Block phase, you may spend Move points; for each Move point spent, the attack is reduced by 1 for the rest of the turn. An attack reduced to 0 is considered successfully blocked.", "assets/icons/reference/cumbersom-type.png"],
["Vampiric","An enemy with the Vampiric ability has its Armor value increased by 1, for the rest of the combat, for each Unit its attacks wound and for each Wound its attacks cause to be added to a player’s hand.", "assets/icons/reference/vampiric-type.png"]
]},
{title:"Unit resistance",items:[
["Physical Resistance","Makes the Unit less vulnerable to physical Attacks of enemies and physical Attacks of an opponent.", "assets/icons/reference/physical-resistance.png"],
["Fire Resistance","Makes the Unit less vulnerable to Fire Attacks of enemies and Fire Attacks of an opponent. It also ignores non-Attack effects of opponents’ red cards or Unit abilities powered by red mana.", "assets/icons/reference/fire-resistance.png"],
["Ice Resistance","Makes the Unit less vulnerable to Ice Attacks of enemies and Ice Attacks of an opponent. It also ignores non-Attack effects of opponents’ blue cards or Unit abilities powered by blue mana.", "assets/icons/reference/ice-resistance.png"],
["Both Fire and Ice Resistance","Also counts as resistance to Cold Fire Attacks of enemies and Cold Fire Attacks of an opponent.", "assets/icons/reference/fire-and-ice-resistance.png"],

["Combat with enemies","If a Unit is assigned damage from an attack it resists, first reduce the damage by its Armor without giving it a Wound. If damage remains, give the Unit a Wound and reduce the remaining damage by its Armor again. A Unit may be assigned damage only once during a Combat Phase, even if resistance prevents it from taking a Wound."],
]},

{title:"Enemy movement traits",items:[
["Ambush","An Ambusher can attack your Hero from up to two spaces away when your movement meets the Ambush conditions: move directly from a space within two spaces of the enemy to another space within two spaces of it, ending adjacent or with a clear revealed space between you (no mountains or lakes). With Lost Legion, the route may not cross a Wall. Challenging an Ambusher as your Action still requires adjacency. Movement effects that do not provoke Rampaging Enemies also do not trigger Ambush."],
["Pursuit","A pursuing enemy follows the Hero assigned by the scenario. When that Hero ends their Movement phase, move each pursuing token one space toward the closest eligible revealed space, following the expansion's movement restrictions. If a pursuing enemy was already adjacent and can attack, it does not move; the Hero fights it as their Action. Multiple pursuing enemies that can attack join the same combat. Pursuing enemies are Rampaging Enemies: they cannot be entered, can be challenged from an adjacent space, and may join an assault as provoked enemies. They cannot attack a Hero in a fortified location they are not assaulting or a location where Interaction is possible. Unresolved pursuit movement and attack timing is scenario-dependent; follow the scenario instructions."]
]},
{title:"Cities",items:[
["Blue City","Level 1: Grey ×1, Purple ×1 Level 2: Purple ×2 Level 3: Purple ×1, White ×1 Level 4: Grey ×1, Purple ×1, White ×1 Level 5: Purple ×2, White ×1 Level 6: Purple ×1, White ×2 Level 7: Grey ×1, Purple ×2, White ×1 Level 8: Purple ×2, White ×2 Level 9: Purple ×1, White ×3 Level 10: Grey ×1, Purple ×2, White ×2 Level 11: Purple ×2, White ×3","assets/icons/reference/blue-city.png",null,{defender:"Defenders with Ice or Fire Attacks get +2 Attack; defenders with Cold Fire Attacks get +1 Attack.",interaction:"Buy Spells for 7 Influence plus one mana matching the Spell’s colour. Put the Spell on top of your Deed deck and replenish the offer.",interactionShort:"Spells · 7 Influence + matching mana"}],
["White City","Level 1: White ×1 Level 2: Grey ×1, White ×1 Level 3: White ×2 Level 4: Grey ×2, White ×1 Level 5: Grey ×1, White ×2 Level 6: Grey ×3, White ×1 Level 7: Grey ×2, White ×2 Level 8: Grey ×1, White ×3 Level 9: Grey ×3, White ×2 Level 10: Grey ×2, White ×3 Level 11: Grey ×1, White ×4","assets/icons/reference/white-city.png",null,{defender:"All defenders get +1 Armor.",interaction:"Recruit any Unit from the Unit offer at its normal cost, regardless of its recruitment icons. You may also add an Elite (gold) Unit to the Unit offer for 2 Influence.",interactionShort:"Any Unit · add Elite Unit for 2 Influence"}],
["Green City","Level 1: Grey ×1, Tan ×1 Level 2: Tan ×2 Level 3: Grey ×2, Tan ×1 Level 4: Grey ×2, Tan ×1, White ×1 Level 5: Tan ×2, White ×1 Level 6: Grey ×2, Tan ×1, White ×1 Level 7: Grey ×1, Tan ×2, White ×1 Level 8: Tan ×2, White ×2 Level 9: Grey ×1, Tan ×3, White ×1 Level 10: Grey ×1, Tan ×2, White ×2 Level 11: Tan ×2, White ×3","assets/icons/reference/green-city.png",null,{defender:"Defenders with Physical Attacks gain Poison. Elemental attacks do not gain Poison from the city.",interaction:"Buy an Advanced Action from the Advanced Action offer for 6 Influence (replenish the offer), or take the top card of the Advanced Action deck unseen for 6 Influence.",interactionShort:"Advanced Action · 6 Influence"}],
["Red City","Level 1: White ×1 Level 2: Tan ×1, Purple ×1 Level 3: Tan ×1, White ×1 Level 4: Tan ×1, Purple ×2 Level 5: Tan ×1, Purple ×1, White ×1 Level 6: Tan ×2, Purple ×2 Level 7: Tan ×2, Purple ×2, White ×1 Level 8: Tan ×1, Purple ×1, White ×2 Level 9: Tan ×2, Purple ×2, White ×1 Level 10: Tan ×2, Purple ×1, White ×2 Level 11: Tan ×1, Purple ×1, White ×3","assets/icons/reference/red-city.png",null,{defender:"Defenders with Physical Attacks gain Brutal. Elemental attacks do not gain Brutal from the city.",interaction:"Buy Artifacts for 12 Influence each. At End of Turn, draw one more Artifact than you purchased and choose one to discard; put the Artifacts you keep on top of your Deed deck.",interactionShort:"Artifacts · 12 Influence"}]]},
{title:"Apocalypse Dragon · Faction tokens",items:[
["Aura Gauntlet","Choose a basic mana color shown on a die in the Source and gain the benefit: Blue: Block 2, Green: Heal 1, Red: Attack 2, White: Influence 2."],
["Binding Contract","Get a discount of 2 towards the cost of recruiting one Unit. You may discard one card or mana crystal to increase the discount to 4."],
["Mask of Impersonation","When you are about to lose Reputation, reduce the Reputation loss by 1 and you may give another player Reputation -1."],
["Helm of Mind Shielding","Psychic Block 2. This turn, your Block (but not your Units’) is Psychic Block in addition to its other type(s)."],
["Scroll of Seeking","If you are interacting at an inhabited site, you may recruit one Unit as if at any site. If you are not at an inhabited site, as your action this turn you may interact to recruit one Unit as if at a village."],
["Tome of Trading","On your turn, when not in combat, you may swap an Advanced Action or Spell in your hand with one of the same color in the corresponding offer."],
["Cloak of the Martyr","Choose one Unit. It may be assigned damage during combat this turn even if it is Wounded or has already been assigned damage once during this combat. After assigning damage to it, destroy it."],
["Blood Fury Dagger","For each Wound you take from one enemy’s attack(s), get Attack 2 during your Attack phase, to a maximum of 6 Attack."],
["Boots of Charging","Move 2. You must use this to move into a space adjacent to a rampaging enemy and you must fight that enemy this turn. Get Attack 2 in the attack phase which you may only use against that enemy."],
["Ring of Shadows","During the Assign Damage Phase, ignore all Wounds and any additional effects from them from one enemy’s attack(s). Ignore all Fame gained and Reputation gained & lost for the remainder of this combat."],
["Mask of Fear","Reduce one enemy attack by 2. You may not use regular (silver) Units for the remainder of this combat."],
["Blade of Dominance","Spend an amount of Attack. One enemy with total attack(s) equal to or less than this amount does not attack this turn."]
]}
,{title:"Apocalypse Dragon · Against the Apocalypse",items:[
["Against the Apocalypse","Whenever you restore a destroyed site, place the Destroyed Site token into your Inventory.",null,[
["House site","Pay 2 Influence from the same or an adjacent map space. Reward: Reputation +1."],
["Island site","Pay 2 Influence from the same or an adjacent map space. Reward: Reputation +1."],
["Camp site","Pay 2 Influence from the same or an adjacent map space. Reward: Reputation +1."],
["Keep","Pay 4 Block. Mark the keep with a Shield token. You now own that keep. Fame +1."],
["Mage Tower","Pay 2 Block and 1 mana of the same color as a Spell in the Spell offer. Mark the Mage Tower with a Shield token. Fame +1."],
["Mana source","Pay a basic color of mana. Gain a crystal of the same color."],
["Apocalypse-possessed rampaging enemy","Defeat the enemy. Place 1 or 2 Destroyed Site tokens into your Inventory."],
["Mine","Pay 2 Attack and 2 Influence. Gain a crystal of the color that the mine produces."],
["Final site (tower-shaped icon)","Pay 2 Block and 2 Influence. Add an Advanced Action to the Unit offer, then gain an Advanced Action from the Unit offer."]
]]]
}
,{title:"Apocalypse Dragon · Four Horsemen",items:[
["Horseman — War","Sites: A — Rampaging Enemies (Marauding Orcs, Draconum); B — Keep, Mage Tower, Crystal Mine; C — Village, Monastery, Oasis, Refugee Camp (Lost Legion).",null,[
["Level 1","Attack 4 (flaming skull symbol); Armor 4; Fame 4+."],
["Level 2","Attack 5 (flaming skull symbol); Armor 5; Fame 5+."],
["Level 3","Attack 6 (flaming skull symbol); Armor 6; Fame 6+."],
["Level 4","Attack 7 (flaming skull symbol); Armor 7; Fame 7+."],
["Level 5","Attack 8 (flaming skull symbol); Armor 8; Fame 8+."],
["Level 6","Attack 9 (flaming skull symbol); Armor 9; Fame 9+."]]],
["Horseman — Death","Sites: A — Keep, Mage Tower, Crystal Mine; B — Rampaging Enemies (Marauding Orcs, Draconum); C — Village, Monastery, Oasis, Refugee Camp (Lost Legion).",null,[
["Level 1","Attack 4 (blue attack symbol); Armor 4; Fame 4+."],
["Level 2","Attack 4 (blue attack symbol); Armor 6; Fame 5+."],
["Level 3","Attack 5 (blue attack symbol); Armor 7; Fame 6+."],
["Level 4","Attack 6 (blue attack symbol); Armor 8; Fame 7+."],
["Level 5","Attack 6 (blue attack symbol); Armor 10; Fame 8+."],
["Level 6","Attack 7 (blue attack symbol); Armor 11; Fame 9+."]]],
["Horseman — Famine","Sites: A — Village, Monastery, Oasis, Refugee Camp (Lost Legion); B — Keep, Mage Tower, Crystal Mine; C — Rampaging Enemies (Marauding Orcs, Draconum).",null,[
["Level 1","Attack 6 (ranged attack symbol); Armor 6; Fame 4+."],
["Level 2","Attack 7 (ranged attack symbol); Armor 7; Fame 5+."],
["Level 3","Attack 8 (ranged attack symbol); Armor 8; Fame 6+."],
["Level 4","Attack 9 (ranged attack symbol); Armor 9; Fame 7+."],
["Level 5","Attack 10 (ranged attack symbol); Armor 10; Fame 8+."],
["Level 6","Attack 11 (ranged attack symbol); Armor 11; Fame 9+."]]],
["Horseman — Pestilence","Sites: A — Keep, Mage Tower, Crystal Mine; B — Village, Monastery, Oasis, Refugee Camp (Lost Legion); C — Rampaging Enemies (Marauding Orcs, Draconum).",null,[
["Level 1","Attack 5 (green droplet symbol); Armor 5; Fame 4+."],
["Level 2","Attack 5 (green droplet symbol); Armor 7; Fame 5+."],
["Level 3","Attack 6 (green droplet symbol); Armor 8; Fame 6+."],
["Level 4","Attack 7 (green droplet symbol); Armor 9; Fame 7+."],
["Level 5","Attack 8 (green droplet symbol); Armor 10; Fame 8+."],
["Level 6","Attack 9 (green droplet symbol); Armor 11; Fame 9+."]]]
]}
,{title:"Quest reference",items:[
["Quest types","Simple: No Shield token; only 1 step. Personal: Use one player’s Shield token to mark their progress. Independent: Use one or more players’ Shield tokens to mark their progress. Collective: Use one neutral Shield token to mark collective progress.",null,[
["Simple quest","No Shield token is used. The quest has only one step."],
["Personal quest","One player’s Shield token marks that player’s progress."],
["Independent quest","One or more players’ Shield tokens mark their progress."],
["Collective quest","One neutral Shield token marks the group’s collective progress."],
["Achievement bonuses — The Greatest Quester","The overview card shows a checkmark worth +1 and a trophy bonus of +3, followed by +1 increments. The card does not explain the precise ranking/tie procedure."]
]],
["Quest rules","At the start of your turn, if the Quest offer contains fewer Quest cards than the number of actual players plus 2 (or 4 in a solo game), reveal a Quest card and place it face up in the leftmost space in the Quest offer.",null,[
["Complete a step","Gain 1 checkmark. Place or move a Shield token on the Quest card. Move the Quest card to the leftmost space in the Quest offer."],
["Complete a quest","Keep or discard the Quest card and any Quest markers."],
["Abandon a personal quest","Lose 1 Reputation. Replace your Shield token with a neutral Shield token. Move the Quest card to the leftmost space in the Quest offer."],
["Continue an abandoned personal quest","You may do this only if you have no personal quest. Replace the neutral Shield token with your Shield token."],
["Fail a quest","Lose 1 Reputation. Keep or discard the Quest card and any Quest markers."]
]]
]}
];