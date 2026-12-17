import { z } from "zod";
import { sessionStart } from "./clock";
const schema = z
  .object({
    version: z.literal(1),
    email: z.email().optional(),
    phone: z
      .string()
      .regex(/^\+91\d{10}$/)
      .optional(),
    startedAt: z.number().finite(),
  })
  .refine((data) => Boolean(data.email) !== Boolean(data.phone));
const key = "creators.session";
export function readSession(storage: Pick<Storage, "getItem">) {
  try {
    const result = schema.safeParse(JSON.parse(storage.getItem(key) || "null"));
    return result.success ? result.data : null;
  } catch {
    return null;
  }
}
export function beginSession(
  identity: string,
  storage: Pick<Storage, "setItem">,
  elapsedMinutes = 0,
) {
  storage.setItem(
    key,
    JSON.stringify(
      schema.parse({
        version: 1,
        ...(identity.startsWith("+")
          ? { phone: identity }
          : { email: identity }),
        startedAt: sessionStart() - elapsedMinutes * 60000,
      }),
    ),
  );
}
