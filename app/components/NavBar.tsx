import styles from './NavBar.module.css';

export function NavBar() {
  return (
    <header className={styles.navWrapper}>
      <div className={styles.logo}>GlobeTrek</div>
      <nav className={styles.links}>
        <a href="#destinations">Destinations</a>
        <a href="#itineraries">Itineraries</a>
        <a href="#insider">Insider tips</a>
      </nav>
      <a className={styles.contact} href="mailto:hello@globetrek.studio">
        Request a consult
      </a>
    </header>
  );
}
