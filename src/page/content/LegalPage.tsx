import Breadcrumb from '@/components/Breadcrumb';
import { legalPages, type LegalSlug } from '@/config/legal';

export default function LegalPage({ slug }: { slug: LegalSlug }) {
  const page = legalPages[slug];

  return <section className="inner"><div className="container"><div className="content">
    <Breadcrumb trail={[{ name: page.title, path: '/legal/' + slug }]}/>
    <h1>{page.title}</h1>
    <p className="lead">{page.intro}</p>
    <article className="prose panel">
      {page.sections.map(([heading, body]) => <section key={heading}>
        <h2>{heading}</h2>
        <p>{body}</p>
      </section>)}
      {'email' in page && <p>Email <a href={'mailto:' + page.email}>{page.email}</a></p>}
    </article>
  </div></div></section>;
}
