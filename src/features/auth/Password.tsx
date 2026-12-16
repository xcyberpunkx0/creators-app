"use client";
import styles from "./auth.module.css";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Icon } from "@/components/ui/Icon";
export function Password({
  email,
  maskLength = 0,
  onBack,
  onLogin,
}: {
  email: string;
  maskLength?: number;
  onBack: () => void;
  onLogin: () => void;
}) {
  const [value, setValue] = useState("");
  const [visible, setVisible] = useState(false);
  const [error, setError] = useState("");
  return (
    <form
      className={styles.passwordBody}
      onSubmit={(event) => {
        event.preventDefault();
        const valid =
          email.toLowerCase() === "aanya@example.com" &&
          value === "Creator@123";
        setValue("");
        if (valid) onLogin();
        else setError("Incorrect password. Try again or reset it.");
      }}
    >
      <button
        type="button"
        aria-label="Back"
        onClick={onBack}
        className={styles.back}
      >
        <Icon name="auth-arrow-left" width={16} />
      </button>
      <div className={styles.summaryRow}>
        <span>{email}</span>
        <button type="button" onClick={onBack}>
          Edit
        </button>
      </div>
      <header>
        <h1>Enter your password</h1>
        <p>Welcome back! Enter your password to continue.</p>
      </header>
      <div>
        <div className={styles.passwordInput}>
          <label htmlFor="password" className="sr-only">
            Enter your password
          </label>
          <TextField
            id="password"
            type={visible ? "text" : "password"}
            autoComplete="current-password"
            placeholder={
              maskLength ? "•".repeat(maskLength) : "Enter your password"
            }
            data-masked={maskLength ? true : undefined}
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              setError("");
            }}
          />
          <button
            type="button"
            aria-label="Show password"
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
          >
            <Icon name="password-eye" width={18.75} height={12.5} />
          </button>
        </div>
        <button
          className={styles.forgot}
          type="button"
          onClick={() => setError("Password recovery is unavailable.")}
        >
          Forgot password?
        </button>
        {error && <p role="alert">{error}</p>}
      </div>
      <Button disabled={!value && !maskLength}>Log In</Button>
    </form>
  );
}
