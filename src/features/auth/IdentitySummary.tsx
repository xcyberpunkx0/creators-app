import styles from "./auth.module.css";

export function IdentitySummary({
  identity,
  onEdit,
}: {
  identity: string;
  onEdit: () => void;
}) {
  return (
    <div className={styles.summaryRow}>
      <span>{identity}</span>
      <button type="button" onClick={onEdit}>
        Edit
      </button>
    </div>
  );
}
