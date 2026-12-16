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

export function hasPendingProfile(storage: Storage) {
  try {
    return profileSchema.safeParse(
      JSON.parse(storage.getItem(profileKey) ?? "null"),
    ).success;
  } catch {
    return false;
  }
}
