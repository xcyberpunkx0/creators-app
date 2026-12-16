"use client";
import styles from "./auth.module.css";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Icon } from "@/components/ui/Icon";
import { FieldError } from "./FieldError";
import { strongPassword, verifyPassword } from "./auth-service";

export function Password({
  email,
  create = false,
  maskLength: initialMask = 0,
  invalid = false,
  onBack,
  onLogin,
}: {
  email: string;
  create?: boolean;
  maskLength?: number;
  invalid?: boolean;
  onBack: () => void;
  onLogin: () => void;
}) {
  const [value, setValue] = useState(create && invalid ? "weak123" : "");
  const [visible, setVisible] = useState(create && invalid);
  const [maskLength, setMaskLength] = useState(initialMask);
  const [loginError, setLoginError] = useState(
    !create && invalid ? "Incorrect password. Try again or reset it." : "",
  );
  const title = create ? "Create a password" : "Enter your password";
  const strong = strongPassword(value);
  const error = create
    ? value && !strong
      ? "Password must be 8+ characters and include a letter, a number, and a symbol."
      : ""
    : loginError;
  const canSubmit = create
    ? strong || Boolean(maskLength)
    : Boolean(value || maskLength);
  return (
    <form
      className={styles.passwordBody}
      onSubmit={(event) => {
        event.preventDefault();
        if (!value || !canSubmit) return;
        const valid = create || verifyPassword(email, value);
        setValue("");
        if (valid) onLogin();
        else {
          setMaskLength(value.length);
          setLoginError("Incorrect password. Try again or reset it.");
        }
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
        <h1>{title}</h1>
        <p>
          {create
            ? "You're creating a new Creators.app account."
            : "Welcome back! Enter your password to continue."}
        </p>
      </header>
      <div>
        <div className={styles.passwordInput}>
          <label htmlFor="password" className="sr-only">
            {title}
          </label>
          <TextField
            id="password"
            type={visible ? "text" : "password"}
            autoComplete={create ? "new-password" : "current-password"}
            placeholder={maskLength ? "•".repeat(maskLength) : title}
            data-masked={maskLength ? true : undefined}
            value={value}
            aria-invalid={!!error}
            aria-describedby={
              error ? "password-error" : create ? "password-hint" : undefined
            }
            onChange={(event) => {
              setValue(event.target.value);
              setMaskLength(0);
              setLoginError("");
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
        {error && <FieldError id="password-error">{error}</FieldError>}
        {create && !error && (
          <p className={styles.passwordHint} id="password-hint">
            Use 8+ characters with a mix of letters, numbers &amp; symbols.
          </p>
        )}
        {!create && (
          <button
            className={styles.forgot}
            type="button"
            onClick={() => setLoginError("Password recovery is unavailable.")}
          >
            Forgot password?
          </button>
        )}
      </div>
      <Button disabled={!canSubmit}>
        {create ? "Create Account" : "Log In"}
      </Button>
    </form>
  );
}
