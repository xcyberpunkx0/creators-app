import styles from "@/features/bookings/bookings.module.css";
import { Icon } from "@/components/ui/Icon";
import Link from "next/link";
import { navigation } from "./navigation";
export function Sidebar({ current = "bookings" }: { current?: string }) {
  return (
    <aside className={styles.sidebar}>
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
          {items.map(({ label, slug, icon, width, height }) => (
            <Link
              key={slug}
              href={"/" + slug}
              aria-current={slug === current ? "page" : undefined}
              className={styles.navItem}
            >
              <span className={styles.navIcon}>
                <Icon name={"sidebar-" + icon} width={width} height={height} />
              </span>
              {label}
              {label === "Brands & Work" && <small>3</small>}
            </Link>
          ))}
        </section>
      ))}
      <Link href="/account" className={styles.accountBox}>
        <span className={styles.initial}>KD</span>
        <div>
          Karina Dang<small>karinadang.design@gmai</small>
        </div>
        <span className={styles.accountArrows}>
          <Icon name="sidebar-account-chevron-up" width={11} height={6} />
          <Icon name="sidebar-account-chevron-down" width={11} height={6} />
        </span>
      </Link>
    </aside>
  );
}
