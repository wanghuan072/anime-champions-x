import { championsSeo } from '@/seo/champions';
import UnitDetail from './UnitDetail';
import WikiTopicPage from '@/page/wiki/WikiTopicPage';
import { units } from '@/lib/data/units';
import { topics } from '@/lib/data/wiki';
import UnitBrowser from '@/components/UnitBrowser';
import Breadcrumb from '@/components/Breadcrumb';

export default function ResearchPage({ slug }: { slug: string[] }) {
  const unit = slug[0] === 'champions' ? units.find(entry => entry.slug === slug[1]) : undefined;
  const topic = slug[0] === 'wiki' && topics[slug[1]] ? slug[1] : undefined;
  const trail = [{ name: topic ? 'Wiki' : 'Champions', path: '/' + slug[0] }];
  if (unit) trail.push({ name: unit.name, path: '/champions/' + unit.slug });
  if (topic) trail.push({ name: topic === 'summoning' ? 'Banners & Pity' : topics[topic][0], path: '/wiki/' + topic });
  return <section className="inner"><div className="container"><div className="content">
    <Breadcrumb trail={trail}/>
    {unit ? <UnitDetail unit={unit}/> : topic ? <WikiTopicPage topic={topic}/> : <>
      <h1>{championsSeo.heading}</h1>
      <p className="lead">Filter champions by rarity, class or element. Open a profile to see its passive, banner odds or evolution requirements.</p>
      <UnitBrowser/>
    </>}
  </div></div></section>;
}
