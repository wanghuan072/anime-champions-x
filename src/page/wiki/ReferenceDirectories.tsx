import EntityImage from '@/components/EntityImage';
import { units } from '@/lib/data/units';
import { banners, bannerUnits, odds, pity, traits, weights, type Banner } from '@/lib/data/version-50';
import styles from '@/style/page/wiki/topic.module.css';

const worlds: Record<Banner, string> = {
  'First King': 'Blue Planet', 'Fire Devil': 'Pirate Town',
  'Wood Sage': 'Land of Ninjas', 'Solo Hunter': 'Curse City',
};
const rarityOdds: Record<string, [number, number?]> = {
  Cosmic: [0.005, 0.013], Mythic: [0.25, 0.40], Legendary: [4.03, 4.40],
  Epic: [25.2], Rare: [70.5],
};
const weightSum = Object.values(weights).reduce((sum, weight) => sum + weight, 0);

export function BannerDirectory() {
  return <>
    <p>Version 50 base rates, before luck. Pity targets a rarity and does not guarantee a specific champion.</p>
    <nav className={styles.directoryLinks} aria-label="Banner pools">
      {(Object.keys(banners) as Banner[]).map(name => <a key={name} href={'#'+name.toLowerCase().replaceAll(' ','-')}>{worlds[name]}</a>)}
    </nav>
    {(Object.keys(banners) as Banner[]).map(name => {
      const headliner = units.find(unit => unit.name === name)!;
      return <section className={styles.bannerTable} key={name} id={headliner.slug}>
        <header><EntityImage group="champions" name={name} slug={headliner.slug}/><div><small>{worlds[name]}</small><h3>{name} banner</h3></div></header>
        <div className="tableWrap"><table>
          <thead><tr><th scope="col">Champion</th><th scope="col">Per pull</th><th scope="col">Rarity per pull</th><th scope="col">Rarity with pity</th></tr></thead>
          <tbody>{bannerUnits(name).map(unit => {
            const rarity = unit.rarity as keyof typeof odds;
            const [baseRate, pityRate] = rarityOdds[rarity];
            const threshold = pity[rarity as keyof typeof pity];
            return <tr key={unit.slug}>
              <th scope="row"><a className={styles.inlineImage} href={'/champions/'+unit.slug}>
                <EntityImage group="champions" name={unit.name} slug={unit.slug}/>
                <span>{unit.name}<small>{unit.rarity} · {unit.role}</small></span>
              </a></th>
              <td>{odds[rarity]}%</td><td>{baseRate}%</td><td>{pityRate === undefined ? '—' : <>{pityRate.toFixed(3).replace(/0$/, '')}%<small>{threshold.toLocaleString()} pulls</small></>}</td>
            </tr>;
          })}</tbody>
        </table></div>
      </section>;
    })}
    <a href="/tools/summon-calculator">Calculate summon odds →</a>
  </>;
}

export function TraitDirectory() {
  return <>
    <p>Displayed chances use a champion with no class-locked traits in its pool. A different eligible pool changes the per-trait chance.</p>
    {['Cosmic','Mythic','Legendary','Epic','Rare'].map(rarity => {
      const entries = traits.filter(trait => trait.rarity === rarity);
      const weight = weights[rarity as keyof typeof weights];
      const chance = weight / weightSum / entries.filter(trait=>!trait.requirement).length * 100;
      return <section key={rarity}>
        <h3>{rarity} <small>· {entries.length} traits · weight {weight}</small></h3>
        <ul className={styles.grid}>{entries.map(trait => <li className={styles.referenceRow} key={trait.name}>
          <EntityImage group="traits" name={trait.name}/>
          <div><strong>{trait.name}</strong><p>{trait.effect}</p></div>
          <small>{trait.requirement ? 'Requires '+trait.requirement : chance.toFixed(2)+'% per reroll'}</small>
        </li>)}</ul>
      </section>;
    })}
    <p>Champion and Lightspeed were mentioned in later patch coverage. Their effects and odds are outside this version 50 reference.</p>
    <a href="/tools/trait-calculator">Calculate trait reroll odds →</a>
  </>;
}
