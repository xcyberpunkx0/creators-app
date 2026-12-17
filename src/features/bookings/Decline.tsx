import { useState } from "react";
import { Dialog, Close } from "./Details";
import { Icon } from "@/components/ui/Icon";
import { type Booking, day, time, start, money } from "./seed";
import styles from "./bookings.module.css";
const reasons = [
  "I’m not available then",
  "Not something I offer",
  "Fully booked this week",
  "Other",
];
export function Decline({
  call,
  onClose,
  confirm,
}: {
  call: Booking;
  onClose: () => void;
  confirm: (details: NonNullable<Booking["decline"]>) => void;
}) {
  const [reason, select] = useState(reasons[0]);
  const [message, setMessage] = useState("");
  const [sendLink, setSendLink] = useState(true);
  const first = call.name.split(" ")[0];
  return (
    <Dialog onClose={onClose}>
      <header>
        <div>
          <h2 id="booking-title">Decline {first}’s request?</h2>
          <p>
            {day(start(call))} · {time(start(call))} · {call.kind} ·{" "}
            {call.minutes} min · {money(call.price)}
          </p>
        </div>
        <Close onClose={onClose} />
      </header>
      <fieldset>
        <legend>Reason</legend>
        {reasons.map((r) => (
          <button key={r} aria-pressed={r === reason} onClick={() => select(r)}>
            {r}
          </button>
        ))}
      </fieldset>
      <label>
        Message for {first} <span> (optional)</span>
        <small>{first} will see this. A short note on why helps.</small>
        <div className={styles.message}>
          <textarea
            maxLength={300}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              "e.g. “So sorry " +
              first +
              ", I’m travelling that day — would love to chat another time!”"
            }
          />
          <span>{message.length} / 300</span>
        </div>
      </label>
      <label className={styles.send}>
        <input
          type="checkbox"
          checked={sendLink}
          onChange={(e) => setSendLink(e.target.checked)}
        />
        <span>
          Send my booking link so {first} can pick another time
          <small>They’ll see your open times for the next 30 days.</small>
        </span>
      </label>
      <p>
        <Icon name="refund-wallet" width={12} />
        {first} gets {call.id === "priya" ? "her" : "their"} {money(call.price)}{" "}
        back automatically. The slot opens up for others.
      </p>
      <footer>
        <button onClick={onClose}>Cancel</button>
        <button onClick={() => confirm({ reason, message, sendLink })}>
          Decline request
        </button>
      </footer>
    </Dialog>
  );
}
