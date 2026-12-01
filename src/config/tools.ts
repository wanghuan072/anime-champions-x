export const toolPages = {
  'summon-calculator': {
    name: 'Summon & Pity Calculator',
    description: 'Check a champion’s base pull odds, turn a Gem budget into pulls, and estimate what you need to reach rarity pity.',
    steps: [
      'Choose the banner and the champion you want. Check the banner list if you are unsure where the champion appears.',
      'Enter planned pulls, or enter your Gem budget and the price per pull shown in the current game.',
      'For Legendary, Mythic or Cosmic targets, enter the current counter for that rarity. Compare the remaining pulls and Gem gap with your budget.',
    ],
    example: 'At 50 Gems per pull, 5,000 Gems buy 100 pulls. A Mythic counter at 350 out of 400 is 50 pulls from the threshold, or 2,500 Gems at that example price.',
    value: 'Uses the version 50 banner roster so you can select a real target and compare options without entering the published base odds by hand. You supply the live price, so the budget can reflect your banner.',
    limits: 'Cumulative odds estimate independent base-rate pulls. Luck, discounts and pity are excluded from that probability. The pity calculation measures distance to a rarity threshold. Drawing that rarity early can reset its counter, and a specific champion is not guaranteed.',
    links: [['Banner pools and pity rules','/wiki/summoning'],['Champion roster','/champions'],['Gem farming and time to target','/guides/gem-farming#farming-calculator']],
  },
  'trait-calculator': {
    name: 'Trait Reroll Calculator',
    description: 'Find eligible traits, estimate your chance of rolling a target, and compare token budgets for a 50% or 90% chance.',
    steps: [
      'Check the champion’s class and combat style in game. Enable Mage, Support or Melee only when the champion meets that requirement.',
      'Select a target trait. Traits that require an eligibility option appear when that option is selected.',
      'Enter how many Trait Tokens you plan to spend, then compare the chance within that budget with the 50% and 90% estimates.',
    ],
    example: 'With no restricted traits enabled, Boxer shares Mythic weight with five other eligible traits. The base chance is about 0.167% per reroll, so even 100 tokens give only about a 15.4% chance.',
    value: 'Recalculates the eligible pool whenever you change class or fighting style. That matters because a locked trait changes how many traits share the same rarity weight.',
    limits: 'Uses the version 50 weights, one token per standard reroll and independent attempts. A 90% target still leaves a 10% chance of missing. Check the live Trait Chances panel for later changes.',
    links: [['Trait effects and eligibility','/wiki/traits'],['Element and class reference','/wiki/elements-and-classes'],['Trait Tokens and other items','/wiki/items'],['Plan your team','/tools/team-builder']],
  },
  'team-builder': {
    name: 'Team Builder',
    description: 'Compare champions side by side, check class coverage and elemental matchups, and estimate basic-attack DPS from your own measurements.',
    steps: [
      'Select two champions to compare, or add the rest of your squad. Custom names are supported for units outside the roster.',
      'Choose the enemy element to see who hits with an advantage and who faces an incoming advantage.',
      'Enter neutral damage per basic attack and time between attacks. Compare each row and the squad totals, then save the setup locally if you want to test it again.',
    ],
    example: 'A Water champion dealing 120 neutral damage every 1.5 seconds has 80 base DPS. Against Fire, the documented 2× outgoing advantage gives a modeled 160 basic-attack DPS.',
    value: 'Combines champion comparison, role coverage and DPS in one worksheet. You can see whether a change solves a missing frontline role, an elemental matchup or a basic damage gap.',
    limits: 'The estimate uses entered basic damage and attack intervals. It does not model abilities, critical hits, crowd control, enemy mitigation, or time spent moving. Class multipliers are displayed for reference because entered damage can already include them.',
    links: [['Browse champions','/champions'],['Element and class multipliers','/wiki/elements-and-classes'],['Build a personal tier list','/tier-list'],['Check reroll odds','/tools/trait-calculator']],
  },
} as const;

export type ToolSlug = keyof typeof toolPages;
export const tools = Object.keys(toolPages) as ToolSlug[];
