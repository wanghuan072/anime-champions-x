import EntityImage from '@/components/EntityImage';
import items from '@/data/wiki/items.json';
import { units } from '@/lib/data/units';
import { advantages, advantageMultiplier, classes, combatSource } from '@/lib/data/combat';
import styles from '@/style/page/wiki/topic.module.css';

const classSummary: Record<keyof typeof classes, string> = {
  Vanguard: 'Frontline protection and crowd control.',
  Slayer: 'Close-range attackers that can withstand some retaliation.',
  Marksman: 'Sustained ranged damage with lower health.',
  Mage: 'Ability-focused burst damage.',
  Support: 'Healing and team buffs.',
};
const statLabels = {attack:'Basic attack', ability:'Ability power', health:'Health', speed:'Move speed'};

function Element({name}: {name: string}) {
  return <span className={styles.element}>{name !== 'Normal' && <EntityImage group="elements" name={name}/>} {name}</span>;
}

export default function MechanicsTables({ topic }: { topic: string }) {
  if (topic === 'items') return <>
    <nav className={styles.directoryLinks} aria-label="Item categories">{Object.keys(items.groups).map(group =>
      <a key={group} href={'#items-'+group.toLowerCase().replaceAll(' ','-')}>{group}</a>
    )}</nav>
    {Object.entries(items.groups).map(([group, entries]) => <section key={group} id={'items-'+group.toLowerCase().replaceAll(' ','-')}>
      <h3>{group} <small>· {Object.keys(entries).length} items</small></h3>
      <ul className={styles.grid}>{Object.entries(entries).map(([name, use]) => <li className={styles.item} key={name}>
        <EntityImage group="items" name={name}/><div><h4>{name}</h4><p>{use}</p></div>
      </li>)}</ul>
    </section>)}
    <p><a href="/wiki/evolution">Evolution recipes →</a> · <a href={items.source}>Game.Guide item reference ↗</a></p>
  </>;
  if (topic !== 'elements-and-classes') return null;
  return <>
    <h3>Element matchups</h3>
    <p>An advantageous attack deals {advantageMultiplier}× damage in the version 50 reference.</p>
    <ul className={styles.grid}>{Object.entries(advantages).map(([element, target]) => <li className={styles.matchup} key={element}>
      <Element name={element}/>{target ? <><span>beats</span><Element name={target}/></> : <span>No elemental advantage</span>}
    </li>)}</ul>
    <h3>Classes and champion rosters</h3>
    <div className={styles.grid}>{Object.entries(classes).map(([role, stats]) => <section className={styles.classCard} key={role}>
      <h4>{role}</h4><p>{classSummary[role as keyof typeof classes]}</p>
      <dl>{Object.entries(stats).map(([stat,value]) => <div key={stat}>
        <dt>{statLabels[stat as keyof typeof statLabels]}</dt><dd>{value}×</dd>
      </div>)}</dl>
      <ul className={styles.classRoster}>{units.filter(unit=>unit.role===role).map(unit=><li key={unit.slug}>
        <a href={'/champions/'+unit.slug}><EntityImage group="champions" name={unit.name} slug={unit.slug}/>
          <span>{unit.name}{unit.element && <small><Element name={unit.element}/></small>}</span>
        </a>
      </li>)}</ul>
    </section>)}</div>
    <p><a href="/tools/team-builder">Plan a team →</a> · <a href={combatSource}>Game.Guide combat reference ↗</a></p>
  </>;
}
