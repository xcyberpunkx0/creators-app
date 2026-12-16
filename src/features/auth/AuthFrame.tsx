import styles from "./auth.module.css";
import { Landing } from "@/components/layout/Landing";
import type { AuthState } from "./auth-state";

export function AuthFrame({
  live = false,
  children,
  step,
}: {
  live?: boolean;
  children: React.ReactNode;
  step: AuthState["step"] | "entryFilled";
}) {
  return (
    <main
      className={[
        styles.authStage,
        live && step === "entry" && styles.liveEntry,
        styles[step],
        !["entry", "entryFilled", "phone"].includes(step) &&
          styles.stepBackdrop,
      ]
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
