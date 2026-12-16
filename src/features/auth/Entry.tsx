"use client";
import styles from "./auth.module.css";
import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { FieldError } from "./FieldError";
import { isValidEmail } from "./auth-service";

export function Entry({
  value,
  phone,
  invalid,
  onEmail,
  onPhone,
  onSwitch,
  onInvalid,
  onContinue,
  onSocial,
}: {
  value: string;
  phone: boolean;
  invalid: boolean;
  onEmail: (email: string) => void;
  onPhone: (phone: string) => void;
  onSwitch: () => void;
  onInvalid: () => void;
  onContinue: (identity: string) => void;
  onSocial: () => void;
}) {
  const canSubmit = phone ? value.length === 10 : Boolean(value.trim());
  return (
    <>
      <div className={styles.entryBody}>
        <Image
          src="/assets/images/checkerboard-logo.png"
          width={72}
          height={72}
          alt=""
          className={styles.authLogo}
        />
        <header className={styles.entryHeader}>
          <h1>Welcome to Creators.app</h1>
          <p>Please sign in or sign up below.</p>
        </header>
        <form
          className={styles.authForm}
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (!canSubmit) return;
            if (phone || isValidEmail(value.trim())) {
              onContinue(value.trim());
            } else onInvalid();
          }}
        >
          <div className={styles.fieldRow}>
            <label htmlFor="identity">
              {phone ? "Mobile number" : "Email"}
            </label>
            <button type="button" onClick={onSwitch}>
              <Icon
                name={phone ? "email-envelope" : "mobile-phone"}
                width={phone ? 13 : 9}
                height={phone ? 10 : 14}
              />
              {phone ? "Use Email" : "Use Mobile Number"}
            </button>
          </div>
          <TextField
            id="identity"
            type={phone ? "tel" : "email"}
            autoComplete={phone ? "tel" : "email"}
            placeholder={phone ? "+91 00000 00000" : "you@email.com"}
            value={phone ? formatPhone(value) : value}
            aria-invalid={invalid}
            aria-describedby={invalid ? "identity-error" : undefined}
            onChange={(event) => {
              if (phone) onPhone(phoneDigits(event.target.value));
              else onEmail(event.target.value);
            }}
          />
          {invalid && (
            <FieldError id="identity-error">
              Please enter a valid email address.
            </FieldError>
          )}
          <Button disabled={!canSubmit}>
            {phone ? "Send Code" : "Continue with Email"}
          </Button>
        </form>
      </div>
      {!phone && (
        <div className={styles.social}>
          {["Google", "Apple"].map((provider) => (
            <button key={provider} onClick={onSocial}>
              <Icon name={provider.toLowerCase()} width={20} />
              Sign in with {provider}
            </button>
          ))}
        </div>
      )}
    </>
  );
}

function phoneDigits(input: string) {
  const digits = input.replace(/\D/g, "");
  const hasCountryCode =
    input.trim().startsWith("+91") ||
    (digits.length === 12 && digits.startsWith("91"));
  return (hasCountryCode ? digits.slice(2) : digits).slice(0, 10);
}

export function formatPhone(digits: string) {
  if (!digits) return "";
  return ["+91", digits.slice(0, 5), digits.slice(5)].filter(Boolean).join(" ");
}
