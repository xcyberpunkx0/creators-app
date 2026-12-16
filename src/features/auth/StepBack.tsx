import { Icon } from "@/components/ui/Icon";
import styles from "./auth.module.css";

export function StepBack({ onBack }: { onBack: () => void }) {
  return (
    <button
      type="button"
      aria-label="Back"
      onClick={onBack}
      className={styles.back}
    >
      <Icon name="auth-arrow-left" width={16} />
    </button>
  );
}
