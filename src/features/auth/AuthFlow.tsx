"use client";

import { useEffect, useReducer, useRef } from "react";
import { useRouter } from "next/navigation";
import { beginSession, readSession } from "@/lib/session";
import styles from "./auth.module.css";
import { Password } from "./Password";
import { AuthFrame } from "./AuthFrame";
import { Entry } from "./Entry";
import { authReducer, demoEmail, type AuthState } from "./auth-state";
import { beginProfile, hasPendingProfile, isKnownEmail } from "./auth-service";

export function AuthFlow({
  fixture,
  initial = { step: "entry", email: "" },
}: {
  fixture?: boolean;
  initial?: AuthState;
}) {
  const router = useRouter();
  const [state, dispatch] = useReducer(authReducer, initial);
  const signingIn = useRef(false);

  useEffect(() => {
    if (fixture) return;
    if (readSession(sessionStorage)) {
      router.replace("/bookings");
      return;
    }
    if (hasPendingProfile(sessionStorage)) {
      window.history.replaceState(null, "", "/auth?step=profile");
      const timer = window.setTimeout(() => {
        dispatch({ type: "navigate", state: { step: "profile", email: "" } });
      }, 0);
      return () => window.clearTimeout(timer);
    }
    if (new URLSearchParams(window.location.search).has("step")) {
      window.history.replaceState(null, "", "/auth");
    }
    function restore() {
      dispatch({
        type: "restore",
        step: new URLSearchParams(window.location.search).get("step"),
      });
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [fixture, router]);

  function navigate(next: AuthState, replace = false) {
    dispatch({ type: "navigate", state: next });
    if (fixture) return;
    const url = next.step === "entry" ? "/auth" : "/auth?step=" + next.step;
    if (replace) window.history.replaceState(null, "", url);
    else window.history.pushState(null, "", url);
  }

  function openPassword(identity: string) {
    const email = identity.toLowerCase();
    const known = fixture
      ? email === demoEmail
      : isKnownEmail(email, localStorage);
    navigate({ step: known ? "password" : "create-password", email });
  }

  function openProfile(identity: string) {
    if (!fixture) beginProfile(identity, localStorage, sessionStorage);
    navigate({ step: "profile", email: "" }, true);
  }

  function backToEntry() {
    dispatch({ type: "restore", step: null });
    if (!fixture) window.history.replaceState(null, "", "/auth");
  }

  function signIn(email: string) {
    if (fixture) return;
    beginSession(email, sessionStorage);
    router.replace("/bookings");
  }

  return (
    <AuthFrame
      step={
        state.step === "entry" && state.email && !state.invalid
          ? "entryFilled"
          : state.step
      }
    >
      {state.step === "profile" ? (
        <div className={styles.passwordBody}>
          <header>
            <h1>Complete your profile</h1>
          </header>
        </div>
      ) : state.step === "password" || state.step === "create-password" ? (
        <Password
          key={state.step}
          email={state.email}
          create={state.step === "create-password"}
          maskLength={state.maskLength}
          invalid={state.invalid}
          onBack={backToEntry}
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
            if (state.step === "phone") {
              backToEntry();
              return;
            }
            dispatch({ type: "openPhone" });
            if (!fixture)
              window.history.pushState(null, "", "/auth?step=phone");
          }}
          onInvalid={() => dispatch({ type: "invalidEmail" })}
          onContinue={openPassword}
          onSocial={() => {
            if (signingIn.current || fixture) return;
            signingIn.current = true;
            window.setTimeout(() => signIn(demoEmail), 200);
          }}
        />
      )}
    </AuthFrame>
  );
}
