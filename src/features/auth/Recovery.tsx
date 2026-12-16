import { Button } from "@/components/ui/Button";
import { IdentitySummary } from "./IdentitySummary";
import { StepBack } from "./StepBack";
import styles from "./auth.module.css";

export function Recovery({
  email,
  onBack,
  onEdit,
  onSend,
}: {
  email: string;
  onBack: () => void;
  onEdit: () => void;
  onSend: () => void;
}) {
  return (
    <form
      className={styles.passwordBody}
      onSubmit={(event) => {
        event.preventDefault();
        onSend();
      }}
    >
      <StepBack onBack={onBack} />
      <IdentitySummary identity={email} onEdit={onEdit} />
      <header>
        <h1>Reset your password</h1>
        <p>We&apos;ll send a reset link to the email above.</p>
      </header>
      <Button>Send Reset Link</Button>
    </form>
  );
}
