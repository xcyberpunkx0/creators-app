"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { Icon } from "@/components/ui/Icon";
import { validUsername, suggestUsernames } from "./username";
import { Crop } from "./Crop";
import { useRouter } from "next/navigation";
import { saveProfile, pendingProfile, updateDraft } from "../auth/auth-service";
import Image from "next/image";
import styles from "./profile.module.css";
const tooLarge = "This file is too large. Please use a PNG or JPG under 5MB.";
export function Profile({
  preview,
  fixture,
}: {
  preview?: string;
  fixture: boolean;
}) {
  const router = useRouter();
  const [draft] = useState(() =>
    !fixture && typeof window !== "undefined"
      ? pendingProfile(sessionStorage)?.draft
      : undefined,
  );
  const populated = Boolean(preview && preview !== "empty");
  const [first, setFirst] = useState(
    populated ? "Aanya" : (draft?.first ?? ""),
  );
  const [last, setLast] = useState(populated ? "Kapoor" : (draft?.last ?? ""));
  const [username, setUsername] = useState(
    populated ? "aanya" : (draft?.username ?? ""),
  );
  useEffect(() => {
    if (!fixture) updateDraft({ first, last, username });
  }, [first, last, username, fixture]);
  const [checked, setChecked] = useState(preview === "taken" ? "aanya" : "");
  const unavailable =
    username === "maya" || (preview === "taken" && username === "aanya");
  useEffect(() => {
    const timer = window.setTimeout(() => setChecked(username), 250);
    return () => window.clearTimeout(timer);
  }, [username]);
  const taken = unavailable && checked === username;
  const invalid = username.length > 0 && !validUsername(username);
  const suggestions = suggestUsernames(first, last);
  const [error, setError] = useState(
    preview === "large"
      ? tooLarge
      : preview === "required"
        ? "A profile photo is required"
        : "",
  );
  const [photo, setPhoto] = useState(
    preview === "photo" ? "/assets/images/profile-crop-photo.png" : "",
  );
  const [source, setSource] = useState(
    preview === "crop" ? "/assets/images/profile-crop-photo.png" : "",
  );
  useEffect(
    () => () => {
      if (source.startsWith("blob:")) URL.revokeObjectURL(source);
    },
    [source],
  );
  const picker = useRef<HTMLInputElement>(null);
  const filled = first.trim() && last.trim() && username.trim();
  const [retry, setRetry] = useState(
    preview === "failed" ? "/assets/images/profile-crop-photo.png" : "",
  );
  function savePhoto(jpeg: string) {
    if (!navigator.onLine) {
      setRetry(jpeg);
      return;
    }
    setPhoto(jpeg);
    setRetry("");
    setSource("");
    setError("");
  }
  if (retry)
    return (
      <div data-crop className={styles.failed}>
        <div className={styles.crop}>
          <h1>Upload failed</h1>
          <p>Check your connection and try again.</p>
          <div role="alert" className={styles.failure}>
            <span>
              <Icon name="upload-failed-warning" width={24} />
            </span>
            Upload failed
          </div>
          <footer>
            <button
              type="button"
              onClick={() => {
                setRetry("");
                setSource("");
              }}
            >
              Cancel
            </button>
            <Button onClick={() => savePhoto(retry)}>Try Again</Button>
          </footer>
        </div>
      </div>
    );
  if (source)
    return (
      <div data-crop>
        <Crop
          source={source}
          onCancel={() => setSource("")}
          onSave={savePhoto}
        />
      </div>
    );
  return (
    <form
      className={styles.body}
      onSubmit={(event) => {
        event.preventDefault();
        if (!filled || invalid || unavailable) return;
        if (!photo) return setError("A profile photo is required");
        if (!fixture) {
          saveProfile({
            first: first.trim(),
            last: last.trim(),
            username: username.trim(),
            photo,
          });
          router.push("/onboarding/website");
        }
      }}
    >
      <h1>Complete your profile</h1>
      <p>This is how fans will see you.</p>
      <div className={styles.photo}>
        <input
          hidden
          onChange={async (event) => {
            const file = event.target.files?.[0];
            event.target.value = "";
            if (!file) return;
            if (file.size >= 5 * 1024 * 1024) setError(tooLarge);
            else if (!["image/png", "image/jpeg"].includes(file.type))
              setError("Please use a PNG or JPG under 5MB.");
            else {
              setError("");
              const url = URL.createObjectURL(file);
              const image = new window.Image();
              image.src = url;
              try {
                await image.decode();
                if (image.naturalWidth < 300 || image.naturalHeight < 300) {
                  setError("Please use an image at least 300 × 300px.");
                  URL.revokeObjectURL(url);
                  return;
                }
                setSource(url);
              } catch {
                setError("Please use a PNG or JPG under 5MB.");
                URL.revokeObjectURL(url);
              }
            }
          }}
          ref={picker}
          type="file"
          accept="image/png,image/jpeg"
          aria-invalid={!!error}
          aria-label="Profile photo"
        />
        {photo ? (
          <button
            type="button"
            className={styles.replace}
            onClick={() => picker.current?.click()}
          >
            <Image src={photo} alt="" unoptimized width={85} height={85} />
            Replace Photo
          </button>
        ) : (
          <button
            type="button"
            data-invalid={!!error}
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
        )}
      </div>
      {error && (
        <div className={styles.error} role="alert" id="photo-error">
          <Icon
            name={
              error === tooLarge
                ? "profile-file-size-warning"
                : "profile-photo-required-warning"
            }
            width={16}
          />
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
            aria-invalid={invalid || taken}
            aria-describedby={invalid || taken ? "taken" : undefined}
            autoComplete="username"
            placeholder="Choose a username"
            value={username}
            onChange={(e) => setUsername(e.target.value.toLowerCase())}
          />
        </label>
        {(invalid || taken) && (
          <>
            <p id="taken" role="alert">
              <Icon name="warning-email" width={14} />
              {invalid
                ? "Use 3–30 characters (a–z, 0–9, dot or underscore)."
                : "This username is already taken."}
            </p>
            {taken && suggestions.length > 0 && (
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
      <Button
        className={error ? styles.muted : photo ? styles.ready : undefined}
        disabled={!filled || invalid}
      >
        Continue
      </Button>
    </form>
  );
}
