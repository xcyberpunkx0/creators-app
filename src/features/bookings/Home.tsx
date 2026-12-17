import styles from "./home.module.css";
export function Home() {
  return (
    <main className={styles.home}>
      <h1>Good afternoon, Aanya</h1>
      <p>Here’s what’s happening with your page today.</p>
      <div aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <section key={i}>
            <i />
            <i />
          </section>
        ))}
        {[0, 1].map((i) => (
          <article key={i}>
            <i />
            <i />
            <i />
            <i />
            <i />
            <i />
          </article>
        ))}
      </div>
    </main>
  );
}
