import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { guides } from '@/lib/data/guides';
import styles from '@/style/page/guides/guides.module.css';

export default function GuideDirectory() {
  return <div className={styles.directory}>
    {guides.map(guide=><article className={styles.coverCard} key={guide.slug}>
      <a href={'/guides/'+guide.slug} className={styles.coverLink}>
        <Image src={'/images/home/roblox-'+guide.cover+'.webp'} alt="" width={768} height={432} sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"/>
        <div className={styles.coverBody}>
          <span className={styles.category}>{guide.category}</span>
          <h2>{guide.title}</h2>
          <p>{guide.description}</p>
          <ul className={styles.tags}>{guide.highlights.map(item=><li key={item}>{item}</li>)}</ul>
          <span className={styles.read}>Read guide <ArrowUpRight size={17}/></span>
        </div>
      </a>
    </article>)}
  </div>;
}
