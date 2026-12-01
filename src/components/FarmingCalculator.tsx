"use client";

import { useState } from 'react';

export default function FarmingCalculator() {
  const [gems, setGems] = useState('');
  const [minutes, setMinutes] = useState('');
  const [target, setTarget] = useState('');
  const rate = gems !== '' && Number(gems) >= 0 && Number(minutes) > 0
    ? Number(gems) * 60 / Number(minutes) : null;
  return <section className="panel calculator" id="farming-calculator">
    <h2>Gem farming calculator</h2>
    <p>Enter the total Gems earned and total minutes for a repeatable route. Include travel and waiting time. Add a target to estimate farming time.</p>
    <label>Gems earned <input type="number" min="0" value={gems} onChange={event=>setGems(event.target.value)}/></label>
    <label>Total minutes <input type="number" min="0" step="any" value={minutes} onChange={event=>setMinutes(event.target.value)}/></label>
    <label>Extra Gems needed (optional) <input type="number" min="0" value={target} onChange={event=>setTarget(event.target.value)}/></label>
    <output aria-live="polite">{rate === null ? 'Enter your results to compare the route.' : <>
      {rate.toLocaleString(undefined,{maximumFractionDigits:2})} Gems per hour
      {rate > 0 && target !== '' && Number(target) >= 0 && <><br/>About {(Number(target)*60/rate).toLocaleString(undefined,{maximumFractionDigits:1})} minutes at this rate</>}
    </>}</output>
    <p>Formula: Gems ÷ minutes × 60. For a usable estimate, exclude one-time quest rewards and measure several runs.</p>
    <a href="/tools/summon-calculator">Turn your Gems into pulls →</a>
  </section>;
}
