import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div>
        <h3>GlobeTrek Studio</h3>
        <p>Human-curated journeys engineered with data-backed insights and local insider access.</p>
      </div>
      <div className={styles.links}>
        <a href="#destinations">Destinations</a>
        <a href="#itineraries">Itineraries</a>
        <a href="mailto:hello@globetrek.studio">Concierge</a>
      </div>
      <span className={styles.copy}>© {new Date().getFullYear()} GlobeTrek Studio. Crafted for the curious.</span>
    </footer>
  );
}
