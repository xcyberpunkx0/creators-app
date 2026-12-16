import { z } from "zod";
import { sessionStart } from "./clock";
const schema = z.object({
  version: z.literal(1),
  email: z.email(),
  startedAt: z.number().finite(),
});
const key = "creators.session";
export function readSession(storage: Pick<Storage, "getItem">) {
  try {
    const result = schema.safeParse(JSON.parse(storage.getItem(key) || "null"));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}
export function beginSession(email: string, storage: Pick<Storage, "setItem">) {
  storage.setItem(
    key,
    JSON.stringify(
      schema.parse({ version: 1, email, startedAt: sessionStart() }),
    ),
  );
}
