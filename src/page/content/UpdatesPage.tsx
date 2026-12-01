import { CalendarDays, ClipboardList, Swords, Wrench } from 'lucide-react';
import { updates } from '@/lib/data/updates';
import { gameUrl } from '@/config/site';
import styles from '@/style/page/updates/timeline.module.css';

const icons = { patch: Swords, research: ClipboardList, site: Wrench };

const dateFormat = new Intl.DateTimeFormat('en-US',{ month:'long',day:'numeric',year:'numeric',timeZone:'UTC' });

export default function UpdatesPage() {
  const dates = [...new Set(updates.map(update=>update.date))].sort().reverse();
  return <div className={styles.layout}>
    <ol className={styles.timeline} aria-label="Update history">
      {dates.map(date=><li className={styles.dateGroup} key={date}>
        <h2><CalendarDays size={20} aria-hidden="true"/><time dateTime={date}>{dateFormat.format(new Date(date))}</time></h2>
        <ol className={styles.entries}>
          {updates.filter(update=>update.date===date).map(({id,label,kind,title,summary,changes,links})=> {
            const Icon = icons[kind as keyof typeof icons];
            return <li className={styles.entry} key={id} data-kind={kind}>
              <span className={styles.marker}><Icon size={16} aria-hidden="true"/></span>
              <article id={id} className={styles.card}>
                <span className={styles.category}>{label}</span>
                <h3>{title}</h3>
                <p>{summary}</p>
                <ul className={styles.changes}>{changes.map(change=><li key={change}>{change}</li>)}</ul>
                <div className={styles.links}>{links.map(([label,href])=><a key={href} href={href}>{label} →</a>)}</div>
              </article>
            </li>;
          })}
        </ol>
      </li>)}
    </ol>
    <aside className="panel sideIndex">
      <h2>Jump to an update</h2>
      {updates.map(update=><a key={update.id} href={'#'+update.id}>{update.title}</a>)}
      <h2>Game sources</h2>
      <a href={gameUrl}>Official Roblox page ↗</a>
      <a href="/data-sources">How we source updates →</a>
    </aside>
  </div>;
}
