import styles from "./sidebar.module.css";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";
import { navigation } from "./navigation";
import { useRef, useState } from "react";
export function Sidebar({
  warm = false,
  compact = false,
  current = "bookings",
  onReset,
  onLogout,
}: {
  warm?: boolean;
  compact?: boolean;
  current?: string;
  onReset?: () => void;
  onLogout?: () => void;
}) {
  const menu = useRef<HTMLButtonElement>(null);
  const account = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [drawer, setDrawer] = useState(false);
  return (
    <>
      <header className={styles.mobile}>
        <strong className={styles.wordmark}>
          <i />
          Creators.app
        </strong>
        <button
          ref={menu}
          className={styles.menu}
          onKeyDown={(event) => {
            if (event.key === "Escape") setDrawer(false);
          }}
          onClick={() => setDrawer(!drawer)}
          aria-expanded={drawer}
        >
          Menu
        </button>
      </header>
      <aside
        aria-label="Dashboard navigation"
        data-warm={warm}
        data-open={drawer}
        className={styles.sidebar}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            if (open) {
              setOpen(false);
              account.current?.focus();
            } else if (drawer) {
              setDrawer(false);
              menu.current?.focus();
            }
          }
        }}
      >
        <strong className={styles.wordmark}>
          <i />
          Creators.app
        </strong>
        <p className={styles.navLabel}>YOUR WEBSITE</p>
        <Link href="/onboarding/website" className={styles.websiteBox}>
          <span className={styles.initial}>AK</span>creators.app/aanya
          <Icon name="sidebar-website-chevron" width={6} height={11} />
        </Link>
        {navigation.map(({ title, items }) => (
          <section key={title}>
            <p className={styles.navLabel}>{title}</p>
            {items
              .filter(
                (item) =>
                  !(warm || compact) ||
                  !["dm-automation", "learn-and-earn"].includes(item.slug),
              )
              .map(({ label, slug, icon, width, height }) => (
                <Link
                  key={slug}
                  onClick={() => setDrawer(false)}
                  href={"/" + slug}
                  aria-current={slug === current ? "page" : undefined}
                  className={styles.navItem}
                >
                  <span className={styles.navIcon}>
                    <Icon
                      name={"sidebar-" + icon}
                      width={width}
                      height={height}
                    />
                  </span>
                  {label}
                  {label === "Brands & Work" && <small>3</small>}
                </Link>
              ))}
          </section>
        ))}
        {open && (
          <div className={styles.actions}>
            <button onClick={onLogout}>Log out</button>
            <button onClick={onReset}>Reset demo data</button>
          </div>
        )}
        <button
          disabled={!onReset}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          ref={account}
          className={styles.accountBox}
        >
          <span className={styles.initial}>KD</span>
          <div>
            Karina Dang<small>karinadang.design@gmai</small>
          </div>
          <span className={styles.accountArrows}>
            <Icon name="sidebar-account-chevron-up" width={11} height={6} />
            <Icon name="sidebar-account-chevron-down" width={11} height={6} />
          </span>
        </button>
      </aside>
    </>
  );
}
