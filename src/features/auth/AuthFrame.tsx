import styles from "./auth.module.css";
import { Landing } from "@/components/layout/Landing";

export function AuthFrame({
  children,
  step,
}: {
  children: React.ReactNode;
  step: "entry" | "password";
}) {
  return (
    <main
      className={[styles.authStage, step === "password" && styles.password]
        .filter(Boolean)
        .join(" ")}
    >
      <div className={styles.authBackdrop} inert aria-hidden>
        <Landing />
      </div>
      <div className={styles.authPlane}>
        <section className={styles.authCard}>{children}</section>
      </div>
    </main>
  );
}
