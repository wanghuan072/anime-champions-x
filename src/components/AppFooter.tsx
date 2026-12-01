import Image from 'next/image';
import { legalPages, legalSlugs } from '@/config/legal';
import { base } from '@/config/site';

export default function AppFooter() {
  const domain = new URL(base).hostname;

  return <footer><div className="container">
    <a className="brand" href="/" aria-label="Anime Champions X home">
      ANIME CHAMPIONS<Image src="/images/brand-mark.png" width={40} height={40} alt="" unoptimized/>
    </a>
    <nav aria-label="Legal">
      {legalSlugs.map(slug => <a key={slug} href={'/legal/' + slug}>{legalPages[slug].title}</a>)}
    </nav>
    <nav aria-label="Editorial information">
      <a href="/editorial-policy">Editorial Policy</a>
      <a href="/data-sources">Data Sources</a>
    </nav>
    <small>Copyright © {new Date().getUTCFullYear()} {domain}. All rights reserved.</small>
    <p>An independent fan site for Anime Champions X. This site is not affiliated with Roblox or the game developers.</p>
  </div></footer>;
}
