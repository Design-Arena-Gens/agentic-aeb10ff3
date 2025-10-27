import { inspoHighlights } from '../../data/guides';
import styles from './InspirationGallery.module.css';

export function InspirationGallery() {
  return (
    <section className={styles.section}>
      <header>
        <h2>Signature journeys</h2>
        <p>Handpicked story-driven itineraries that blend iconic highlights with unexpected, local-only experiences.</p>
      </header>
      <div className={styles.grid}>
        {inspoHighlights.map((highlight) => (
          <article key={highlight.title} className={styles.card}>
            <div className={styles.header}>
              <h3>{highlight.title}</h3>
              <span className="tag">{highlight.duration}</span>
            </div>
            <p>{highlight.summary}</p>
            <ul>
              {highlight.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a className={styles.link} href="#itineraries">
              View sample flow →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
