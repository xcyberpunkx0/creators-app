"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { beginSession } from "@/lib/session";
import { sessionStart } from "@/lib/clock";
import { Profile } from "@/features/onboarding/Profile";
import { Password } from "./Password";
import { AuthFrame } from "./AuthFrame";
import { Entry } from "./Entry";
import { OtpStep } from "./OtpStep";
import { Recovery } from "./Recovery";
import { demoEmail, emptyEntry, type AuthState } from "./auth-state";
import { accountComplete, beginProfile, isKnownEmail } from "./auth-service";
import { useAuthSteps } from "./useAuthSteps";

export function AuthFlow({
  fixture = false,
  initial = emptyEntry,
}: {
  fixture?: boolean;
  initial?: AuthState;
}) {
  const router = useRouter();
  const { state, ready, dispatch, navigate } = useAuthSteps(initial, fixture);
  const socialTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(socialTimer.current), []);

  function openPassword(identity: string) {
    const email = identity.toLowerCase();
    const known = fixture
      ? email === demoEmail
      : isKnownEmail(email, localStorage);
    navigate({ step: known ? "password" : "create-password", email });
  }

  function openProfile(identity: string) {
    if (!fixture && accountComplete(identity)) return signIn(identity);
    if (!fixture) beginProfile(identity, localStorage, sessionStorage);
    navigate({ step: "profile" }, "replace");
  }

  function backToEntry(email: string) {
    navigate({ step: "entry", email }, "back");
  }

  function signIn(email: string) {
    if (fixture) return;
    beginSession(email, sessionStorage);
    const path = sessionStorage.getItem("creators.return");
    sessionStorage.removeItem("creators.return");
    router.replace(
      path && /^\/(bookings|dashboard)(\/[a-z0-9-]+)*$/.test(path)
        ? path
        : "/bookings",
    );
  }

  if (!ready) return <main aria-busy="true" />;

  return (
    <AuthFrame
      live={!fixture}
      step={
        fixture &&
        initial.step === "entry" &&
        initial.email &&
        !initial.invalid &&
        state.step === "entry"
          ? "entryFilled"
          : state.step
      }
    >
      {state.step === "profile" ? (
        <Profile preview={state.preview} fixture={fixture} />
      ) : state.step === "otp" ? (
        <OtpStep
          phone={state.phone}
          sentAt={state.sentAt}
          previewCode={state.previewCode}
          invalid={state.invalid}
          fixture={fixture}
          onBack={() =>
            navigate(
              { step: "phone", email: state.email, phone: state.phone },
              "back",
            )
          }
          onResend={(sentAt) =>
            dispatch({ type: "navigate", state: { ...state, sentAt } })
          }
          onVerified={() => openProfile("+91" + state.phone)}
        />
      ) : state.step === "recovery" || state.step === "recovery-inbox" ? (
        <Recovery
          key={state.step}
          email={state.email}
          inbox={state.step === "recovery-inbox"}
          onBack={() =>
            navigate(
              {
                step: state.step === "recovery-inbox" ? "recovery" : "password",
                email: state.email,
              },
              "back",
            )
          }
          onEdit={() => navigate({ step: "entry", email: state.email })}
          onSend={() =>
            navigate({ step: "recovery-inbox", email: state.email })
          }
          onLogin={() => navigate({ step: "password", email: state.email })}
        />
      ) : state.step === "password" || state.step === "create-password" ? (
        <Password
          key={state.step}
          email={state.email}
          create={state.step === "create-password"}
          maskLength={state.maskLength}
          invalid={state.invalid}
          onBack={() => backToEntry(state.email)}
          onRecover={() => navigate({ step: "recovery", email: state.email })}
          onLogin={() => {
            if (state.email === demoEmail) signIn(state.email);
            else openProfile(state.email);
          }}
        />
      ) : (
        <Entry
          value={state.step === "phone" ? state.phone : state.email}
          phone={state.step === "phone"}
          invalid={state.step === "entry" && !!state.invalid}
          onEmail={(email) => dispatch({ type: "editEmail", email })}
          onPhone={(phone) => dispatch({ type: "editPhone", phone })}
          onSwitch={() => {
            if (socialTimer.current !== undefined) return;
            if (state.step === "phone") backToEntry(state.email);
            else navigate({ step: "phone", email: state.email, phone: "" });
          }}
          onInvalid={() => dispatch({ type: "invalidEmail" })}
          onContinue={(identity) => {
            if (socialTimer.current !== undefined) return;
            if (state.step === "phone") {
              navigate({
                step: "otp",
                email: state.email,
                phone: identity,
                sentAt: sessionStart(),
              });
            } else openPassword(identity);
          }}
          onSocial={() => {
            if (socialTimer.current !== undefined || fixture) return;
            socialTimer.current = window.setTimeout(
              () => signIn(demoEmail),
              200,
            );
          }}
        />
      )}
    </AuthFrame>
  );
}
