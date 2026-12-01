import data from '@/data/info/pages.json';

export default function InfoPage({ kind }: { kind: keyof typeof data }) {
  const sections = data[kind];

  return <div className="editorialLayout">
    <article className="prose panel">
      {sections.map(([heading, body], index) => <section id={'section-' + index} key={heading}>
        <h2>{heading}</h2>
        <p>{body}</p>
      </section>)}
      <p className="caption">Last reviewed <time dateTime="2026-12-01">December 1, 2026</time></p>
    </article>
    <aside className="panel sideIndex">
      <h2>On this page</h2>
      {sections.map(([heading], index) => <a key={heading} href={'#section-' + index}>{heading}</a>)}
      <hr/>
      {kind === 'data-sources' ? <a href="/editorial-policy">Editorial policy →</a> : <a href="/data-sources">Data sources →</a>}
      <a href="/legal/contact-us">Send a correction →</a>
    </aside>
  </div>;
}
