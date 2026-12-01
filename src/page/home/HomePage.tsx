import Image from 'next/image';
import { BookOpen, CalendarDays, Calculator, Compass, Crown, Gamepad2, Gift, Newspaper, Ticket, Trophy, Users } from 'lucide-react';
import EntityImage from '@/components/EntityImage';
import CopyCode from '@/components/CopyCode';
import reports from '@/data/codes/reports.json';
import { units } from '@/lib/data/units';
import { guides } from '@/lib/data/guides';
import { gameStats } from '@/lib/roblox';
import { base, gameUrl, navigation } from '@/config/site';
import { updates } from '@/lib/data/updates';
import { meta } from '@/seo/metadata';
import { homeTdk } from '@/seo/tdk';
import styles from '@/style/page/home/hub.module.css';

export const metadata = meta(homeTdk.title, '/', homeTdk.description);

const featured = ['flame-pirate', 'untouchable-sorcerer', 'water-hashira', 'sand-ninja'];
const shortcuts = [
  { icon: Ticket, text: 'Find reported codes and rewards.' },
  { icon: Users, text: 'Browse champions, passives and banners.' },
  { icon: Trophy, text: 'Compare picks and build your own ranking.' },
  { icon: BookOpen, text: 'Look up traits, items and game mechanics.' },
  { icon: Compass, text: 'Follow world quests and farm Gems.' },
  { icon: Calculator, text: 'Plan summons, rerolls and teams.' },
];
const wikiLinks = [
  ['Banners & Pity','/wiki/summoning'], ['Traits','/wiki/traits'],
  ['Elements & Classes','/wiki/elements-and-classes'], ['Items','/wiki/items'],
];
const worlds = [
  { name:'Blue Planet', url:'/guides/beginner-guide#blue-planet', text:'Scout quests and the first world boss.' },
  { name:'Pirate Town', url:'/guides/beginner-guide#pirate-town-map-pieces', text:'Find the Treasure Hunter’s map pieces.' },
  { name:'Land of Ninjas', url:'/guides/beginner-guide#land-of-ninjas', text:'Find Old Pact and check ascension.' },
  { name:'Curse City', url:'/guides/beginner-guide#curse-city-binding-seals', text:'Follow the Binding Seals route.' },
];
const discord = 'https://discord.com/invite/animechampionsx';
const dateLabel = new Intl.DateTimeFormat('en-US', { month:'short', day:'numeric', year:'numeric', timeZone:'UTC' });

export default async function Home() {
  const stats = await gameStats();
  const number = new Intl.NumberFormat('en-US');
  const codePreviews = reports.filter(report => ['reported-active', 'verified'].includes(report.status));

  return <>
    <section className="hero"><div className="container"><div className="content">
      <h1>Anime Champions <em>X</em></h1>
      <h2>Codes, champions and guides for Roblox players</h2>
      <p>Copy a code before you log in, check which banner has the champion you want, or pick up your next quest from Blue Planet to Curse City.</p>
      <div className="actions">
        <a className="button" href={gameUrl}><span className="robloxMark"/> Play on Roblox <span>→</span></a>
        <a className="button secondary" href="/codes">View Codes <span>→</span></a>
      </div>
    </div></div></section>

    <section aria-label="Game facts"><div className="container">
      <div className={`stats content ${styles.stats}`}>
        {typeof stats?.playing === 'number' && <div><i><Gamepad2 aria-hidden="true"/></i><div><strong>{number.format(stats.playing)}</strong><small>Players online</small></div></div>}
        {typeof stats?.visits === 'number' && <div><i><Users aria-hidden="true"/></i><div><strong>{number.format(stats.visits)}</strong><small>Roblox visits</small></div></div>}
        <div><i><CalendarDays aria-hidden="true"/></i><div><strong><time dateTime="2026-11-26">Nov 26, 2026</time></strong><small>Game launch</small></div></div>
      </div>
    </div></section>

    <section aria-label="Quick links"><div className="container"><div className="quick content">
      {navigation.filter(link=>link.url!=='/updates').map((link,index)=>{
        const {icon:Icon,text}=shortcuts[index];
        return <a className={'quickCard tone'+index} key={link.url} href={link.url}>
          <span><Icon size={32} aria-hidden="true"/></span><h2>{link.title}</h2><p>{text}</p>
        </a>;
      })}
    </div></div></section>

    <section aria-label="Codes, champions and updates"><div className="container"><div className="core content">
      <article className="panel">
        <div className={styles.sectionHeading}><h2><Gift size={24} aria-hidden="true"/> Latest Codes</h2><a href="/codes" aria-label="View all codes">View all →</a></div>
        <ul className={styles.codes}>{codePreviews.slice(0,3).map(report=><li className="code" key={report.code}>
          <div><strong>{report.code}</strong><p>{report.reward}</p>
            <small>{report.redeemedAt ? 'Verified in game' : 'Reported active'} · Reviewed <time dateTime={report.reviewedAt}>{dateLabel.format(new Date(report.reviewedAt))}</time></small>
          </div>
          <CopyCode code={report.code}/>
        </li>)}</ul>
        {!codePreviews.length && <p>Check the code page for redemption status.</p>}
      </article>
      <article className="panel feature">
        <div className={styles.sectionHeading}><h2><Crown size={24} aria-hidden="true"/> Featured Champions</h2><a href="/champions">View roster →</a></div>
        <div className="featuredUnits">{featured.map((slug,index)=>{
          const unit=units.find(entry=>entry.slug===slug);
          if(!unit)return null;
          return <a className={'portraitCard portrait'+index} href={'/champions/'+slug} key={slug}>
            <div className="portraitArt"><EntityImage group="champions" name={unit.name} slug={slug}/></div>
            <h3>{unit.name}</h3><span>{unit.rarity}</span>
            <small className={styles.championRole}>{[unit.role,unit.element].filter(Boolean).join(' · ')}</small>
          </a>;
        })}</div>
      </article>
      <article className="panel">
        <div className={styles.sectionHeading}><h2><Newspaper size={24} aria-hidden="true"/> Latest Updates</h2><a href="/updates" aria-label="View all updates">View all →</a></div>
        {updates.slice(0,3).map(update=><a className="note" key={update.id} href={'/updates#'+update.id}>
          <span className={styles.updateIcon}><Newspaper size={20} aria-hidden="true"/></span>
          <div><h3>{update.title}</h3><small>{update.label} · <time dateTime={update.date}>{dateLabel.format(new Date(update.date))}</time></small></div>
        </a>)}
      </article>
    </div></div></section>

    <section><div className="container"><div className="banner content">
      <span className="gem" aria-hidden="true">◈</span><Calculator className="bannerIcon" size={44} aria-hidden="true"/>
      <div>
        <h2>Summon &amp; Pity Calculator</h2><p>Check banner odds, Gem costs and how many pulls remain to rarity pity.</p>
        <div className={styles.inlineLinks}><a href="/tools/trait-calculator">Trait reroll odds →</a><a href="/tools/team-builder">Team builder →</a></div>
      </div>
      <a className="button" href="/tools/summon-calculator">Try Now →</a>
    </div></div></section>

    <section><div className="container"><div className="content">
      <h2>Explore the Anime Champions X Wiki</h2>
      <nav aria-label="Wiki topics" className={styles.inlineLinks}>{wikiLinks.map(([name,url])=><a key={url} href={url}>{name} →</a>)}</nav>
      <div className="tiles">{worlds.map((world,index)=><a className={'world tone'+index} key={world.name} href={world.url}>
        <h3>{world.name}</h3><p>{world.text} ↗</p>
      </a>)}</div>
    </div></div></section>

    <section><div className="container"><div className="content">
      <div className={styles.sectionHeading}><h2>Popular Guides</h2><a href="/guides">All guides →</a></div>
      <div className="tiles">{guides.map(guide=><a className="panel" key={guide.slug} href={'/guides/'+guide.slug}>
        <Image className={styles.guideImage} src={'/images/home/roblox-'+guide.cover+'.webp'} alt="" width={768} height={432} sizes="(max-width: 768px) 100vw, 50vw"/>
        <h3>{guide.title}</h3><p>{guide.description}</p><b>Read guide →</b>
      </a>)}</div>
    </div></div></section>

    <section><div className="container"><div className="content about">
      <div>
        <h2>What is Anime Champions X?</h2>
        <p>Anime Champions X is a Roblox game where you summon fighters, build a squad and take on story missions, world bosses and raids. Enemies fight back, so the squad that clears waves quickly may need a healer or a tougher frontline for a boss.</p>
        <p>Just finished the tutorial? Start with the <a href="/guides/beginner-guide">beginner guide</a>. If you already have a target in mind, check the <a href="/champions">champion list</a> and work out a Gem budget with the <a href="/tools/summon-calculator">summon calculator</a>.</p>
      </div>
      <aside className="panel"><h2>Game &amp; community</h2>
        <div className={styles.inlineLinks}><a href={gameUrl}>Play on Roblox ↗</a><a href="https://www.roblox.com/communities/368198250">Roblox community ↗</a><a href={discord}>Join Discord ↗</a></div>
      </aside>
    </div></div></section>

    <section><div className="container"><div className="content">
      <h2>Frequently asked questions</h2>
      <details><summary><h3>Where do I redeem Anime Champions X codes?</h3></summary><p>After the tutorial, open the Store and look for the code field under Featured. See the <a href="/codes#redeem">redemption steps</a> for details.</p></details>
      <details><summary><h3>Which champions should I try first?</h3></summary><p>Check who covers frontline, support and damage. The <a href="/tier-list#champions-by-scenario">scenario recommendations</a> give you candidates to test.</p></details>
      <details><summary><h3>Does pity guarantee a specific champion?</h3></summary><p>The documented thresholds apply to the rarity. Check the <a href="/wiki/summoning">banner pool</a> to see which champions share that rarity.</p></details>
      <details><summary><h3>Do Anime Champions Simulator codes work in Anime Champions X?</h3></summary><p>Each Roblox game has its own codes. Use the <a href="/codes">Anime Champions X code list</a> for this game.</p></details>
    </div></div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      '@context':'https://schema.org','@type':'WebSite',name:'Anime Champions X Fan Resource',url:base,
    }).replace(/</g,'\u003c')}}/>
  </>;
}
