import { travelTips } from '../../data/guides';
import styles from './TravelTips.module.css';

export function TravelTips() {
  return (
    <section className={styles.section}>
      <header>
        <h2>Travel-smart essentials</h2>
        <p>Modern nomad tactics gathered from our on-the-ground insiders to keep your journeys frictionless.</p>
      </header>
      <div className={styles.grid}>
        {travelTips.map((tip) => (
          <article key={tip.title} className={styles.card}>
            <span className={styles.icon}>{tip.icon}</span>
            <h3>{tip.title}</h3>
            <p>{tip.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
