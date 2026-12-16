"use client";

import { useRef } from "react";
import { TextField } from "./TextField";
import styles from "./controls.module.css";

export const otpLength = 6;

export function OtpInput({
  digits,
  onChange,
  invalid = false,
  describedBy,
}: {
  digits: string[];
  onChange: (digits: string[]) => void;
  invalid?: boolean;
  describedBy?: string;
}) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  function update(index: number, text: string) {
    const numbers = text.replace(/\D/g, "").slice(0, otpLength);
    if (text && !numbers) return;
    const start = numbers.length === otpLength ? 0 : index;
    const next = [...digits];
    if (numbers) {
      for (const [offset, digit] of [...numbers].entries()) {
        if (start + offset >= otpLength) break;
        next[start + offset] = digit;
      }
    } else {
      next[index] = "";
    }
    onChange(next);
    if (numbers)
      inputs.current[Math.min(start + numbers.length, otpLength - 1)]?.focus();
  }

  return (
    <div
      className={styles.otpInputs}
      role="group"
      aria-label="Verification code"
    >
      {digits.map((digit, index) => (
        <TextField
          key={index}
          ref={(input) => {
            inputs.current[index] = input;
          }}
          aria-label={`Digit ${index + 1} of ${otpLength}`}
          aria-invalid={invalid}
          aria-describedby={describedBy}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          value={digit}
          onFocus={(event) => event.currentTarget.select()}
          onChange={(event) => update(index, event.currentTarget.value)}
          onPaste={(event) => {
            event.preventDefault();
            update(index, event.clipboardData.getData("text"));
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" && index > 0) {
              event.preventDefault();
              inputs.current[index - 1]?.focus();
            } else if (event.key === "ArrowRight" && index < otpLength - 1) {
              event.preventDefault();
              inputs.current[index + 1]?.focus();
            } else if (event.key === "Backspace" && !digit && index > 0) {
              event.preventDefault();
              update(index - 1, "");
              inputs.current[index - 1]?.focus();
            }
          }}
        />
      ))}
    </div>
  );
}
