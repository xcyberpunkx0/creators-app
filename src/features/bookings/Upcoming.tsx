import styles from "./bookings.module.css";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { calls, money } from "./seed";
export function Upcoming({ remaining }: { remaining: string }) {
  return (
    <>
      <div className={styles.listTitle}>
        <strong>
          UPCOMING <b>3</b>
        </strong>
      </div>
      <div className={styles.callList}>
        {calls.map((call, index) => (
          <div className={styles.callRow} key={call.name}>
            <div
              className={[styles.dateTile, index === 0 && styles.today]
                .filter(Boolean)
                .join(" ")}
            >
              <small>{call.day}</small>
              <strong>{call.number}</strong>
            </div>
            <Avatar source={call.avatar} />
            <div>
              <h3>{call.name}</h3>
              <p>
                <Icon
                  name={
                    call.kind === "Video"
                      ? "upcoming-video-camera"
                      : "upcoming-phone"
                  }
                  width={12}
                  height={9}
                />
                {call.time} · {call.kind} · {call.minutes} min ·{" "}
                {money(call.price)}
              </p>
            </div>
            <div className={styles.callAction}>
              {index === 0 ? (
                <>
                  <Icon name="upcoming-clock" width={10} />
                  Starts in {remaining}
                </>
              ) : (
                <button disabled>Details</button>
              )}
            </div>
            <Icon name="upcoming-more-horizontal" width={17} height={16} />
          </div>
        ))}
      </div>
    </>
  );
}
