import Image from 'next/image';
import { Fragment } from 'react';
import CopyCode from '@/components/CopyCode';
import { gameUrl } from '@/config/site';
import reports from '@/data/codes/reports.json';
import styles from '@/style/page/content/codes.module.css';

const dateLabel = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});
const latestReview = reports.map(report => report.reviewedAt).sort().at(-1);
const statuses: Record<string, string> = {
  'reported-active': 'Reported active',
  verified: 'Verified in-game',
  unverified: 'Unverified',
  expired: 'Expired',
};
const sources: Record<string, string> = {
  'bloxwaypoint.com': 'BloxWaypoint',
  'animechampionsx.com': 'ACX patch notes',
  'progameguides.com': 'Pro Game Guides',
};
const current = reports.filter(report => report.status !== 'expired');
const expired = reports.filter(report => report.status === 'expired');
const screenshotSource = 'https://robloxden.com/game-codes/anime-champions-x';

const faq: { question: string; answer: (string | { text: string; href: string })[] }[] = [
  {
    question: "Why does the game say my code is invalid?",
    answer: ["Copy the code again to preserve capitalization and avoid extra spaces. Check that you joined the Anime Champions X experience by daireb. If the exact code still fails, it may have expired since the source was reviewed."],
  },
  {
    question: "What does “Already Redeemed” mean?",
    answer: ["The account has already claimed that code. Check your Gem balance or inventory for its rewards. Entering a single-use code again will not grant a second reward."],
  },
  {
    question: "Why can’t I find the code box?",
    answer: ["Finish the opening tutorial, then open Store and scroll all the way to the bottom of the Featured tab."],
  },
  {
    question: "Do Anime Champions Simulator codes work here?",
    answer: ["No. Anime Champions Simulator and Anime Champions X are separate Roblox experiences, each with its own codes."],
  },
  {
    question: "Where are new codes announced?",
    answer: [
      "Check the announcement and update channels in the ",
      { text: "Anime Champions X Discord", href: "https://discord.com/invite/animechampionsx" },
      " and follow the ",
      { text: "patch timeline", href: "/updates" },
      " for release context.",
    ],
  },
];
const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: answer.map(part => typeof part === 'string' ? part : part.text).join(''),
    },
  })),
}).replace(/</g, '\\u003c');

function ReviewDate({ date }: { date: string }) {
  return <time dateTime={date}>{dateLabel.format(new Date(date))}</time>;
}

function SourceLink({ href, kind }: { href: string; kind: string }) {
  const host = new URL(href).hostname;
  return <a href={href}>{kind}<span aria-hidden="true"> · </span>{sources[host] ?? host} ↗</a>;
}

export default function CodesPage() {
  return <div className={styles.page}>
    <section className={styles.listBlock} aria-labelledby="code-list-title">
      <div className={styles.listHeader}>
        <div>
          <h2 id="code-list-title">Codes and rewards</h2>
          {latestReview && <p>Sources last reviewed <ReviewDate date={latestReview}/></p>}
        </div>
        <div className={styles.actions}>
          <a className="button secondary" href="#redeem">How to redeem ↓</a>
          <a className="button" href={gameUrl}>Play on Roblox ↗</a>
        </div>
      </div>
      {current.length > 0 ? <>
        <div aria-hidden="true" className={styles.columns}>
          <span>Code</span><span>Reward</span><span>Status</span><span>Sources</span><span/>
        </div>
        <ul className={styles.rows} role="list">
          {current.map(report => <li className={styles.row} key={report.code}>
            <code>{report.code}</code>
            <p className={styles.reward}>{report.reward}</p>
            <div className={styles.statusCell}>
              <span className={styles.status} data-status={report.status}>{statuses[report.status]}</span>
              <small>Reviewed <ReviewDate date={report.reviewedAt}/></small>
            </div>
            <div className={styles.sources}>
              <SourceLink kind="Status" href={report.statusSource}/>
              <SourceLink kind="Reward" href={report.source}/>
            </div>
            <div className={styles.copy}><CopyCode code={report.code} compact/></div>
          </li>)}
        </ul>
      </> : <p className={styles.empty}>There are no current codes in our records.</p>}
      <p className={styles.listNote}>
        <strong>Reported active</strong> means the linked source lists the code as usable. <strong>Verified in-game</strong> means we successfully redeemed it ourselves.
      </p>
    </section>

    <section id="redeem" className={styles.redeem} aria-labelledby="redeem-title">
      <div>
        <h2 id="redeem-title">How to redeem Anime Champions X codes</h2>
        <ol className={styles.steps}>
          <li><strong>Launch the game and finish the tutorial.</strong> Open <a href={gameUrl}>Anime Champions X on Roblox</a> by daireb.</li>
          <li><strong>Open Store.</strong> Select the shopping cart on the left side of the screen.</li>
          <li><strong>Find the code box.</strong> Stay on the Featured tab and scroll to the bottom.</li>
          <li><strong>Paste and redeem.</strong> Enter a code from the list exactly as shown, then select Redeem.</li>
        </ol>
      </div>
      <figure className={styles.screenshot}>
        <Image
          src="https://static.robloxden.com/image_ef7c32a4bc.png"
          alt="Anime Champions X in-game Store with the Enter a code field beside the blue Redeem button"
          width={695}
          height={182}
          unoptimized
        />
        <figcaption>The code field at the bottom of the Store’s Featured tab. <a href={screenshotSource}>Screenshot by Roblox Den ↗</a></figcaption>
      </figure>
    </section>

    <div className={styles.help}>
      <section aria-labelledby="code-faq-title">
        <h2 id="code-faq-title">Frequently asked questions</h2>
        {faq.map(({ question, answer }) => <details key={question}>
          <summary>{question}</summary>
          <p>{answer.map(part => typeof part === 'string'
            ? <Fragment key={part}>{part}</Fragment>
            : <a key={part.href} href={part.href}>{part.text}</a>)}</p>
        </details>)}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqJsonLd }}/>
      </section>
      <aside className={styles.next} aria-labelledby="code-links-title">
        <h2 id="code-links-title">After you redeem</h2>
        <a href="/tools/summon-calculator"><strong>Summon &amp; Pity Calculator →</strong><span>Turn your Gem balance into a pull budget.</span></a>
        <a href="/guides/gem-farming"><strong>Gem Farming Guide →</strong><span>Find ways to earn Gems between code drops.</span></a>
        <a href="/updates"><strong>Updates &amp; Patch Notes →</strong><span>See which game updates introduced codes.</span></a>
      </aside>
    </div>

    <section className={styles.history} aria-labelledby="expired-codes-title">
      <h2 id="expired-codes-title">Expired codes</h2>
      {expired.length > 0 ? <ul>{expired.map(report => <li key={report.code}>
        <code>{report.code}</code> · <span>{statuses[report.status]}</span> · <ReviewDate date={report.reviewedAt}/> · <SourceLink kind="Status" href={report.statusSource}/>
      </li>)}</ul> : <p>There are no confirmed expired codes in our records.</p>}
    </section>
  </div>;
}
