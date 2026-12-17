import Image from "next/image";
import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import s from "./preview.module.css";
function Gallery({ extra = false }: { extra?: boolean }) {
  return (
    <div className={s.gallery}>
      {Array.from({ length: extra ? 4 : 3 }, (_, i) => (
        <div key={i}>
          <Icon
            name={
              i && extra
                ? "website-image-placeholder-small"
                : "website-image-placeholder"
            }
            width={i && extra ? 9 : 11}
          />
        </div>
      ))}
      {extra && <strong>+3</strong>}
    </div>
  );
}
function Creator() {
  return (
    <div className={s.creator}>
      <section>
        <Image
          unoptimized
          src="/assets/images/website-preview-jumbotron.jpeg"
          width={211}
          height={220}
          alt=""
        />
        <Image
          unoptimized
          src="/assets/images/website-preview-avatar.jpeg"
          width={59}
          height={59}
          alt=""
        />
        <h2>
          Maya Chen <Icon name="verified-badge" width={8} />
        </h2>
        <p>
          Yoga teacher &amp; wellness coach · slow living advocate. Sharing
          what’s helping me build a life that feels good, one mindful step at a
          time <b>see more</b>
        </p>
        <div>
          <strong>Send Enquiry</strong>
          <strong>
            Connect <Icon name="website-chevron-down" width={7} />
          </strong>
        </div>
      </section>
      <section>
        Highlights
        <div>
          {["Yoga", "Recipes", "Studio", "Q&A", "Travel", "Tips"].map(
            (name) => (
              <span key={name}>
                <Image
                  src="/assets/images/checkerboard-logo.png"
                  width={33}
                  height={33}
                  alt=""
                />
                {name}
              </span>
            ),
          )}
        </div>
      </section>
    </div>
  );
}
function Feed() {
  return (
    <div className={s.feed}>
      <div>
        <span>All</span>
        <span>Members Only</span>
        <span>Public</span>
      </div>
      <b>Recent</b>
      <small>
        <Icon name="pushpin" width={9} /> Pinned　1h ago
      </small>
      <Gallery extra />
      <p>Sunday market haul + what’s in my studio bag this week</p>
      <small>2h ago</small>
      <p>
        Three things I wish someone told me before my first year of teaching
        yoga: your body will not look like your students’ bodies, rest is a
        practice not a reward, and the...
        <br />
        <b>see more</b>
      </p>
      <small>5h ago</small>
      <Gallery />
      <p>Studio shoot</p>
      <small>18h ago</small>
    </div>
  );
}
function Subscriptions() {
  return (
    <div className={s.subs}>
      <div className={s.event}>
        <small>UPCOMING EVENT</small>
        <h3>Live Q&amp;A: Building a Slow Morning Routine</h3>
        <p>Sunday, May 17 · 8:00 PM</p>
        <b>Set Reminder</b>
      </div>
      <div className={s.dots}>
        <i />
        <i />
        <i />
      </div>
      <h3>
        Subscriptions <small>View all ›</small>
      </h3>
      {[
        ["Community", "199", "Community posts & Lives"],
        ["Inner Circle", "599", "Everything + 1:1 access"],
      ].map(([name, price, description]) => (
        <section key={name}>
          {name}
          <p>
            <b>₹{price}</b> /mo
          </p>
          <p>{description}</p>
          <strong>Subscribe</strong>
        </section>
      ))}
    </div>
  );
}
export function Preview({
  username,
  font,
  accent,
}: {
  username: string;
  font: string;
  accent: string;
}) {
  return (
    <div className={s.frame}>
      <section
        aria-label="Website preview"
        className={s.site}
        style={{ fontFamily: font, "--accent": accent } as CSSProperties}
      >
        <div className={s.bar}>
          <i />
          <i />
          <i />
          <span>creators.app/{username}</span>
        </div>
        <div className={s.nav}>
          <b>Home</b>Exclusive<span>Log In</span>
          <strong>Join</strong>
          <Icon name="paper-plane" width={9} />
        </div>
        <div className={s.columns}>
          <Creator />
          <Feed />
          <Subscriptions />
        </div>
      </section>
    </div>
  );
}
