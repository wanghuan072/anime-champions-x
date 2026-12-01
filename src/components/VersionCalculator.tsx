"use client";

import { useState } from 'react';
import { bannerUnits, banners, chanceAfter, odds, pity, reference, traits, weights, type Banner } from '@/lib/data/version-50';

export default function VersionCalculator({ summon }: { summon: boolean }) {
  const [banner, setBanner] = useState<Banner>('First King');
  const [target, setTarget] = useState('');
  const [attempts, setAttempts] = useState('100');
  const [budget, setBudget] = useState('');
  const [cost, setCost] = useState('');
  const [counter, setCounter] = useState('0');
  const [mage, setMage] = useState(false);
  const [support, setSupport] = useState(false);
  const [melee, setMelee] = useState(false);

  const champions = bannerUnits(banner);
  const eligible = traits.filter(trait => !trait.requirement ||
    (trait.requirement === 'Mage' && mage) ||
    (trait.requirement === 'Support' && support) ||
    (trait.requirement === 'Melee' && melee));
  const champion = champions.find(unit => unit.name === target) ?? champions[0];
  const trait = eligible.find(entry => entry.name === target) ?? eligible[0];
  const rarity = champion.rarity as keyof typeof odds;
  const traitRarity = trait.rarity as keyof typeof weights;
  const totalWeight = Object.values(weights).reduce((sum, weight) => sum + weight, 0);
  const probability = summon ? odds[rarity] / 100 :
    weights[traitRarity] / totalWeight / eligible.filter(entry => entry.rarity === traitRarity).length;
  const price = Number(cost);
  const hasPrice = cost !== '' && Number.isFinite(price) && price > 0;
  const gemBudget = Number(budget);
  const hasBudget = summon && budget !== '' && Number.isFinite(gemBudget) && gemBudget >= 0;
  const budgetPulls = hasBudget && hasPrice ? Math.floor(gemBudget / price) : null;
  const count = budgetPulls ?? Math.max(0, Math.floor(Number(attempts) || 0));
  const threshold = pity[rarity as keyof typeof pity];
  const remaining = threshold ? threshold - Math.min(threshold - 1, Math.max(0, Math.floor(Number(counter) || 0))) : null;
  const chance = chanceAfter(probability, count);
  const tokensFor = (targetChance: number) => Math.ceil(Math.log1p(-targetChance) / Math.log1p(-probability));

  return <div className="panel calculator">
    <h2>{summon ? 'Choose a banner and champion' : 'Build your eligible trait pool'}</h2>
    <p>Version 50 snapshot, November 28, 2026. <a href={reference + (summon ? '/banners' : '/traits')}>Game.Guide source ↗</a></p>
    {summon ? <label>Banner <select value={banner} onChange={event => {
      setBanner(event.target.value as Banner);
      setTarget('');
      setCounter('0');
    }}>{Object.keys(banners).map(name => <option key={name}>{name}</option>)}</select></label> :
      <fieldset><legend>In-game eligibility</legend>
        <label><input type="checkbox" checked={mage} onChange={event => setMage(event.target.checked)}/> Mage</label>
        <label><input type="checkbox" checked={support} onChange={event => setSupport(event.target.checked)}/> Support</label>
        <label><input type="checkbox" checked={melee} onChange={event => setMelee(event.target.checked)}/> Melee</label>
      </fieldset>}
    <label>Target <select value={summon ? champion.name : trait.name} onChange={event => { setTarget(event.target.value); setCounter('0'); }}>
      {(summon ? champions : eligible).map(entry => <option key={entry.name} value={entry.name}>{entry.name} ({entry.rarity})</option>)}
    </select></label>
    <label>{summon ? 'Pulls' : 'Tokens to spend'} <input type="number" min="0" step="1" value={attempts} disabled={budgetPulls !== null} onChange={event => setAttempts(event.target.value)}/></label>
    {summon && <label>Gem budget (optional, overrides planned pulls) <input type="number" min="0" value={budget} onChange={event => setBudget(event.target.value)}/></label>}
    {summon && <label>Gems per pull (from your banner) <input type="number" min="0" value={cost} onChange={event => setCost(event.target.value)}/></label>}
    {summon && threshold && <label>{rarity} pity counter <input type="number" min="0" max={threshold - 1} value={counter} onChange={event => setCounter(event.target.value)}/></label>}
    {!summon && <p>{trait.effect} Eligible pool: {eligible.length} traits. One token per reroll.</p>}
    <output aria-live="polite">{(probability * 100).toPrecision(3)}% per attempt · {(chance * 100).toFixed(2)}% in {count.toLocaleString()} attempts
      {summon && hasPrice && <><br/>{(count * price).toLocaleString()} Gems for {count.toLocaleString()} pulls</>}
      {summon && remaining !== null && <><br/>{remaining.toLocaleString()} pulls to the {rarity} pity threshold from this counter.
        {hasPrice && <><br/>{(remaining * price).toLocaleString()} Gems to reach that threshold at this price.</>}
        {budgetPulls !== null && <><br/>{Math.max(0, remaining * price - gemBudget).toLocaleString()} additional Gems needed.</>}
      </>}
      {!summon && <><br/>{tokensFor(0.5).toLocaleString()} tokens for 50% · {tokensFor(0.9).toLocaleString()} tokens for 90%</>}
    </output>
    <p>The chance estimate uses independent draws with base rates. {summon ? 'Luck and pity are excluded from the probability model. Pity targets a rarity, and its counter can reset when that rarity is drawn.' : 'Traits split their rarity weight across the eligible members of that rarity.'}</p>
  </div>;
}
