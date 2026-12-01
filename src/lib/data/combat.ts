import combat from '@/data/wiki/combat.json';

export const { classes, advantages, advantageMultiplier } = combat;
export const combatSource = combat.source;
export const elements = Object.keys(advantages) as Element[];

type Element = keyof typeof advantages;

export function getClass(role: string | undefined) {
  return Object.entries(classes).find(([name]) => name === role)?.[1];
}

export function hasAdvantage(attacker: string, defender: string) {
  return elements.some(element => element === attacker && advantages[element] === defender);
}
