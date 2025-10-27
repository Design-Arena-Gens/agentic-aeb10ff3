import styles from './HeroSection.module.css';

export function HeroSection() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <span className={styles.badge}>Curated Exploration</span>
        <h1>Design your next journey with GlobeTrek Travel Studio.</h1>
        <p>
          Discover immersive itineraries, hyper-local experiences, and real-time planning tools tailored to the way you love to travel.
        </p>
        <div className={styles.actions}>
          <a className="button-primary" href="#destinations">
            Start exploring
          </a>
          <a className={styles.secondaryButton} href="#itineraries">
            Build an itinerary
          </a>
        </div>
        <div className={styles.stats}>
          <div>
            <strong>120+</strong>
            <span>Design-led itineraries</span>
          </div>
          <div>
            <strong>60</strong>
            <span>Cities & wild escapes</span>
          </div>
          <div>
            <strong>24/7</strong>
            <span>Traveler concierge</span>
          </div>
        </div>
      </div>
    </section>
  );
}
