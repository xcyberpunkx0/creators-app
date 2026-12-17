import { useLayoutEffect, useRef, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { useBookings } from "./Dashboard";
import {
  type Booking,
  blocked,
  day,
  start,
  range,
  money,
  historyLabel,
  overlaps,
  hours,
} from "./seed";
import { quote, type Actions } from "./RequestCards";
import styles from "./bookings.module.css";

export function Dialog({
  children,
  onClose,
  panel = false,
}: {
  children: ReactNode;
  onClose: () => void;
  panel?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useLayoutEffect(() => {
    const node = ref.current!;
    node.showModal();
    (
      node.querySelector("textarea") ?? node.querySelector<HTMLElement>("h2")
    )?.focus();
    return () => node.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="booking-title"
      className={panel ? styles.panel : styles.modal}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target !== e.currentTarget || !e.detail) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          onClose();
      }}
    >
      {children}
    </dialog>
  );
}
export function Close({ onClose }: { onClose: () => void }) {
  return (
    <button aria-label="Close" className={styles.close} onClick={onClose}>
      <Icon name="request-panel-close" width={12} />
    </button>
  );
}
export function Details({
  call: c,
  onClose,
  onAccept,
  onDecline,
}: Actions & { call: Booking; onClose: () => void }) {
  const { fixture, requests, data, now } = useBookings();
  const pending = c.status === "pending";
  const first = c.name.split(" ")[0];
  return (
    <Dialog panel onClose={onClose}>
      <header>
        <b className={styles.initial}>{first[0]}</b>
        <div>
          <h2 tabIndex={-1} id="booking-title">
            {c.name}
          </h2>
          <p>
            @{c.handle}
            {fixture && " · Fan since Aug 2026"}
          </p>
          <div className={styles.badges}>
            <span>{historyLabel(c)}</span>
            {pending && (
              <span>
                <Icon name="respond-by-clock" width={9} />
                Respond in {hours(c, now)}h
              </span>
            )}
          </div>
        </div>
        <Close onClose={onClose} />
      </header>
      <section>
        <div>
          <Icon
            name={
              c.kind === "Video"
                ? "request-panel-video-camera"
                : "request-phone"
            }
            width={14}
          />
          <div>
            Call
            <strong>
              {c.kind} call · {c.minutes} min
            </strong>
          </div>
        </div>
        <div>
          <Icon name="request-panel-calendar" width={12} />
          <div>
            When
            <strong>
              {day(start(c))} · {range(c)} IST
            </strong>
            {pending &&
              (fixture
                ? c.id === "priya"
                : requests.some((r) => overlaps(c, r))) && (
                <p>
                  1 other request for this time — the first one you accept gets
                  the slot
                </p>
              )}
          </div>
        </div>
        <div>
          <Icon name="request-panel-wallet" width={12} />
          <div>
            Payment<strong>{money(c.price)} paid</strong>
            {pending && (
              <p>
                Held safely until you accept. Refunded to {first} automatically
                if you decline.
              </p>
            )}
          </div>
        </div>
      </section>
      {fixture && pending && (
        <blockquote>
          <strong>Message from {first}</strong>“{quote(c)}
          {c.id === "priya" && " I’d love tips on building a morning habit."}”
        </blockquote>
      )}
      {pending && (
        <footer>
          <button onClick={() => onDecline(c)}>Decline</button>
          <button disabled={blocked(data.items, c)} onClick={() => onAccept(c)}>
            Accept
          </button>
        </footer>
      )}
    </Dialog>
  );
}
