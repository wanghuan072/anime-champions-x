import { acquisition, type Champion } from '@/lib/data/champion-details';

import { championsSeo } from '@/seo/champions';
import { tierListSeo } from '@/seo/tier-list';

export const homeTdk = {
  title: 'Anime Champions X — Codes, Champions, Wiki & Guides',
  description: 'Find reported Anime Champions X codes, compare champions and banner odds, and follow Roblox quest guides from Blue Planet to Curse City.',
};
export const pageTdk: Record<string, { title: string; description: string }> = {
  champions: championsSeo,
  'tier-list': tierListSeo,
  wiki: { title: 'Anime Champions X Wiki — Banners, Traits & Items', description: 'Check Anime Champions X banner odds, traits, items and evolution recipes. Compare elements and classes before you build your next team.' },
  tools: { title: 'Anime Champions X Tools: Summon, Traits & Teams', description: 'Calculate summon and pity budgets, plan trait rerolls, and compare champion matchups with three Anime Champions X tools.' },
  updates: { title: 'Anime Champions X Updates & Patch Timeline', description: 'Follow dated Anime Champions X patch reports and site updates, including changes to Gem drops, summons and traits.' },
  codes: { title: 'Anime Champions X Codes: Rewards & How to Redeem', description: 'Copy reported Anime Champions X codes, check rewards, status and source review dates, and learn where to redeem codes in Roblox.' },
  guides: { title: 'Anime Champions X Guides: Beginner Route & Gem Farming', description: 'Follow the Anime Champions X beginner route through four worlds, or compare Gem farming methods and plan your next summon budget.' },
  'wiki/worlds': { title: 'Anime Champions X Worlds & Quest Routes', description: 'Find the four Anime Champions X worlds, from Blue Planet to Curse City, with links to map pieces, Old Pact and Binding Seals quest guidance.' },
  'wiki/bosses': { title: 'Anime Champions X World Bosses & Encounters', description: 'Find the documented Alien General and Marine Captain encounters and prepare a team for world boss objectives.' },
  'wiki/raids': { title: 'Anime Champions X Raids: Curse King & Stage Cards', description: 'Read about Curse King, raid supplies, and the Antidote, Elemental Fury and Showdown cards seen in gameplay footage.' },
  'wiki/gamepasses': { title: 'Anime Champions X Gamepasses & Voucher Exchanges', description: 'Browse reported launch prices for Anime Champions X passes and learn where to confirm current Roblox Store prices and voucher exchanges.' },
  'wiki/summoning': { title: 'Anime Champions X Banners, Pull Rates & Pity', description: 'Compare four Anime Champions X summon banners, their champion pools, base pull rates and Legendary, Mythic and Cosmic pity thresholds.' },
  'wiki/traits': { title: 'Anime Champions X Traits: Effects & Reroll Odds', description: 'See 36 Anime Champions X traits grouped by rarity, with effects, eligibility requirements and version 50 reroll odds.' },
  'wiki/evolution': { title: 'Anime Champions X Evolution & Ascension Recipes', description: 'Look up evolution paths for Ki Warrior, Young Assassin and Untouchable Sorcerer, including material and Gold costs.' },
  'wiki/items': { title: 'Anime Champions X Items: Materials, Boosters & Rewards', description: 'Browse Anime Champions X items by category, including Gem and Trait Token uses, raid supplies, quest rewards and evolution materials.' },
  'wiki/elements-and-classes': { title: 'Anime Champions X Elements, Classes & Matchups', description: 'Compare element advantages and class multipliers for attack, ability power, health and movement, with links to matching champions.' },
  'editorial-policy': { title: 'Anime Champions X Editorial Policy', description: 'Read how this fan resource labels gameplay claims, checks sources, and handles unknown stats and ranking evidence.' },
  'data-sources': { title: 'Anime Champions X Data Sources', description: 'Find the sources behind player statistics, champion records, community code reports and the versioned game reference.' },
};

export function championSnippet(unit: Champion) {
  if (!unit.role || !unit.element) return {
    title: unit.name + ' in Anime Champions X: Preview Record',
    description: 'Read the historical preview record for ' + unit.name + ' in Anime Champions X, including the source and which details remain unconfirmed.',
  };
  const { pools, rate, recipe } = acquisition(unit);
  const obtain = recipe ? 'Evolves from ' + recipe.from + ' with ' + recipe.materials + '.' :
    pools.length && rate !== undefined ? 'Found on ' + (pools.length === 4 ? 'all four banners' : pools.join(' and ') + ' banner' + (pools.length > 1 ? 's' : '')) + ' at ' + rate + '% base odds per pull.' : '';
  const title = unit.name + ' in Anime Champions X: ' + (recipe ? 'Evolution Requirements' : pools.length ? 'Banner & Passive' : 'Class & Passive');
  const description = [unit.name + ' is a ' + unit.rarity + ' ' + unit.element + ' ' + unit.role + '.', unit.passive ? 'Passive: ' + unit.passive + '.' : '', obtain].filter(Boolean).join(' ');
  return { title, description };
}
