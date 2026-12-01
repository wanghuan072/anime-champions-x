"use client";

import { useState } from 'react';
import { units } from '@/lib/data/units';
import { advantageMultiplier, elements, getClass, hasAdvantage } from '@/lib/data/combat';

type Row = { name: string; damage: string; interval: string };
const emptyRow: Row = { name: '', damage: '', interval: '' };
const roster = units.filter(unit => unit.role && unit.element);
const findChampion = (name: string) => roster.find(unit => unit.name.toLowerCase() === name.trim().toLowerCase());

function baseDps(row: Row) {
  const damage = Number(row.damage);
  const interval = Number(row.interval);
  if (!row.damage.trim() || !Number.isFinite(damage) || !Number.isFinite(interval) || damage < 0 || interval <= 0) return null;
  return damage / interval;
}

export default function TeamTools() {
  const [rows, setRows] = useState<Row[]>([{ ...emptyRow }, { ...emptyRow }]);
  const [message, setMessage] = useState('');
  const [enemy, setEnemy] = useState('');
  const storageKey = 'acx-team-builder';
  const analyzed = rows.map(row => {
    const champion = findChampion(row.name);
    const element = champion?.element ?? '';
    const advantage = hasAdvantage(element, enemy);
    const threat = hasAdvantage(enemy, element);
    const base = baseDps(row);
    return { champion, advantage, threat, base };
  });
  const total = analyzed.reduce((sum, entry) => sum + (entry.base ?? 0), 0);
  const modeled = analyzed.reduce((sum, entry) => {
    if (!entry.champion) return sum;
    return sum + (entry.base ?? 0) * (entry.advantage ? advantageMultiplier : 1);
  }, 0);
  const known = analyzed.filter(entry => entry.champion);
  const roles = known.reduce<Record<string, number>>((counts, entry) => {
    const role = entry.champion!.role!;
    counts[role] = (counts[role] ?? 0) + 1;
    return counts;
  }, {});

  function update(index: number, key: keyof Row, value: string) {
    setRows(current => current.map((row, i) => i === index ? { ...row, [key]: value } : row));
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify({ rows, enemy }));
      setMessage('Saved on this device.');
    } catch {
      setMessage('Storage unavailable.');
    }
  }

  function load() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey) ?? 'null');
      const savedRows = Array.isArray(data) ? data : data?.rows;
      if (!Array.isArray(savedRows) || !savedRows.every(row => row &&
        typeof row.name === 'string' && typeof row.damage === 'string' && typeof row.interval === 'string')) {
        setMessage('No valid saved worksheet.');
        return;
      }
      setRows(savedRows);
      setEnemy(elements.some(element => element === data?.enemy) ? data.enemy : '');
      setMessage('Loaded saved worksheet.');
    } catch {
      setMessage('Unable to load worksheet.');
    }
  }

  return <div className="panel">
    <h2>Your team worksheet</h2>
    <p>Select a version 50 champion or enter a custom name. Use neutral damage per attack from your inventory or measurements.</p>
    <label>Enemy element <select value={enemy} onChange={event => setEnemy(event.target.value)}>
      <option value="">Choose an element</option>
      {elements.map(element => <option key={element}>{element}</option>)}
    </select></label>
    <div className="teamGrid">{rows.map((row, index) => {
      const { champion, advantage, threat, base } = analyzed[index];
      const stats = getClass(champion?.role);
      return <fieldset key={index}>
        <legend>Champion {index + 1}</legend>
        <label>Roster champion <select value={champion?.name ?? ''} onChange={event => update(index, 'name', event.target.value)}>
          <option value="">Custom champion</option>
          {roster.map(unit => <option key={unit.slug} value={unit.name}>{unit.name} · {unit.role} · {unit.element}</option>)}
        </select></label>
        <label>Name <input value={row.name} onChange={event => update(index, 'name', event.target.value)}/></label>
        {champion && stats && <>
          <p><a href={'/champions/' + champion.slug}>{champion.role} · {champion.element} · {champion.rarity} →</a></p>
          <p><small>Class scaling: basic {stats.attack}× · ability {stats.ability}× · HP {stats.health}× · move speed {stats.speed}×</small></p>
          {enemy && <p>{advantage ? 'Outgoing advantage: 2×' : 'No outgoing advantage'}{threat && ' · Enemy has an advantage against this champion'}</p>}
        </>}
        <label>Neutral damage per attack <input type="number" min="0" step="any" value={row.damage} onChange={event => update(index, 'damage', event.target.value)}/></label>
        <label>Attack interval (seconds) <input type="number" min="0.001" step="any" value={row.interval} onChange={event => update(index, 'interval', event.target.value)}/></label>
        <p>Base DPS: {base?.toFixed(2) ?? '—'}</p>
        {enemy && champion && base !== null && <p>Modeled outgoing DPS: {(base * (advantage ? advantageMultiplier : 1)).toFixed(2)}</p>}
        <button onClick={() => setRows(current => current.filter((_, i) => i !== index))}>Remove</button>
      </fieldset>;
    })}</div>
    <button onClick={() => setRows(current => [...current, { ...emptyRow }])}>Add champion</button>{' '}
    <button onClick={save}>Save locally</button>{' '}
    <button onClick={load}>Load saved</button>
    <output aria-live="polite">{message}</output>
    {known.length > 0 && <p>Class coverage: {Object.entries(roles).map(([role, count]) => role + ' ×' + count).join(' · ')}</p>}
    {enemy && known.length > 0 && <p>{known.filter(entry => entry.advantage).length} of {known.length} roster champions have an outgoing advantage.</p>}
    <section id="champion-comparison">
      <h3>Champion comparison &amp; DPS</h3>
      <div className="tableWrap"><table>
        <thead><tr><th scope="col">Champion</th><th scope="col">Class</th><th scope="col">Element</th><th scope="col">Base DPS</th><th scope="col">Matchup DPS</th></tr></thead>
        <tbody>{analyzed.map(({ champion, advantage, base }, index) => {
          const name = rows[index].name.trim();
          if (!name && base === null) return null;
          return <tr key={index}>
            <th scope="row">{champion ? <a href={'/champions/'+champion.slug}>{champion.name}</a> : name || 'Champion '+(index+1)}</th>
            <td>{champion?.role ?? '—'}</td><td>{champion?.element ?? '—'}</td>
            <td>{base?.toFixed(2) ?? '—'}</td>
            <td>{enemy && champion && base !== null ? (base * (advantage ? advantageMultiplier : 1)).toFixed(2) : '—'}</td>
          </tr>;
        })}</tbody>
      </table></div>
      <p>Fill two slots to compare champions side by side. Set an enemy element to include the documented outgoing advantage.</p>
    </section>
    <h3>Total theoretical base DPS: {total.toFixed(2)}</h3>
    {enemy && known.some(entry => entry.base !== null) && <p>Modeled outgoing DPS for roster champions with damage inputs: {modeled.toFixed(2)}</p>}
    <p>Base DPS divides damage by attack interval. The matchup estimate applies the documented outgoing advantage only. Class multipliers are shown for comparison because inventory damage already reflects class scaling.</p>
    <a href="/wiki/elements-and-classes">Version 50 elements and class reference →</a>
  </div>;
}
