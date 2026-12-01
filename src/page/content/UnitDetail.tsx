import EntityImage from '@/components/EntityImage';
import { acquisition, rarityScale, type Champion } from '@/lib/data/champion-details';
import { elements, getClass, hasAdvantage } from '@/lib/data/combat';
import { evolutions } from '@/lib/data/version-50';
import { units } from '@/lib/data/units';

export default function UnitDetail({ unit }: { unit: Champion }) {
  const { pools, rate } = acquisition(unit);
  const scaling = rarityScale[unit.rarity as keyof typeof rarityScale];
  const stats = getClass(unit.role);
  const strong = elements.filter(element => hasAdvantage(unit.element ?? '', element));
  const weak = elements.filter(element => hasAdvantage(element, unit.element ?? ''));
  const recipes = evolutions.filter(entry => [entry.from, entry.to].includes(unit.name));
  const related = units.filter(entry=>entry.slug!==unit.slug && (unit.role ? entry.role===unit.role : entry.rarity===unit.rarity)).slice(0,5);
  return <article className="championDetail" data-rarity={unit.rarity}>
    <div className="panel championOverview">
      <EntityImage group="champions" name={unit.name} slug={unit.slug}/>
      <div className="championIdentity"><div className="championTags"><span>{unit.rarity}</span>{unit.role&&<span>{unit.role}</span>}{unit.element&&<span className="elementText" data-element={unit.element}>{unit.element}</span>}</div><h1>{unit.name}</h1><p>{unit.passive ? unit.passive+' · '+(pools.length ? pools.join(', ')+' banner' : 'Champion passive') : unit.description}</p>
        <dl><div><dt>Rarity</dt><dd>{unit.rarity}{scaling && ' · '+scaling+'× base scaling'}</dd></div>
          <div><dt>Class</dt><dd>{unit.role ?? 'Unconfirmed'}</dd></div>
          <div><dt>Element</dt><dd>{unit.element ?? 'Unconfirmed'}</dd></div>
          {strong.length > 0 && <div><dt>Deals 2× damage to</dt><dd>{strong.join(', ')}</dd></div>}
          {weak.length > 0 && <div><dt>Takes 2× damage from</dt><dd>{weak.join(', ')}</dd></div>}
        </dl>
      </div>
    </div>
    {stats && <section className="panel championMultipliers"><h2>Class multipliers</h2>
      <div className="championMetrics">{[
        {label:'Basic attack',value:stats.attack,color:'attack'},
        {label:'Ability power',value:stats.ability,color:'ability'},
        {label:'Health',value:stats.health,color:'health'},
        {label:'Move speed',value:stats.speed,color:'speed'},
      ].map(metric=><div className="championMetric" data-stat={metric.color} key={metric.label}>
        <div><span>{metric.label}</span><strong>×{metric.value}</strong></div>
        <meter aria-label={metric.label} min={0} max={2.5} value={metric.value}/>
      </div>)}</div>
      <a href="/wiki/elements-and-classes">Combat reference →</a>
    </section>}
    <div className="championSections">
      <section className="panel"><h2>Attacks &amp; passive</h2>
        <dl><div><dt>Passive</dt><dd>{unit.passive ?? 'No passive documented'}</dd></div>
          {unit.attack && <div><dt>Basic attack</dt><dd>{unit.attack}</dd></div>}
          {unit.ability && <div><dt>Ability</dt><dd>{unit.ability}</dd></div>}
        </dl>{unit.passiveEffect && <p>{unit.passiveEffect}</p>}
      </section>
      <section className="panel"><h2>How to obtain</h2>
        {pools.length > 0 && <><p>{rate}% per pull before luck and pity</p><ul>{pools.map(pool=><li key={pool}>{pool} banner</li>)}</ul></>}
        {recipes.map(entry=><p key={entry.to}><a href={'/champions/'+entry.from.toLowerCase().replaceAll(' ','-')}>{entry.from}</a> → <a href={'/champions/'+entry.to.toLowerCase().replaceAll(' ','-')}>{entry.to}</a><br/>{entry.materials}</p>)}
        {!pools.length && !recipes.length && <p>Acquisition has not been confirmed.</p>}
        <a href="/tools/summon-calculator">Calculate summon odds →</a>
      </section>
      {Object.keys(unit.stats).length > 0 && <section className="panel"><h2>Preview stats</h2><p>Level 1 values shown in preview footage.</p><dl>{Object.entries(unit.stats).map(([name,value])=><div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl></section>}
    </div>
    {related.length > 0 && <section className="panel championRelated" aria-labelledby="related-champions">
      <div className="championRelatedHeading">
        <div>
          <h2 id="related-champions">Related champions</h2>
          <p>{unit.role ? 'More ' + unit.role + ' champions' : 'Other champions of the same rarity'}</p>
        </div>
        <a href="/champions">View all champions →</a>
      </div>
      <ul>{related.map(entry => <li key={entry.slug}>
        <a href={'/champions/' + entry.slug} data-rarity={entry.rarity}>
          <div className="championRelatedPortrait">
            <EntityImage group="champions" name={entry.name} slug={entry.slug}/>
          </div>
          <div className="championRelatedInfo">
            <strong>{entry.name}</strong>
            <small>{entry.rarity}{entry.element && <> · <span className="elementText" data-element={entry.element}>{entry.element}</span></>}</small>
          </div>
        </a>
      </li>)}</ul>
      <a className="championRelatedTeam" href="/tools/team-builder">Plan a team →</a>
    </section>}
    <p className="caption">{unit.status} · {unit.updatedAt} · <a href={unit.source}>Source reference ↗</a></p>
  </article>;
}
