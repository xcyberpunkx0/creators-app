import { useLayoutEffect, useRef, type ReactNode } from "react";
import s from "./availability.module.css";
export function Dialog({
  children,
  close,
  calendar = false,
}: {
  children: ReactNode;
  close: () => void;
  calendar?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const node = ref.current!;
    node.showModal();
    node.querySelector<HTMLElement>("#availability-title")?.focus();
    return () => node.close();
  }, []);
  return (
    <dialog
      className={calendar ? s.calendar : s.guard}
      ref={ref}
      aria-labelledby="availability-title"
      onCancel={close}
      onClick={(e) => {
        if (e.target !== e.currentTarget || !e.detail) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          close();
      }}
    >
      {children}
    </dialog>
  );
}
