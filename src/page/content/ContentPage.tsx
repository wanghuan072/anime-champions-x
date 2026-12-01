import Breadcrumb from '@/components/Breadcrumb';
import { toolPages, type ToolSlug } from '@/config/tools';
import { guides } from '@/lib/data/guides';
import { ToolDirectory, ToolPage } from '@/page/tools/ToolPage';
import WikiPage from '@/page/wiki/WikiPage';
import { tierListSeo } from '@/seo/tier-list';
import styles from '@/style/page/content/codes.module.css';
import CodesPage from './CodesPage';
import GuideArticle from './GuideArticle';
import GuideDirectory from './GuideDirectory';
import InfoPage from './InfoPage';
import TierPage from './TierPage';
import UpdatesPage from './UpdatesPage';

const pages = {
  codes: { title: 'Anime Champions X Codes', intro: 'Copy a code, check its rewards, and find the redemption box in the Roblox Store.', component: CodesPage },
  'tier-list': { title: tierListSeo.heading, intro: 'Drag champions into tiers for story, raids or farming. Save your rankings in this browser.', component: TierPage },
  wiki: { title: 'Anime Champions X Wiki', intro: 'Check banner odds and pity thresholds, look up traits and evolution materials, and see how elements and classes match up.', component: WikiPage },
  guides: { title: 'Anime Champions X Guides', intro: 'Follow the beginner route from Blue Planet to Curse City, or compare ways to earn Gems for your next banner.', component: GuideDirectory },
  tools: { title: 'Anime Champions X Tools', intro: 'See how many pulls your Gems buy, budget Trait Tokens, or test how your squad matches up against an enemy element.', component: ToolDirectory },
  updates: { title: 'Anime Champions X Updates', intro: 'See what changed in the game, when it changed, and how it affects your summons, rewards or next run.', component: UpdatesPage },
  'editorial-policy': { title: 'Editorial Policy', intro: 'See how we check game claims, label community reports and handle corrections.', component: () => <InfoPage kind="editorial-policy"/> },
  'data-sources': { title: 'Data Sources', intro: 'Check the versions and sources behind the game data, code reports and gameplay guides.', component: () => <InfoPage kind="data-sources"/> },
};

export default function ContentPage({ slug }: { slug: string[] }) {
  const [section, detail] = slug;
  const key = slug.join('/');
  const guide = section === 'guides' && detail ? guides.find(entry => entry.slug === detail) : undefined;
  const tool = section === 'tools' && detail ? toolPages[detail as ToolSlug] : undefined;
  const page = pages[section as keyof typeof pages];
  const title = guide?.title ?? tool?.name ?? page.title;
  const intro = guide?.description ?? tool?.description ?? page.intro;
  const trail = [{ name: title, path: '/' + key }];
  if (detail) trail.unshift({ name: section === 'guides' ? 'Guides' : 'Tools', path: '/' + section });

  return <section className={key === 'codes' ? 'inner ' + styles.shell : 'inner'}>
    <div className="container"><div className="content">
      <Breadcrumb trail={trail}/>
      <h1>{title}</h1>
      <p className={key === 'codes' ? 'lead ' + styles.intro : 'lead'}>{intro}</p>
      {guide ? <GuideArticle guide={guide}/> : tool ? <ToolPage slug={detail as ToolSlug}/> : <page.component/>}
      {key !== 'codes' && <aside className="related">
        <h2>Keep exploring</h2>
        <a href="/codes">Latest codes →</a>
        {section !== 'wiki' && <a href="/wiki">Game wiki →</a>}
        {section !== 'guides' && <a href="/guides">Player guides →</a>}
        {section !== 'tools' && <a href="/tools">Tools →</a>}
      </aside>}
    </div></div>
  </section>;
}
