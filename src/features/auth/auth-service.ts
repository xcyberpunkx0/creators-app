import { z } from "zod";
import { demoEmail } from "./auth-state";

const accountsKey = "creators.accounts";
const profileKey = "creators.pendingProfile";
const account = z.object({
  identity: z.union([z.email(), z.string().regex(/^\+91\d{10}$/)]),
  hasProfile: z.boolean(),
});
const accountsSchema = z.object({
  version: z.literal(1),
  accounts: z.array(account),
});
const profileSchema = z.object({
  version: z.literal(1),
  identity: account.shape.identity,
  draft: z
    .object({ first: z.string(), last: z.string(), username: z.string() })
    .optional(),
});

function readAccounts(storage: Storage) {
  try {
    const result = accountsSchema.safeParse(
      JSON.parse(storage.getItem(accountsKey) ?? "null"),
    );
    return result.success ? result.data.accounts : [];
  } catch {
    return [];
  }
}

export function isKnownEmail(email: string, storage: Storage) {
  return (
    email === demoEmail ||
    readAccounts(storage).some(({ identity }) => identity === email)
  );
}

export function isValidEmail(email: string) {
  return z.email().safeParse(email).success;
}

export function strongPassword(value: string) {
  return (
    value.length >= 8 &&
    /[a-z]/i.test(value) &&
    /\d/.test(value) &&
    /[^a-z\d\s]/i.test(value)
  );
}

export function verifyPassword(email: string, value: string) {
  return email === demoEmail ? value === "Creator@123" : strongPassword(value);
}

export function beginProfile(
  identity: string,
  accounts: Storage,
  session: Storage,
) {
  const saved = readAccounts(accounts);
  if (!saved.some((account) => account.identity === identity)) {
    saved.push({ identity, hasProfile: false });
    accounts.setItem(
      accountsKey,
      JSON.stringify({ version: 1, accounts: saved }),
    );
  }
  session.setItem(
    profileKey,
    JSON.stringify(profileSchema.parse({ version: 1, identity })),
  );
}

export function pendingProfile(storage: Storage) {
  try {
    return profileSchema.safeParse(
      JSON.parse(storage.getItem(profileKey) ?? "null"),
    ).data;
  } catch {
    return undefined;
  }
}

export function pendingIdentity(storage: Storage) {
  return pendingProfile(storage)?.identity;
}
export function updateDraft(draft?: z.infer<typeof profileSchema>["draft"]) {
  const current = pendingProfile(sessionStorage);
  if (current)
    sessionStorage.setItem(profileKey, JSON.stringify({ ...current, draft }));
}
export function accountComplete(identity: string) {
  return readAccounts(localStorage).some(
    (item) => item.identity === identity && item.hasProfile,
  );
}
const profile = z.object({
  first: z.string(),
  last: z.string(),
  username: z.string(),
  photo: z.string().startsWith("data:image/jpeg;base64,"),
});
const savedProfile = z.object({ version: z.literal(1), profile });
export function saveProfile(data: z.infer<typeof profile>) {
  const identity = pendingIdentity(sessionStorage);
  if (!identity) return;
  localStorage.setItem(
    "creators.profile." + identity,
    JSON.stringify(savedProfile.parse({ version: 1, profile: data })),
  );
  updateDraft();
}
export function readProfile(identity: string) {
  try {
    return savedProfile.safeParse(
      JSON.parse(
        localStorage.getItem("creators.profile." + identity) ?? "null",
      ),
    ).data?.profile;
  } catch {
    return undefined;
  }
}
export function finishProfile(identity: string) {
  const accounts = readAccounts(localStorage);
  const current = accounts.find((item) => item.identity === identity);
  if (!current || !readProfile(identity)) return false;
  current.hasProfile = true;
  localStorage.setItem(accountsKey, JSON.stringify({ version: 1, accounts }));
  sessionStorage.removeItem(profileKey);
  return true;
}
