"use client";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Icon } from "@/components/ui/Icon";
import styles from "./profile.module.css";
export function Profile({ preview }: { preview?: string; fixture: boolean }) {
  const populated = Boolean(preview && preview !== "empty");
  const [first, setFirst] = useState(populated ? "Aanya" : "");
  const [last, setLast] = useState(populated ? "Kapoor" : "");
  const [username, setUsername] = useState(populated ? "aanya" : "");
  const picker = useRef<HTMLInputElement>(null);
  const filled = first.trim() && last.trim() && username.trim();
  return (
    <form className={styles.body} onSubmit={(event) => event.preventDefault()}>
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
      <label>
        Username
        <TextField
          autoComplete="username"
          placeholder="Choose a username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </label>
      <small>creators.app/{username || "username"}</small>
      <Button disabled={!filled}>Continue</Button>
    </form>
  );
}
