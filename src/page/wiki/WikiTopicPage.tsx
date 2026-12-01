import { BannerDirectory, TraitDirectory } from './ReferenceDirectories';
import Image from 'next/image';
import EntityImage from '@/components/EntityImage';
import { gameUrl } from '@/config/site';
import { topics } from '@/lib/data/wiki';
import { units } from '@/lib/data/units';
import { evolutions, reference } from '@/lib/data/version-50';
import MechanicsTables from '@/page/content/MechanicsTables';
import styles from '@/style/page/wiki/topic.module.css';

const progression = 'https://bloxwaypoint.com/anime-champions-x/';
const storeSource = 'https://newgamescout.com/anime-champions-x/guide#game-passes';
const scenes = ['Plaza with towers', 'Timber houses and coastal towers', 'Village surrounded by cliffs', 'Street with a purple portal'];
const worlds = [
  ['Blue Planet', 'Look for the Scout and follow the opening objectives toward the Alien General encounter.', '/guides/beginner-guide'],
  ['Pirate Town', 'Follow the Treasure Hunter quest and find three map pieces around town.', '/guides/beginner-guide#pirate-town-map-pieces'],
  ['Land of Ninjas', 'Track the Old Pact scroll and look for the blue-roofed building with an exterior staircase.', 'https://anime-champions-x-wiki.wiki/land-of-ninjas-quests/'],
  ['Curse City', 'Speak to the Sorcerer and track the Binding Seals quest.', '/guides/beginner-guide#curse-city-binding-seals'],
];
const passes = [
  ['Auto Attack', 65], ['Lucky', 99], ['Nostalgia Mode', 99], ['Extra Storage', 149],
  ['2x Battle XP', 299], ['VIP', 349], ['Season 1 Premium Pass', 399], ['2x Gold', 399],
  ['Mega Storage', 499], ['Shiny Hunter', 999], ['Super Lucky', 2499],
] as const;
const pageSettings: Record<string, [number, string, string, string]> = {
  worlds: [0,'Find world objectives and follow the corresponding quest guide.','World directory',progression],
  bosses: [1,'Find documented encounters and plan your team before a boss fight.','Known encounters',progression],
  raids: [3,'Review a documented raid encounter, stage cards and chest supplies.','Raid reference',progression],
  gamepasses: [0,'Browse the launch store listing and check current prices in Roblox.','Pass directory',storeSource],
  summoning: [3,'Compare the four banner pools, per-champion base odds and rarity pity thresholds.','Version 50 banner pools',reference+'/banners'],
  traits: [2,'Compare documented trait effects and eligibility by rarity.','Version 50 traits',reference+'/traits'],
  evolution: [0,'See champion evolution paths and the material cost for each recipe.','Evolution recipes',reference+'/items'],
  items: [1,'Browse currencies, boosters, materials and quest rewards by category.','Item directory',reference+'/items'],
  'elements-and-classes': [3,'Compare elemental advantages and class multipliers for team building.','Combat reference',reference+'/elements-and-classes'],
};
const slugOf = (name: string) => name.toLowerCase().replaceAll(' ','-');
const explanationHeadings: Record<string, string> = {
  worlds: 'Quest objectives by world',
  traits: 'Trait eligibility and reroll rules',
  bosses: 'How to prepare for world bosses',
  raids: 'Raid cards and rewards',
  items: 'When to spend and when to save',
  summoning: 'How banner odds and pity work',
  evolution: 'Evolution and ascension requirements',
  gamepasses: 'Vouchers and Store purchases',
  'elements-and-classes': 'How matchups affect your team',
};

function Scene({ index }: { index: number }) {
  return <Image src={'/images/home/roblox-'+index+'.webp'} alt={scenes[index]+' in Anime Champions X promotional art'} width={768} height={432} sizes="(max-width: 768px) 100vw, 45vw"/>;
}

function TopicDirectory({ topic }: { topic: string }) {
  switch (topic) {
    case 'worlds':
      return <ul className={styles.grid}>{worlds.map(([name, text, href], index) => <li className={styles.card} key={name}>
        <Scene index={index}/><div><h3>{name}</h3><p>{text}</p><a href={href}>View quest guide →</a></div>
      </li>)}</ul>;
    case 'bosses':
    case 'raids': {
      const rows = topic === 'bosses' ? [
        ['Alien General', 'Blue Planet', 'Follow the story objectives through Secret Hideout.', '/guides/beginner-guide'],
        ['Marine Captain', 'Pirate Town', 'Track the Pirate Captain’s Crew objective before challenging the boss.', '/wiki/worlds'],
      ] : [
        ['Curse King', 'Featured encounter', 'Shown in the gameplay preview. Check live enemy stats and modifiers before starting.', '/tools/team-builder'],
        ['Antidote', 'Stage 3 card', 'Protects champions against Burn, Poison and Bleed in the featured footage.', '/wiki/elements-and-classes'],
        ['Elemental Fury', 'Stage 3 card', 'Raises the bonus for super-effective hits in the featured footage.', '/wiki/elements-and-classes'],
        ['Showdown', 'Stage 3 card', 'Keeps your team Energised through the boss encounter in the featured footage.', '/wiki/items'],
      ];
      return <ul className={styles.grid}>{rows.map(([name, tag, text, href]) => <li className={styles.card} key={name}>
        <div><small>{tag}</small><h3>{name}</h3><p>{text}</p><a href={href}>Related reference →</a></div>
      </li>)}</ul>;
    }
    case 'gamepasses':
      return <><p>Reported launch prices. Check the Store before purchasing.</p><ul className={styles.grid}>{passes.map(([name, price]) =>
        <li className={styles.compact} key={name}><strong>{name}</strong><span>{price.toLocaleString()} Robux</span></li>
      )}</ul><p><a href={gameUrl+'#!/store'}>Open Roblox Store →</a></p></>;
    case 'summoning':
      return <BannerDirectory/>;
    case 'traits':
      return <TraitDirectory/>;
    case 'evolution':
      return <ul className={styles.grid}>{evolutions.map(recipe => <li className={styles.card} key={recipe.to}><div>
        <div className={styles.evolution}>{[recipe.from, recipe.to].map(name => {
          const slug = units.find(unit=>unit.name===name)?.slug ?? slugOf(name);
          return <a href={'/champions/'+slug} key={name}><EntityImage group="champions" name={name} slug={slug}/>{name}</a>;
        })}</div><p><strong>Materials</strong> · {recipe.materials}</p><a href="/wiki/items">View item directory →</a>
      </div></li>)}</ul>;
    default:
      return <MechanicsTables topic={topic}/>;
  }
}

export default function WikiTopicPage({ topic }: { topic: string }) {
  const [title, notes] = topics[topic];
  const [scene, summary, label, source] = pageSettings[topic];
  return <article className={styles.topic}>
    <section className={['summoning','traits','items','elements-and-classes'].includes(topic) ? styles.referenceHeading : styles.hero}>
      <div><a href="/wiki">← Wiki directory</a><h1>Anime Champions X {topic === "summoning" ? "Banners & Pity" : title}</h1><p>{summary}</p><a href="#topic-list">Browse {label.toLowerCase()} ↓</a></div>
      {!['summoning','traits','items','elements-and-classes'].includes(topic) && <Scene index={scene}/>}
    </section>
    <section id="topic-list"><h2>{label}</h2><TopicDirectory topic={topic}/></section>
    <section><h2>{explanationHeadings[topic]}</h2><div className={styles.grid}>{notes.map(([heading, content]) =>
      <article className={styles.note} key={heading}><h3>{heading}</h3><p>{content}</p></article>
    )}</div></section>
    <p className={styles.sources}><a href={source}>Data source ↗</a> · <a href={gameUrl}>Official Roblox experience ↗</a></p>
  </article>;
}
