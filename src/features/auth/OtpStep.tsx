"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { OtpInput, otpLength } from "@/components/ui/OtpInput";
import { sessionStart } from "@/lib/clock";
import { formatPhone } from "./Entry";
import { StepBack } from "./StepBack";
import styles from "./auth.module.css";

const resendSeconds = 30;
const emptyCode = () => Array<string>(otpLength).fill("");

export function OtpStep({
  phone,
  sentAt,
  previewCode,
  fixture,
  onBack,
  onResend,
  onVerified,
}: {
  phone: string;
  sentAt: number;
  previewCode?: string;
  fixture: boolean;
  onBack: () => void;
  onResend: (sentAt: number) => void;
  onVerified: () => void;
}) {
  const [digits, setDigits] = useState(() =>
    previewCode ? [...previewCode] : emptyCode(),
  );
  const [remaining, setRemaining] = useState(resendSeconds);
  const [incorrect, setIncorrect] = useState(false);
  const codeComplete = digits.every(Boolean);

  useEffect(() => {
    if (fixture) return;
    const update = () =>
      setRemaining(
        Math.max(
          0,
          resendSeconds - Math.floor((sessionStart() - sentAt) / 1000),
        ),
      );
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 250);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(timer);
    };
  }, [fixture, sentAt]);

  return (
    <form
      className={styles.passwordBody}
      onSubmit={(event) => {
        event.preventDefault();
        if (!codeComplete) return;
        const valid = digits.join("") === "482916";
        setDigits(emptyCode());
        if (valid) onVerified();
        else setIncorrect(true);
      }}
    >
      <StepBack onBack={onBack} />
      <header>
        <h1>Enter verification code</h1>
        <p>We sent a 6-digit code to {formatPhone(phone)}.</p>
      </header>
      <OtpInput
        digits={digits}
        invalid={incorrect}
        onChange={(next) => {
          setDigits(next);
          setIncorrect(false);
        }}
      />
      <p className={styles.resend}>
        Didn't get a code?{" "}
        {remaining > 0 ? (
          <span>Resend in 00:{String(remaining).padStart(2, "0")}</span>
        ) : (
          <button
            type="button"
            onClick={() => {
              setDigits(emptyCode());
              setIncorrect(false);
              setRemaining(resendSeconds);
              onResend(sessionStart());
            }}
          >
            Resend
          </button>
        )}
      </p>
      <Button disabled={!codeComplete}>Verify</Button>
    </form>
  );
}
