'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { navigation } from '@/config/site';
import { guides } from '@/lib/data/guides';
import { units } from '@/lib/data/units';
import { topics } from '@/lib/data/wiki';

const searchLinks = [
  ...units.map(unit => ({ title: unit.name, url: '/champions/' + unit.slug })),
  ...Object.entries(topics).map(([slug, [title]]) => ({ title, url: '/wiki/' + slug })),
  ...navigation,
  ...guides.map(guide => ({ title: guide.title, url: '/guides/' + guide.slug })),
];

export default function AppHeader() {
  const pathname = usePathname();
  const [input, setInput] = useState('');
  const query = input.trim().toLowerCase();
  const results = query ? searchLinks.filter(({ title, url }) =>
    title.toLowerCase().includes(query) || (url === '/champions' && 'units'.includes(query))) : [];
  const navLinks = navigation.map(({ title, url }) =>
    <a key={url} href={url} aria-current={pathname === url || pathname.startsWith(url + '/') ? 'page' : undefined}>{title}</a>);

  return <header><div className="container header">
    <a className="brand" href="/" aria-label="Anime Champions X home">
      ANIME<br/>CHAMPIONS<Image src="/images/brand-mark.png" width={40} height={40} alt="" unoptimized/>
    </a>
    <details className="mobile">
      <summary>Menu ☰</summary>
      <nav aria-label="Mobile navigation">
        <a href="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</a>
        {navLinks}
      </nav>
    </details>
    <nav className="desktop" aria-label="Main navigation">
      <a href="/" aria-current={pathname === '/' ? 'page' : undefined}>Home</a>
      {navLinks}
    </nav>
    <div className="search">
      <input aria-label="Search the site" placeholder="Search Anime Champions X…" value={input} onChange={event => setInput(event.target.value)}/>
      {query && <div className="results">
        {results.length ? results.map(({ title, url }) => <a key={url} href={url}>{title} →</a>) : <p>No results found.</p>}
      </div>}
    </div>
  </div></header>;
}
