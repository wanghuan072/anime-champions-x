import { banners, evolutions, odds } from '@/lib/data/version-50';
import type { units } from '@/lib/data/units';

export type Champion = typeof units[number];
export const rarityScale = { Cosmic: 3.5, Mythic: 2.75, Legendary: 2, Epic: 1.5, Rare: 1 };
export function acquisition(unit: Champion) {
  const pools = Object.entries(banners).filter(([, names]) => names.includes(unit.name)).map(([name]) => name);
  return {
    pools,
    rate: pools.length ? odds[unit.rarity as keyof typeof odds] : undefined,
    recipe: evolutions.find(entry => entry.to === unit.name),
  };
}
