import Image from 'next/image';
import { ArrowUpRight, BookOpen, Coins, Dices, FlaskConical, Gem, Map, Shield, Sparkles, Swords, Ticket, Users } from 'lucide-react';
import { units } from '@/lib/data/units';
import { banners, traits, evolutions } from '@/lib/data/version-50';
import { classes, elements } from '@/lib/data/combat';
import items from '@/data/wiki/items.json';
import styles from '@/style/page/wiki/wiki.module.css';

const groups = [
  { id: 'database', title: 'Champions and game mechanics', entries: [
    { title: 'Champions', href: '/champions', icon: Users, tag: units.length + ' records', text: 'Browse champions by rarity, class and element.' },
    { title: 'Banners & Pity', href: '/wiki/summoning', icon: Dices, tag: Object.keys(banners).length + ' banners', text: 'Check banner pools, base pull rates and pity thresholds.' },
    { title: 'Traits', href: '/wiki/traits', icon: Sparkles, tag: traits.length + ' traits', text: 'Compare trait effects, rarity and eligibility.' },
    { title: 'Elements & Classes', href: '/wiki/elements-and-classes', icon: Shield, tag: elements.length + ' elements / ' + Object.keys(classes).length + ' classes', text: 'Check elemental advantages and class stat multipliers.' },
    { title: 'Items', href: '/wiki/items', icon: Gem, tag: Object.values(items.groups).flatMap(Object.keys).length + ' items', text: 'Look up currencies, consumables and upgrade materials.' },
    { title: 'Evolution & Ascension', href: '/wiki/evolution', icon: FlaskConical, tag: evolutions.length + ' documented recipes', text: 'Find evolution materials and see which champions can evolve.' },
  ] },
  { id: 'progression', title: 'Worlds & progression', entries: [
    { title: 'Worlds', href: '/wiki/worlds', icon: Map, tag: 'Locations', text: 'Explore Blue Planet, Pirate Town, Land of Ninjas and Curse City.' },
    { title: 'Bosses', href: '/wiki/bosses', icon: Swords, tag: 'Encounters', text: 'Review known bosses and plan how to test your lineup.' },
    { title: 'Raids', href: '/wiki/raids', icon: Shield, tag: 'Combat mode', text: 'Read the raid overview and prepare for encounter modifiers.' },
    { title: 'Gamepasses', href: '/wiki/gamepasses', icon: Ticket, tag: 'Store', text: 'Find the right Roblox store and learn how voucher exchanges work.' },
  ] },
];

export default function WikiPage() {
  return <div className={styles.wiki}>
    <section className={styles.feature} aria-labelledby="wiki-start">
      <div>
        <h2 id="wiki-start">Find your next upgrade</h2>
        <p>Find the banner for a champion you want, check what it takes to evolve them, or compare their role and element before building your team.</p>
        <div className={styles.actions}><a className="button" href="/champions">Browse champions <ArrowUpRight size={17}/></a><a href="/wiki/summoning">Compare banners →</a></div>
      </div>
      <Image src="/images/home/roblox-0.webp" alt="Plaza from the Anime Champions X promotional images" width={768} height={432} sizes="(max-width: 768px) 100vw, 40vw"/>
    </section>
    <nav className={styles.jumps} aria-label="Wiki sections">
      <a href="#database">Champions and game mechanics</a><a href="#progression">Worlds &amp; progression</a><a href="#wiki-tools">Calculators &amp; guides</a>
    </nav>
    {groups.map(group => <section key={group.id} id={group.id}>
      <h2>{group.title}</h2>
      <ul className={styles.cards}>{group.entries.map(({ title, href, icon: Icon, tag, text }) => <li key={href}>
        <a className={styles.card} href={href}>
          <span className={styles.icon}><Icon aria-hidden="true" size={22}/></span>
          <div><h3>{title}</h3><p>{text}</p><small>{tag}</small></div>
          <ArrowUpRight size={16} aria-hidden="true"/>
        </a>
      </li>)}</ul>
    </section>)}
    <section id="wiki-tools" className={styles.resources}>
      <h2>Calculators &amp; guides</h2>
      <div className={styles.actions}>
        <a href="/tools/summon-calculator"><Dices size={17}/> Summon calculator</a>
        <a href="/tools/trait-calculator"><Sparkles size={17}/> Trait calculator</a>
        <a href="/tools/team-builder"><Users size={17}/> Team builder</a>
        <a href="/guides/beginner-guide"><BookOpen size={17}/> Beginner guide</a>
        <a href="/guides/gem-farming"><Coins size={17}/> Gem farming guide</a>
      </div>
    </section>
  </div>;
}
