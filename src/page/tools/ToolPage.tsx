import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Calculator, Coins, Dices, Sparkles, Swords } from 'lucide-react';
import EntityImage from '@/components/EntityImage';
import VersionCalculator from '@/components/VersionCalculator';
import TeamTools from '@/components/TeamTools';
import { toolPages, tools, type ToolSlug } from '@/config/tools';
import styles from '@/style/page/tools/tools.module.css';

const artwork = {
  'summon-calculator': { icon: Dices, alt: 'Illustration of gems in front of a summoning portal',
    inputs: ['Banner and target', 'Gem budget', 'Pity progress'],
    metrics: [['Gem budget','5,000'],['Gems per pull','50'],['Affordable pulls','100']],
    entity: { group:'items', name:'Gems' } },
  'trait-calculator': { icon: Sparkles, alt: 'Illustration of a trait token surrounded by reroll arrows',
    inputs: ['Trait eligibility', 'Target trait', 'Token budget'],
    metrics: [['Eligible Mythic traits','6'],['Boxer per reroll','≈ 0.167%'],['Chance in 100 rolls','≈ 15.4%']],
    entity: { group:'traits', name:'Boxer' } },
  'team-builder': { icon: Swords, alt: 'Illustration of a defender, fighter and mage on formation tiles',
    inputs: ['Champion lineup', 'Enemy element', 'Damage and interval'],
    metrics: [['Base DPS','80'],['Water → Fire','2×'],['Modeled DPS','160']],
    entity: { group:'champions', name:'Water Hashira' } },
} as const;

function Cover({ slug, sizes }: { slug: ToolSlug; sizes: string }) {
  const art = artwork[slug];
  return <Image src={'/images/tools/'+slug+'.webp'} alt={art.alt} width={720} height={434} sizes={sizes}/>;
}

export function ToolDirectory() {
  return <div className={styles.directory}>
    {tools.map(slug => {
      const tool = toolPages[slug];
      const { icon: Icon, inputs, metrics } = artwork[slug];
      return <article className={styles.card} key={slug} data-tool={slug}>
        <a href={'/tools/'+slug}>
          <div className={styles.cardCover}><Cover slug={slug} sizes="(max-width: 768px) 32vw, 360px"/><span><Icon size={23} aria-hidden="true"/></span></div>
          <div className={styles.cardBody}>
            <h2>{tool.name}</h2><p>{tool.description}</p>
            <ul className={styles.chips}>{inputs.map(name=><li key={name}>{name}</li>)}</ul>
            <strong className={styles.action}>Open tool <ArrowUpRight size={17} aria-hidden="true"/></strong>
          </div>
          <div className={styles.cardPreview}>
            <span className={styles.previewCaption}>Example result</span>
            <dl>
              {metrics.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </a>
      </article>;
    })}
    <article className={styles.farming}>
      <span className={styles.marker}><Coins size={24} aria-hidden="true"/></span>
      <div><h2>Compare Gem farming routes</h2><p>Measure your Gems per hour and estimate how long it takes to reach your next summon budget.</p></div>
      <a href="/guides/gem-farming#farming-calculator">Open Gem farming calculator →</a>
    </article>
  </div>;
}

export function ToolPage({ slug }: { slug: ToolSlug }) {
  const tool = toolPages[slug];
  const { icon: Icon, inputs, metrics, entity } = artwork[slug];
  return <div className={styles.detail} data-tool={slug}>
    <section className={styles.hero} aria-label="Tool overview">
      <div className={styles.heroBody}>
        <span className={styles.marker}><Icon size={25} aria-hidden="true"/></span>
        <h2>{slug === 'summon-calculator' ? 'Plan your next banner pull' : slug === 'trait-calculator' ? 'Set a reroll budget' : 'Test your lineup against a matchup'}</h2>
        <ul className={styles.chips}>{inputs.map(name=><li key={name}>{name}</li>)}</ul>
        <nav className={styles.jumps} aria-label="Tool page sections">
          <a className="button" href="#calculator">Open tool <ArrowDown size={16} aria-hidden="true"/></a>
          <a href="#how-to-use">How to use</a><a href="#example">Worked example</a>
        </nav>
      </div>
      <Cover slug={slug} sizes="(max-width: 768px) 100vw, 48vw"/>
    </section>
    <section id="calculator" className={styles.workspace} aria-label={tool.name}>
      <div className={styles.workspaceHeading}><Calculator size={22} aria-hidden="true"/><strong>Interactive worksheet</strong></div>
      {slug === 'team-builder' ? <TeamTools/> : <VersionCalculator summon={slug === 'summon-calculator'}/>}
    </section>
    <div className={styles.explanation}>
      <section className={styles.infoCard} id="how-to-use"><h2>How to use {tool.name}</h2>
        <ol className={styles.steps}>{tool.steps.map((step,i)=><li key={step}><span aria-hidden="true">{i+1}</span><p>{step}</p></li>)}</ol>
      </section>
      <section className={styles.infoCard} id="example">
        <h2>Worked example</h2>
        <figure className={styles.example}>
          <div className={styles.exampleVisual}>
            <EntityImage group={entity.group} name={entity.name}/>
            <dl>{metrics.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          </div>
          <figcaption>{tool.example}</figcaption>
        </figure>
      </section>
      <section className={styles.infoCard}><h2>When this tool helps</h2><p>{tool.value}</p></section>
      <section className={styles.infoCard}><h2>How to interpret the result</h2><p>{tool.limits}</p></section>
    </div>
    <section className={styles.infoCard}><h2>Related tools and references</h2>
      <ul className={styles.links}>{tool.links.map(([label,url])=><li key={url}><a href={url}>{label} <ArrowUpRight size={15} aria-hidden="true"/></a></li>)}</ul>
    </section>
  </div>;
}
