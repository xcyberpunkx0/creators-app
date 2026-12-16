import styles from "./landing.module.css";
import Link from "next/link";

export function Landing() {
  return (
    <main className={styles.landing}>
      <header>
        <span className={styles.landingLogo} />
        <nav>
          {["eyebrow", "headline", "actions", "media"].map((target, index) => (
            <a key={target} href={"#" + target}>
              Nav {index + 1}
            </a>
          ))}
        </nav>
        <div className={styles.landingLinks}>
          <Link href="/auth">Sign In</Link>
          <Link href="/auth">Join as a Creator</Link>
        </div>
      </header>
      <section className={styles.landingHero}>
        <p id="eyebrow" className={styles.eyebrow}>
          PLACEHOLDER EYEBROW TEXT
        </p>
        <h1 id="headline">Lo-Fi Dummy Headline Goes Here</h1>
        <p className={styles.landingCopy}>
          Placeholder supporting copy for the dummy landing page. This text
          stands in for real messaging until content is finalized.
        </p>
        <div id="actions" className={styles.landingActions}>
          <Link href="/auth">Get Started</Link>
          <a href="#media">Learn More</a>
        </div>
        <div id="media" className={styles.mediaPlaceholder}>
          IMAGE PLACEHOLDER
        </div>
      </section>
    </main>
  );
}
