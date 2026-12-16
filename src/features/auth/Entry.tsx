"use client";
import styles from "./auth.module.css";
import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { FieldError } from "./FieldError";

export function Entry({
  email,
  invalid,
  onEmail,
  onInvalid,
  onContinue,
  onSocial,
}: {
  email: string;
  invalid: boolean;
  onEmail: (email: string) => void;
  onInvalid: () => void;
  onContinue: (email: string) => void;
  onSocial: () => void;
}) {
  const [phone, setPhone] = useState(false);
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
            if (!phone && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
              onContinue(email.trim());
            } else onInvalid();
          }}
        >
          <div className={styles.fieldRow}>
            <label htmlFor="identity">
              {phone ? "Mobile Number" : "Email"}
            </label>
            <button
              type="button"
              onClick={() => {
                setPhone(!phone);
                onEmail("");
              }}
            >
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
            placeholder={phone ? "+91 98765 43210" : "you@email.com"}
            value={email}
            aria-invalid={invalid}
            aria-describedby={invalid ? "identity-error" : undefined}
            onChange={(event) => onEmail(event.target.value)}
          />
          {invalid && (
            <FieldError id="identity-error">
              {phone
                ? "Mobile verification is unavailable."
                : "Please enter a valid email address."}
            </FieldError>
          )}
          <Button disabled={!email.trim()}>
            Continue with {phone ? "Mobile Number" : "Email"}
          </Button>
        </form>
      </div>
      <div className={styles.social}>
        {["Google", "Apple"].map((provider) => (
          <button key={provider} onClick={onSocial}>
            <Icon name={provider.toLowerCase()} width={20} />
            Sign in with {provider}
          </button>
        ))}
      </div>
    </>
  );
}
