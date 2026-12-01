import { legalSlugs } from '@/config/legal';
import { tools } from '@/config/tools';
import { guides } from '@/lib/data/guides';
import { units } from '@/lib/data/units';
import { topics } from '@/lib/data/wiki';
import { pageTdk } from '@/seo/tdk';

export const siteRoutes = [
  '',
  ...Object.keys(pageTdk).filter(key => !key.startsWith('wiki/')),
  ...units.map(unit => 'champions/' + unit.slug),
  ...Object.keys(topics).map(topic => 'wiki/' + topic),
  ...guides.map(guide => 'guides/' + guide.slug),
  ...tools.map(tool => 'tools/' + tool),
  ...legalSlugs.map(page => 'legal/' + page),
];
