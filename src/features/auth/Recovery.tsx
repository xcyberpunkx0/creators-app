"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { IdentitySummary } from "./IdentitySummary";
import { StepBack } from "./StepBack";
import styles from "./auth.module.css";

export function Recovery({
  email,
  inbox,
  onBack,
  onEdit,
  onSend,
  onLogin,
}: {
  email: string;
  inbox: boolean;
  onBack: () => void;
  onEdit: () => void;
  onSend: () => void;
  onLogin: () => void;
}) {
  const [resent, setResent] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function resend() {
    if (timer.current !== undefined) return;
    setResent(true);
    timer.current = window.setTimeout(() => {
      timer.current = undefined;
      setResent(false);
    }, 30_000);
  }

  return (
    <form
      className={styles.passwordBody}
      onSubmit={(event) => {
        event.preventDefault();
        if (inbox) onLogin();
        else onSend();
      }}
    >
      <StepBack onBack={onBack} />
      <IdentitySummary identity={email} onEdit={onEdit} />
      <header>
        <h1>{inbox ? "Check your inbox" : "Reset your password"}</h1>
        <p className={styles.recoveryCopy}>
          {inbox
            ? `We've sent a password reset link to ${email}.`
            : "We'll send a reset link to the email above."}
        </p>
      </header>
      <Button>{inbox ? "Back to Log In" : "Send Reset Link"}</Button>
      {inbox && (
        <div className={styles.resetLink}>
          {resent ? (
            <p role="status">Reset link sent again.</p>
          ) : (
            <p>
              Didn&apos;t get it?{" "}
              <button type="button" onClick={resend}>
                Resend link
              </button>
            </p>
          )}
        </div>
      )}
    </form>
  );
}
