"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Icon } from "@/components/ui/Icon";
import styles from "./profile.module.css";
export function Profile({ preview }: { preview?: string; fixture: boolean }) {
  const populated = Boolean(preview && preview !== "empty");
  const [first, setFirst] = useState(populated ? "Aanya" : "");
  const [last, setLast] = useState(populated ? "Kapoor" : "");
  const [username, setUsername] = useState(populated ? "aanya" : "");
  const [checked, setChecked] = useState(preview === "taken" ? "aanya" : "");
  const unavailable =
    username.toLowerCase() === "maya" ||
    (preview === "taken" && username === "aanya");
  useEffect(() => {
    const timer = window.setTimeout(() => setChecked(username), 250);
    return () => window.clearTimeout(timer);
  }, [username]);
  const taken = unavailable && checked === username;
  const given = first.toLowerCase().replace(/\s/g, "");
  const family = last.toLowerCase().replace(/\s/g, "");
  const suggestions =
    given && family
      ? [given + "." + family, given + "_" + family[0], "its" + given]
      : [];
  const [error, setError] = useState(
    preview === "required" ? "A profile photo is required" : "",
  );
  const picker = useRef<HTMLInputElement>(null);
  const filled = first.trim() && last.trim() && username.trim();
  return (
    <form
      className={styles.body}
      onSubmit={(event) => {
        event.preventDefault();
        if (filled && !unavailable) setError("A profile photo is required");
      }}
    >
      <h1>Complete your profile</h1>
      <p>This is how fans will see you.</p>
      <div className={styles.photo}>
        <input
          hidden
          ref={picker}
          type="file"
          accept="image/png,image/jpeg"
          aria-label="Profile photo"
        />
        <button
          type="button"
          aria-invalid={!!error}
          aria-describedby={error ? "photo-error" : undefined}
          aria-label="Add photo"
          onClick={() => picker.current?.click()}
          className={styles.avatar}
        >
          <Icon name="profile-placeholder" width={30} height={37.5} />
          <span>
            <Icon name="profile-add-photo-plus" width={7} />
          </span>
        </button>
      </div>
      {error && (
        <div className={styles.error} role="alert" id="photo-error">
          <Icon name="profile-photo-required-warning" width={16} />
          {error}
        </div>
      )}
      <div className={styles.names}>
        <label>
          First Name
          <TextField
            autoComplete="given-name"
            placeholder="First name"
            value={first}
            onChange={(e) => setFirst(e.target.value)}
          />
        </label>
        <label>
          Last Name
          <TextField
            autoComplete="family-name"
            placeholder="Last name"
            value={last}
            onChange={(e) => setLast(e.target.value)}
          />
        </label>
      </div>
      <div className={styles.handle}>
        <label>
          Username
          <TextField
            aria-invalid={taken}
            aria-describedby={taken ? "taken" : undefined}
            autoComplete="username"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </label>
        {taken && (
          <>
            <p id="taken" role="alert">
              <Icon name="warning-email" width={14} />
              This username is already taken.
            </p>
            {suggestions.length > 0 && (
              <div>
                Try:{" "}
                {suggestions.map((name) => (
                  <button
                    type="button"
                    key={name}
                    onClick={() => setUsername(name)}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
      <small>creators.app/{username || "username"}</small>
      <Button className={error ? styles.muted : undefined} disabled={!filled}>
        Continue
      </Button>
    </form>
  );
}
