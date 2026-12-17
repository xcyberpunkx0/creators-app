import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import s from "./intro.module.css";
const setup = "/bookings/availability?setup=1";
function Example() {
  return (
    <div className={s.art} aria-hidden="true">
      <svg
        className={s.rings}
        width="420"
        height="420"
        fill="none"
        strokeWidth="1.5"
      >
        <circle cx="210" cy="210" r="209.25" stroke="var(--color-ring-outer)" />
        <circle
          cx="210"
          cy="210"
          r="149.25"
          stroke="var(--color-ring-middle)"
        />
        <circle cx="210" cy="210" r="89.25" stroke="var(--color-ring-inner)" />
      </svg>
      <div className={s.example}>
        <div>
          <b>P</b>
          <div>
            Priya Sharma<small>Video · 30 min · Thu 4:00 PM</small>
          </div>
          ₹1,500
        </div>
        <footer>
          <span>Decline</span>
          <span>Accept</span>
        </footer>
      </div>
      <span className={s.brand}>
        <Icon name="hero-handshake" width={12} height={8} />
        Nike wants a collab call
      </span>
    </div>
  );
}
export function Intro() {
  return (
    <main className={s.intro}>
      <h1>Bookings</h1>
      <p>Get booked for 1:1 calls by fans and brands.</p>
      <section className={s.hero}>
        <div className={s.pitch}>
          <strong>BOOKINGS · 1:1 CALLS</strong>
          <h2>
            Get paid for your time,
            <br />
            and let brands come to you
          </h2>
          <p>
            Fans book paid video or voice calls with you. Brands book calls to
            talk collabs. You set the hours and prices — and approve every
            request.
          </p>
          <Link href={setup}>
            Set up bookings
            <Icon name="hero-arrow-up-right" width={10} />
          </Link>
          <small>
            Takes about 3 minutes. Nothing goes live until you share your link.
          </small>
        </div>
        <Example />
      </section>
      <section className={s.steps}>
        <header>
          <strong>GET STARTED · 2 STEPS + 2 s OPTIONAL</strong>
          <span>
            <i />
            <i />0 of 2 done
          </span>
        </header>
        <article>
          <b>1</b>
          <h2>Set your hours &amp; prices</h2>
          <p>
            Pick when people can book you and what each call costs — all on one
            page.
          </p>
          <Link href={setup}>
            <Icon name="hero-calendar-white" width={12} />
            Set hours &amp; prices
          </Link>
        </article>
        <article>
          <b>2</b>
          <h2>
            Let AI take brand calls <small>Optional</small>
          </h2>
          <p>
            Your AI agent talks in your voice, finds out budget and timeline,
            and sends you a summary.
          </p>
        </article>
      </section>
    </main>
  );
}
