import { DemoTimes } from "./DemoTimes";
import Link from "next/link";
import Image from "next/image";
import { gallery } from "@/fixtures/gallery";
import s from "./gallery.module.css";
export const metadata = { title: "Design states" };
const cards = Object.entries(gallery);
const groups = Array.from(new Set(cards.map(([, card]) => card.group)));
export default function Page() {
  return (
    <main className={s.main}>
      <header>
        <div>
          <h1>Design states</h1>
          <p>
            Each card opens one Figma frame built from the same components as
            the live app.
          </p>
        </div>
        <Link href="/">Open live app</Link>
      </header>
      <DemoTimes />
      {groups.map((group) => (
        <section key={group}>
          <h2>{group}</h2>
          <div className={s.grid}>
            {cards
              .filter(([, card]) => card.group === group)
              .map(([id, { name }]) => (
                <Link key={id} href={"/states/" + id} prefetch={false}>
                  <Image
                    src={"/states/" + id + ".webp"}
                    alt=""
                    width={576}
                    height={408}
                    unoptimized
                    loading="lazy"
                  />
                  <span>
                    {name}
                    <small>{id}</small>
                  </span>
                </Link>
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
