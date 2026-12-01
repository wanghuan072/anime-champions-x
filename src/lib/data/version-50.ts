import { units } from '@/lib/data/units';
import snapshot from '@/data/wiki/version-50.json';

export const { banners, traits, evolutions, pity, odds, weights } = snapshot;
export const reference = 'https://www.game.guide/anime-champions-x';
export type Banner = keyof typeof banners;

export function bannerUnits(banner: Banner) {
  return banners[banner].map(name => units.find(unit => unit.name === name)!);
}

export function chanceAfter(probability: number, attempts: number) {
  if (attempts === 0) return 0;
  return -Math.expm1(attempts * Math.log1p(-probability));
}
