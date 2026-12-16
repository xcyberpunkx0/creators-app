"use client";

import { useEffect, useReducer, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { readSession } from "@/lib/session";
import { authReducer, emptyEntry, type AuthState } from "./auth-state";
import { hasPendingProfile } from "./auth-service";

function stepUrl(state: AuthState) {
  return state.step === "entry" ? "/auth" : "/auth?step=" + state.step;
}

export function useAuthSteps(initial: AuthState, fixture: boolean) {
  const router = useRouter();
  const [state, dispatch] = useReducer(authReducer, initial);
  const [ready, setReady] = useState(fixture);
  const history = useRef<AuthState[]>([]);
  const index = useRef(0);

  useEffect(() => {
    if (fixture) return;
    if (readSession(sessionStorage)) {
      router.replace("/bookings");
      return;
    }
    const initialStep: AuthState = hasPendingProfile(sessionStorage)
      ? { step: "profile" }
      : emptyEntry;
    index.current = 0;
    history.current = [initialStep];
    const timer = window.setTimeout(() => {
      // Let the App Router install its history handlers before marking this entry.
      window.history.replaceState({ authIndex: 0 }, "", stepUrl(initialStep));
      dispatch({ type: "navigate", state: initialStep });
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [fixture, router]);

  useEffect(() => {
    if (fixture || !ready) return;
    function restore(event: PopStateEvent) {
      if (window.location.pathname !== "/auth") return;
      if (state.step === "profile") {
        window.history.replaceState(null, "", stepUrl(state));
        return;
      }
      history.current[index.current] = state;
      const nextIndex: unknown = event.state?.authIndex;
      const saved =
        typeof nextIndex === "number" ? history.current[nextIndex] : undefined;
      if (
        saved &&
        typeof nextIndex === "number" &&
        stepUrl(saved) === window.location.pathname + window.location.search
      ) {
        index.current = nextIndex;
        dispatch({ type: "navigate", state: saved });
        return;
      }
      index.current = 0;
      history.current = [emptyEntry];
      window.history.replaceState({ authIndex: 0 }, "", stepUrl(emptyEntry));
      dispatch({ type: "navigate", state: emptyEntry });
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [fixture, ready, state]);

  function navigate(
    next: AuthState,
    mode: "push" | "back" | "replace" = "push",
  ) {
    if (fixture) {
      dispatch({ type: "navigate", state: next });
      return;
    }
    const current = index.current;
    if (mode === "back" && history.current[current - 1]?.step === next.step) {
      history.current[current - 1] = next;
      window.history.back();
      return;
    }
    history.current[current] = state;
    dispatch({ type: "navigate", state: next });
    if (mode === "push") {
      index.current = current + 1;
      history.current.length = index.current + 1;
      window.history.pushState({ authIndex: index.current }, "", stepUrl(next));
    } else {
      window.history.replaceState({ authIndex: current }, "", stepUrl(next));
    }
    history.current[index.current] = next;
  }

  return { state, ready, dispatch, navigate };
}
