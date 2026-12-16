"use client";
import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { beginSession } from "@/lib/session";
import { Password } from "./Password";
import { AuthFrame } from "./AuthFrame";
import { Entry } from "./Entry";

type Fixture = "3a" | "3b";
function Flow({ fixture }: { fixture?: Fixture }) {
  const router = useRouter();
  const query = useSearchParams();
  const [email, setEmail] = useState(
    fixture === "3b" ? "aanya@example.com" : "",
  );
  const [previewPassword, setPreviewPassword] = useState(fixture === "3b");
  const password =
    Boolean(email) &&
    (fixture ? previewPassword : query.get("step") === "password");
  function changeStep(next: boolean) {
    if (fixture) setPreviewPassword(next);
    else router.push(next ? "/auth?step=password" : "/auth");
  }
  return (
    <AuthFrame step={password ? "password" : "entry"}>
      {password ? (
        <Password
          email={email}
          onBack={() => changeStep(false)}
          onLogin={() => {
            if (!fixture) beginSession(email, sessionStorage);
            router.push(fixture ? "/states/C1" : "/bookings");
          }}
        />
      ) : (
        <Entry
          onContinue={(value) => {
            setEmail(value);
            changeStep(true);
          }}
        />
      )}
    </AuthFrame>
  );
}
export function AuthFlow({ fixture }: { fixture?: Fixture }) {
  return (
    <Suspense>
      <Flow fixture={fixture} />
    </Suspense>
  );
}
