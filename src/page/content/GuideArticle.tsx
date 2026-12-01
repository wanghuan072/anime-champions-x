import FarmingCalculator from '@/components/FarmingCalculator';
import Image from 'next/image';
import EntityImage from '@/components/EntityImage';
import type { guides } from '@/lib/data/guides';
import styles from '@/style/page/guides/guides.module.css';

export default function GuideArticle({ guide }: { guide: typeof guides[number] }) {
  return <>
    <figure className={styles.articleCover}>
      <Image src={'/images/home/roblox-'+guide.cover+'.webp'} alt="Anime Champions X promotional scene" width={768} height={432} sizes="(max-width: 768px) 100vw, 1100px"/>
      <figcaption>Anime Champions X promotional image</figcaption>
    </figure>
    <div className="editorialLayout">
      <article className={styles.article}>
        <section className={styles.checklist}>
          <h2>Quick checklist</h2>
          <ol>{guide.checklist.map(step=><li key={step}>{step}</li>)}</ol>
        </section>
        {guide.sections.map(section=><section className={styles.chapter} key={section.id} id={section.id}>
          <h2>{section.heading}</h2>
          {section.visual && <figure className={styles.inlineFigure}>
            <Image src={'/images/home/roblox-'+section.visual.scene+'.webp'} alt="Anime Champions X promotional scene" width={768} height={432} sizes="(max-width: 768px) 100vw, 760px"/>
            <figcaption>{section.visual.caption}</figcaption>
          </figure>}
          {section.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
          {"items" in section && section.items && <ul className={styles.items}>{section.items.map(item=><li key={item}>
            <EntityImage group="items" name={item}/><span>{item}</span>
          </li>)}</ul>}
          {section.table && <div className="tableWrap"><table>
            <thead><tr>{section.table.headers.map(header=><th scope="col" key={header}>{header}</th>)}</tr></thead>
            <tbody>{section.table.rows.map(([label,...cells])=><tr key={label}>
              <th scope="row">{label}</th>{cells.map((cell,index)=><td key={index}>{cell}</td>)}
            </tr>)}</tbody>
          </table></div>}
          {section.id === "gems-per-hour" && <FarmingCalculator/>}
        </section>)}
        <section className={styles.chapter}>
          <h2>Sources</h2>
          <ul>{guide.sources.map(([label,url])=><li key={url}><a href={url}>{label} ↗</a></li>)}</ul>
        </section>
      </article>
      <aside className="panel sideIndex">
        <h2>On this page</h2>
        {guide.sections.map(section=><a key={section.id} href={'#'+section.id}>{section.heading}</a>)}
        <h2>Useful links</h2>
        {guide.links.map(([label,url])=><a key={url} href={url}>{label} →</a>)}
      </aside>
    </div>
  </>;
}

