import styles from "./bookings.module.css";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { money, requests } from "./seed";
export function RequestCards() {
  return (
    <>
      <div className={styles.listTitle}>
        <strong>
          NEEDS YOUR RESPONSE <b>2</b>
        </strong>
        <span>Unanswered requests expire after 48h, or 2h before the call</span>
      </div>
      {requests.map((request) => (
        <article className={styles.requestCard} key={request.name}>
          <div className={styles.cardTop}>
            <Avatar source={request.avatar} />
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
                @{request.handle} · {request.history}
              </p>
            </div>
            <div className={styles.requestPrice}>
              <h3>{money(request.price)}</h3>
              <small>
                <Icon name="respond-by-clock" width={9} />
                Respond in {request.hours}h
              </small>
            </div>
          </div>
          <p className={styles.requestDate}>
            <Icon name="booking-date-calendar" width={11} height={12} />
            {request.date}
          </p>
          {request.overlap && (
            <small className={styles.overlap}>
              <Icon name="booking-overlap-clock" width={9} />1 other request for
              this time · the first one you accept gets the slot
            </small>
          )}
          <footer>
            <span>
              View details{" "}
              <Icon name="booking-chevron-right" width={5} height={8} />
            </span>
            <button disabled>Decline</button>
            <button disabled className={styles.accept}>
              Accept
            </button>
          </footer>
        </article>
      ))}
    </>
  );
}
