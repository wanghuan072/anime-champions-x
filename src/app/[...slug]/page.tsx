import { notFound } from 'next/navigation';
import { legalPages, type LegalSlug } from '@/config/legal';
import { toolPages, type ToolSlug } from '@/config/tools';
import { guides } from '@/lib/data/guides';
import { units } from '@/lib/data/units';
import { topics } from '@/lib/data/wiki';
import ContentPage from '@/page/content/ContentPage';
import LegalPage from '@/page/content/LegalPage';
import ResearchPage from '@/page/content/ResearchPage';
import { championSnippet, pageTdk } from '@/seo/tdk';
import { meta } from '@/seo/metadata';
import { siteRoutes } from '@/seo/routes';

const paths = siteRoutes.filter(Boolean);
const validPaths = new Set(paths);

type Props = { params: Promise<{ slug: string[] }> };

export function generateStaticParams() {
  return paths.map(path => ({ slug: path.split('/') }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const [section, detail] = slug;
  const key = slug.join('/');
  const path = '/' + key;
  if (!validPaths.has(key)) return {};

  if (section === 'legal') {
    const page = legalPages[detail as LegalSlug];
    return meta(page.title + ' — Anime Champions X Fan Site', path, page.description);
  }
  if (section === 'champions' && detail) {
    const champion = units.find(unit => unit.slug === detail);
    if (champion) {
      const { title, description } = championSnippet(champion);
      return meta(title, path, description);
    }
  }
  if (section === 'tools' && detail) {
    const tool = toolPages[detail as ToolSlug];
    return meta('Anime Champions X ' + tool.name, path, tool.description);
  }
  if (section === 'guides' && detail) {
    const guide = guides.find(entry => entry.slug === detail);
    if (guide) return meta(guide.title, path, guide.description);
  }

  const snippet = pageTdk[key];
  return snippet ? meta(snippet.title, path, snippet.description) : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const [section, detail] = slug;
  if (!validPaths.has(slug.join('/'))) notFound();

  if (section === 'legal') return <LegalPage slug={detail as LegalSlug}/>;
  if (section === 'champions' || (section === 'wiki' && detail && topics[detail])) {
    return <ResearchPage slug={slug}/>;
  }
  return <ContentPage slug={slug}/>;
}
