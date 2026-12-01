import { base } from '@/config/site';

export default function Breadcrumb({ trail }: { trail: { name: string; path: string }[] }) {
  const entries = [{ name: 'Home', path: '/' }, ...trail];
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: entries.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: new URL(path, base).href,
    })),
  };

  return <>
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {entries.map(({ name, path }, index) => <span key={path}>
        {index > 0 && <span aria-hidden="true"> / </span>}
        {index === entries.length - 1 ? <span aria-current="page">{name}</span> : <a href={path}>{name}</a>}
      </span>)}
    </nav>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}/>
  </>;
}
