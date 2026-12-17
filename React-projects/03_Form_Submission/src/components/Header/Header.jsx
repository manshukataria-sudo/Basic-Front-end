import styles from "./Header.module.css";
export default function Header() {
  return (
    <div className={`${styles.header} container`}>
      <img src="/images/Frame 2 1.png" alt="logo" />

      <nav className={styles.header_navs}>
        <a href="#" className={styles.nav_links}>
          HOME
        </a>
        <a href="#" className={styles.nav_links}>
          ABOUT
        </a>
        <a href="#" className={styles.nav_links}>
          CONTACT
        </a>
        <a href="#" className={styles.nav_links}>
          HELP
        </a>
      </nav>
    </div>
  );
}
