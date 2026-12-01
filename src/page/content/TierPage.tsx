import TierBoard from '@/components/TierBoard';
import { units } from '@/lib/data/units';
import { reference } from '@/lib/data/version-50';
import '@/style/page/tier-list/board.css';

const examples = [
  { slug: 'water-hashira', use: 'Story and raids · Water frontline', reason: 'Try a Vanguard when your damage dealers are getting interrupted. Water has an outgoing advantage against Fire.' },
  { slug: 'wood-sage', use: 'Sustain · Nature support', reason: 'Try a Support when your squad cannot finish a run reliably. Nature has an outgoing advantage against Spark.' },
  { slug: 'flame-pirate', use: 'Farming · Fire ability damage', reason: 'Compare pack clear times and ability uptime. Flame Eater can spread Burn, and Fire has an outgoing advantage against Nature.' },
  { slug: 'first-king', use: 'Boss phases · Light ranged damage', reason: 'Try a Marksman if melee champions spend too much time moving. Light and Dark have a mutual advantage.' },
];

export default function TierPage() {
  return <div className="editorialLayout">
    <article>
      <h2 id="champions-by-scenario">Which champions fit your next fight?</h2>
      <p>These role and element suggestions use the version 50 roster. Use them as candidates for your own tests before assigning tiers.</p>
      <div className="tableWrap"><table>
        <thead><tr><th scope="col">Champion</th><th scope="col">Role to test</th><th scope="col">What to measure</th></tr></thead>
        <tbody>{examples.map(example => {
          const unit = units.find(entry => entry.slug === example.slug);
          if (!unit) return null;
          return <tr key={unit.slug}>
            <th scope="row"><a href={'/champions/' + unit.slug}>{unit.name}</a><br/><small>{unit.rarity} · {unit.role} · {unit.element}</small></th>
            <td>{example.use}</td><td>{example.reason}</td>
          </tr>;
        })}</tbody>
      </table></div>
      <section id="personal-ranking"><TierBoard/></section>
      <h2>How to rank champions for your account</h2>
      <div className="panel">
        <p>Choose one activity, then compare champions at similar levels, stars and trait investment. Rank the same champion again when you switch from story to a raid boss or a repeatable farming route.</p>
        <dl>
          <div><dt><strong>Story</strong></dt><dd>Track successful clears and whether your team survives between encounters.</dd></div>
          <div><dt><strong>Bosses and raids</strong></dt><dd>Measure clear time and failed attempts with the same enemy element and encounter modifiers.</dd></div>
          <div><dt><strong>Farming</strong></dt><dd>Compare rewards per minute across several runs, including travel and recovery.</dd></div>
        </dl>
        <p>Keep S+ for the strongest results in your chosen activity. Use S and A for reliable alternatives, B for situational picks, and C for champions that contribute less in your current lineup.</p>
      </div>
      <h2>Tier list questions</h2>
      <h3>Does Cosmic rarity automatically mean S+?</h3>
      <p>Rarity affects base stat scaling. Placement also depends on role, element matchup, traits and how the rest of the team is built. Check the <a href="/wiki/elements-and-classes">element and class reference</a> when comparing different encounters.</p>
      <h3>Where are my rankings saved?</h3>
      <p>Select Save locally to keep a board in this browser. Select Load saved to restore it. Rankings reflect your own choices and start with every champion unranked.</p>
      <p><small>Roster reference: <a href={reference + '/champions'}>Game.Guide, game version 50</a>. <a href="/editorial-policy">Editorial policy</a>.</small></p>
    </article>
    <aside className="panel sideIndex">
      <h2>Compare your roster</h2>
      <a href="#personal-ranking">Build your own tier list ↓</a>
      <a href="/champions">All champion profiles →</a>
      <a href="/tools/team-builder#champion-comparison">Compare champion damage →</a>
      <a href="/tools/team-builder">Check team matchups →</a>
      <a href="/wiki/traits">Trait effects and restrictions →</a>
    </aside>
  </div>;
}
