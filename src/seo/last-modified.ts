import reports from '@/data/codes/reports.json';
import { units } from '@/lib/data/units';
import { updates } from '@/lib/data/updates';

const launchContentRevision = '2026-12-01';
const latestDate = (values: (string | undefined)[]) => values.filter((value): value is string => Boolean(value)).sort().at(-1);

const codeRevision = latestDate(reports.map(report => report.reviewedAt));
const rosterRevision = latestDate(units.map(unit => unit.updatedAt));
const patchRevision = latestDate(updates.map(update => update.date));

const editorialDates: Record<string, string> = {
  '': launchContentRevision,
  codes: launchContentRevision,
  champions: launchContentRevision,
  'tier-list': launchContentRevision,
  wiki: launchContentRevision,
  guides: launchContentRevision,
  tools: launchContentRevision,
  updates: launchContentRevision,
  'data-sources': launchContentRevision,
  'editorial-policy': launchContentRevision,
  'legal/privacy-policy': launchContentRevision,
  'legal/terms-of-service': launchContentRevision,
  'legal/copyright': launchContentRevision,
  'legal/about-us': launchContentRevision,
  'legal/contact-us': launchContentRevision,
  'wiki/worlds': launchContentRevision,
  'wiki/traits': launchContentRevision,
  'wiki/bosses': launchContentRevision,
  'wiki/raids': launchContentRevision,
  'wiki/items': launchContentRevision,
  'wiki/summoning': launchContentRevision,
  'wiki/evolution': launchContentRevision,
  'wiki/gamepasses': launchContentRevision,
  'wiki/elements-and-classes': launchContentRevision,
  'tools/summon-calculator': launchContentRevision,
  'tools/trait-calculator': launchContentRevision,
  'tools/team-builder': launchContentRevision,
  'guides/beginner-guide': launchContentRevision,
  'guides/gem-farming': launchContentRevision,
};

export function pageLastModified(route: string) {
  const champion = route.startsWith('champions/') ? units.find(unit => route === 'champions/' + unit.slug) : undefined;
  const championDate = champion && latestDate([
    champion.updatedAt,
    champion.role && champion.element ? launchContentRevision : undefined,
  ]);
  const dates = [editorialDates[route], championDate];

  if (route === '' || route === 'codes') dates.push(codeRevision);
  if (route === '' || route === 'champions' || route === 'tier-list') dates.push(rosterRevision);
  if (route === '' || route === 'updates') dates.push(patchRevision);

  return latestDate(dates);
}
