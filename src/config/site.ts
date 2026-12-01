const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const base = new URL(configuredUrl || 'https://animechampionsx.org').origin;
export const gameUrl="https://www.roblox.com/games/78266264678775/Anime-Champions-X";
export const navigation = [
  { title: 'Codes', url: '/codes' },
  { title: 'Champions', url: '/champions' },
  { title: 'Tier List', url: '/tier-list' },
  { title: 'Wiki', url: '/wiki' },
  { title: 'Guides', url: '/guides' },
  { title: 'Tools', url: '/tools' },
  { title: 'Updates', url: '/updates' },
];
