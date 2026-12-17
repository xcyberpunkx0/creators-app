import styles from "./bookings.module.css";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import {
  money,
  day,
  start,
  range,
  historyLabel,
  hours,
  blocked,
  overlaps,
  type Booking,
} from "./seed";
import { useBookings } from "./Dashboard";
export type Actions = {
  onAccept: (c: Booking) => void;
  onDecline: (c: Booking) => void;
};
export function Portrait({ call }: { call: Booking }) {
  const { fixture } = useBookings();
  return (fixture && fixture !== "C1") || !call.avatar ? (
    <b className={styles.initial}>{call.name[0]}</b>
  ) : (
    <Avatar source={call.avatar} />
  );
}
export function quote(c: Booking) {
  return c.id === "priya"
    ? "Excited to chat about my wellness routine — first time booking!"
    : "Quick fitness Q&A, following up on your last reel.";
}
export function RequestCards({
  selected,
  onDetails,
  onAccept,
  onDecline,
}: Actions & { selected?: string; onDetails: (c: Booking) => void }) {
  const { requests, fixture, data, now } = useBookings();
  const classic = fixture === "C23" || fixture === "C36" || fixture === "C32";

  return (
    <>
      <div className={styles.listTitle}>
        <strong>
          NEEDS YOUR RESPONSE <b>{requests.length}</b>
        </strong>
        <span>Unanswered requests expire after 48h, or 2h before the call</span>
      </div>
      {requests.map((request) => (
        <article
          className={styles.requestCard}
          key={request.id}
          data-selected={selected === request.id}
        >
          <div className={styles.cardTop}>
            <Portrait call={request} />
            <div className={styles.person}>
              <h3>{request.name}</h3>
              <small>
                <Icon
                  name={
                    request.kind === "Video"
                      ? "request-video-camera"
                      : "request-phone"
                  }
                  width={11}
                  height={10}
                />
                {request.kind} · {request.minutes} min
              </small>
              <p>
                @{request.handle} · {historyLabel(request)}
              </p>
            </div>
            <div className={styles.requestPrice}>
              <h3>{money(request.price)}</h3>
              <small>
                <Icon name="respond-by-clock" width={9} />
                Respond in {hours(request, now)}h
              </small>
            </div>
          </div>
          <p className={styles.requestDate}>
            <Icon name="booking-date-calendar" width={11} height={12} />
            {day(start(request))} · {range(request)}
          </p>
          {(fixture
            ? fixture !== "C48" && fixture !== "C50" && request.id === "priya"
            : requests.some((r) => overlaps(r, request))) && (
            <small className={styles.overlap}>
              <Icon name="booking-overlap-clock" width={9} />1 other request for
              this time · the first one you accept gets the slot
            </small>
          )}
          {classic && (
            <p className={styles.quote}>&quot;{quote(request)}&quot;</p>
          )}
          <footer>
            <button
              className={styles.details}
              onClick={() => onDetails(request)}
            >
              View details{" "}
              <Icon name="booking-chevron-right" width={5} height={8} />
            </button>
            <button onClick={() => onDecline(request)}>Decline</button>
            <button
              disabled={blocked(data.items, request)}
              onClick={(event) => {
                if (event.detail < 2) onAccept(request);
              }}
              className={styles.accept}
            >
              {classic && <Icon name="accept-checkmark" width={11} />}
              Accept
            </button>
          </footer>
        </article>
      ))}
    </>
  );
}
