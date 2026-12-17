"use client";
import { useState, useEffect } from "react";
import { z } from "zod";
import localFont from "next/font/local";
import { useRouter } from "next/navigation";
import { beginSession, readSession } from "@/lib/session";
import {
  pendingIdentity,
  finishProfile,
  readProfile,
} from "../auth/auth-service";
import { Icon } from "@/components/ui/Icon";
import { Preview } from "./Preview";
import s from "./website.module.css";
const figtree = localFont({
  src: "../../../node_modules/@fontsource-variable/figtree/files/figtree-latin-wght-normal.woff2",
  weight: "100 900",
});
const dm = localFont({
  src: "../../../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 900",
});
const urbanist = localFont({
  src: "../../../node_modules/@fontsource-variable/urbanist/files/urbanist-latin-wght-normal.woff2",
  weight: "100 900",
});
const colors = ["Purple", "Charcoal", "Orange", "Red"] as const;
const fonts = ["Geist", "Figtree", "DM Sans", "Urbanist"] as const;
const faces = {
  Geist: "var(--geist)",
  Figtree: figtree.style.fontFamily,
  "DM Sans": dm.style.fontFamily,
  Urbanist: urbanist.style.fontFamily,
};
const schema = z.object({
  version: z.literal(1),
  color: z.enum(colors),
  font: z.enum(fonts),
});
type Choice = z.infer<typeof schema>;
const initial: Choice = { version: 1, color: "Purple", font: "Geist" };
const benefits = [
  ["website-feature-image", "Post exclusive content for your subscribers"],
  ["credit-card", "Sell memberships & one-off unlocks"],
  ["website-link", "Replace every other bio link with this one"],
];
function readChoice(key: string) {
  try {
    return schema.parse(JSON.parse(localStorage.getItem(key) ?? "null"));
  } catch {
    return initial;
  }
}
export function Website({ fixture = false }: { fixture?: boolean }) {
  const router = useRouter();
  const [owner, setOwner] = useState(fixture ? "fixture" : "");
  const [choice, setChoice] = useState(initial);
  const [username, setUsername] = useState("aanya");
  useEffect(() => {
    if (fixture) return;
    const session = readSession(sessionStorage);
    const identity =
      session?.email ?? session?.phone ?? pendingIdentity(sessionStorage);
    if (!identity) {
      router.replace("/auth");
      return;
    }
    const profile = readProfile(identity);
    if (!session && !profile) {
      router.replace("/auth");
      return;
    }
    const timer = window.setTimeout(() => {
      setOwner(identity);
      setUsername(profile?.username ?? "aanya");
      setChoice(readChoice("creators.website." + identity));
    }, 0);
    return () => window.clearTimeout(timer);
  }, [fixture, router]);
  function choose(next: Choice) {
    if (!fixture)
      localStorage.setItem("creators.website." + owner, JSON.stringify(next));
    setChoice(next);
  }
  function finish() {
    if (fixture) return;
    if (!readSession(sessionStorage)) {
      if (!finishProfile(owner)) {
        router.replace("/auth");
        return;
      }
      beginSession(owner, sessionStorage);
    }
    router.replace("/bookings");
  }
  if (!owner) return <main aria-busy="true" />;
  return (
    <main className={s.page}>
      <h1>Here&apos;s your website</h1>
      <p>Preview and customize the look — you can always change this later.</p>
      <div className={s.layout}>
        <Preview
          username={username}
          font={faces[choice.font]}
          accent={
            "var(--color-" +
            (choice.color === "Purple" ? "brand" : choice.color.toLowerCase()) +
            ")"
          }
        />
        <aside>
          <section className={s.controls}>
            <h2>Make it yours</h2>
            <p>Pick a look for your site. You can change this anytime.</p>
            <h3>Color</h3>
            <div className={s.swatches}>
              {colors.map((color) => (
                <button
                  key={color}
                  aria-pressed={color === choice.color}
                  onClick={() => choose({ ...choice, color })}
                >
                  <i
                    style={{
                      background:
                        "var(--color-" +
                        (color === "Purple" ? "brand" : color.toLowerCase()) +
                        ")",
                    }}
                  />
                  {color}
                </button>
              ))}
            </div>
            <h3>Font</h3>
            <div className={s.fonts}>
              {fonts.map((font) => (
                <button
                  key={font}
                  aria-pressed={font === choice.font}
                  onClick={() => choose({ ...choice, font })}
                >
                  <span aria-hidden style={{ fontFamily: faces[font] }}>
                    Aa
                  </span>
                  {font}
                </button>
              ))}
            </div>
          </section>
          <section className={s.benefits}>
            {benefits.map(([icon, text]) => (
              <p key={icon}>
                <Icon name={icon} width={17} />
                {text}
              </p>
            ))}
          </section>
        </aside>
      </div>
      <footer>
        <button onClick={finish}>Complete Building the Website</button>
        <button onClick={finish}>Skip to Dashboard</button>
      </footer>
    </main>
  );
}
