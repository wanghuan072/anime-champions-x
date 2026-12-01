"use client";

import { useState } from 'react';
import EntityImage from './EntityImage';
import { base } from '@/config/site';
import { units } from '@/lib/data/units';
import { acquisition, rarityScale } from '@/lib/data/champion-details';

const rarities = [...Object.keys(rarityScale), 'Unknown'];
const alphabeticalUnits = [...units].sort((a, b) => a.name.localeCompare(b.name));
const rosterJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  itemListElement: rarities.flatMap(group => alphabeticalUnits.filter(unit => unit.rarity === group))
    .map(({ name, slug }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      url: new URL('/champions/' + slug, base).href,
    })),
}).replace(/</g, '\\u003c');

export default function UnitBrowser() {
  const [query, setQuery] = useState('');
  const [rarity, setRarity] = useState('');
  const [role, setRole] = useState('');
  const list = alphabeticalUnits.filter(unit =>
    (!rarity || unit.rarity === rarity) && (!role || unit.role === role) &&
    [unit.name, unit.role, unit.element, unit.passive].some(value => value?.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: rosterJsonLd }}/>
    <div className="filters rosterFilters">
      <input aria-label="Search champions" placeholder="Search name, class, element or passive" value={query} onChange={event=>setQuery(event.target.value)}/>
      <select aria-label="Rarity" value={rarity} onChange={event=>setRarity(event.target.value)}>
        <option value="">All rarities</option>{rarities.map(value=><option key={value}>{value}</option>)}
      </select>
      <select aria-label="Class" value={role} onChange={event=>setRole(event.target.value)}>
        <option value="">All classes</option>{['Mage','Marksman','Slayer','Support','Vanguard'].map(value=><option key={value}>{value}</option>)}
      </select>
      <button type="button" onClick={()=>{setQuery('');setRarity('');setRole('')}}>Reset</button>
    </div>
    <p aria-live="polite">{list.length} champions</p>
    {rarities.map(group => {
      const entries = list.filter(unit=>unit.rarity===group);
      const multiplier = rarityScale[group as keyof typeof rarityScale];
      if (!entries.length) return null;
      return <section className="panel rosterGroup" key={group} data-rarity={group}>
        <h2>{group === 'Unknown' ? 'Historical previews' : group}<small>{entries.length} champions{multiplier && ' · '+multiplier+'× base scaling'}</small></h2>
        <ul className="rosterGrid">{entries.map(unit => {
          const { pools, rate, recipe } = acquisition(unit);
          return <li key={unit.slug}><a href={'/champions/'+unit.slug} className="rosterRow">
            <EntityImage group="champions" name={unit.name} slug={unit.slug}/>
            <div className="rosterIdentity"><h3>{unit.name}</h3><small>{unit.role || 'Class unconfirmed'}{unit.element && <> · <span className="elementText" data-element={unit.element}>{unit.element}</span></>}{unit.passive && ' · '+unit.passive}</small><span className="rosterSource">{recipe ? 'Evolves from '+recipe.from : pools.length === 4 ? 'Every banner' : pools.join(', ') || 'Source unconfirmed'}</span></div>
            <div className="rosterObtain">{recipe && <strong>Evolve</strong>}
              {rate !== undefined && <strong>{rate}% <small>per pull</small></strong>}</div>
          </a></li>;
        })}</ul>
      </section>;
    })}
    {!list.length && <p>No champions match these filters.</p>}
  </>;
}
