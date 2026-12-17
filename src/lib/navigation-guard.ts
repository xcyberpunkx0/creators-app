import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
type Exit = { run: () => void; tab?: boolean };
const eventName = "creators:exit";
export function requestExit(run: () => void, tab = false) {
  if (
    window.dispatchEvent(
      new CustomEvent<Exit>(eventName, {
        detail: { run, tab },
        cancelable: true,
      }),
    )
  )
    run();
}
type HistoryView = { canGoForward: boolean; currentEntry?: { index: number } };
export function useNavigationGuard(dirty: boolean, preview?: Exit) {
  const router = useRouter();
  const [pending, ask] = useState<Exit | undefined>(preview);
  const release = useRef<(next?: () => void) => void>(() => {});
  useEffect(() => {
    if (!dirty) return;
    let active = true;
    const nav = (window as Window & { navigation?: HistoryView }).navigation;
    // Pushing a duplicate when a forward entry exists would destroy that destination.
    const extra = !nav?.canGoForward;
    if (extra)
      history.pushState(
        { ...history.state, availabilityGuard: true },
        "",
        location.href,
      );
    const index = nav?.currentEntry?.index;
    function unload(e: BeforeUnloadEvent) {
      e.preventDefault();
      e.returnValue = true;
    }
    function route(e: Event) {
      if (!(e instanceof CustomEvent)) return;
      e.preventDefault();
      ask(e.detail as Exit);
    }
    function click(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey ||
        e.shiftKey
      )
        return;
      const a = e.target instanceof Element ? e.target.closest("a") : null;
      if (
        !a ||
        a.target === "_blank" ||
        a.origin !== location.origin ||
        a.hasAttribute("download")
      )
        return;
      e.preventDefault();
      e.stopPropagation();
      ask({ run: () => router.push(a.pathname + a.search + a.hash) });
    }
    let returning = false;
    function pop(e: PopStateEvent) {
      e.stopImmediatePropagation();
      if (returning) {
        returning = false;
        return;
      }
      const delta =
        index === undefined
          ? -1
          : (nav?.currentEntry?.index ?? index - 1) - index;
      if (!delta) return;
      returning = true;
      history.go(-delta);
      ask({ run: () => history.go(delta) });
    }
    function leave(next?: () => void) {
      if (!active) return;
      active = false;
      window.removeEventListener("beforeunload", unload);
      window.removeEventListener("popstate", pop, true);
      window.removeEventListener(eventName, route);
      document.removeEventListener("click", click, true);
      if (extra && history.state?.availabilityGuard) {
        window.addEventListener(
          "popstate",
          (e) => {
            e.stopImmediatePropagation();
            next?.();
          },
          { capture: true, once: true },
        );
        history.back();
      } else next?.();
    }
    release.current = leave;
    window.addEventListener("beforeunload", unload);
    window.addEventListener("popstate", pop, true);
    window.addEventListener(eventName, route);
    document.addEventListener("click", click, true);
    return () => leave();
  }, [dirty, router]);
  return {
    pending,
    stay: () => ask(undefined),
    proceed: () => {
      ask(undefined);
      release.current(pending?.run);
    },
  };
}
