import styles from "@/features/bookings/bookings.module.css";
import { Icon } from "@/components/ui/Icon";
const groups=[
  ["OVERVIEW",[["Home","home"],["Bookings","bookings-calendar"],["Messages","messages"],["Analytics","analytics"]]],
  ["MAIN",[["Brands & Work","brands-handshake"],["DM Automation","automation-bolt"],["Scheduling Posts","scheduling-photos"]]],
  ["MORE",[["Wallet & Earnings","wallet"],["Learn & Earn","learn-book"]]]
] as const;
export function Sidebar(){
  return <aside className={styles.sidebar}><strong className={styles.wordmark}><i/>Creators.app</strong>
    <p className={styles.navLabel}>YOUR WEBSITE</p><div className={styles.websiteBox}><span className={styles.initial}>AK</span>creators.app/aanya<Icon name="sidebar-website-chevron" width={6} height={11}/></div>
    {groups.map(([title,items])=><section key={title}><p className={styles.navLabel}>{title}</p>{items.map(([label,icon])=><div key={icon} aria-current={label==="Bookings"?"page":undefined} className={styles.navItem}><span className={styles.navIcon}><img alt="" src={"/assets/icons/sidebar-"+icon+".svg"}/></span>{label}{label==="Brands & Work"&&<small>3</small>}</div>)}</section>)}
    <div className={styles.accountBox}><span className={styles.initial}>KD</span><div>Karina Dang<small>karinadang.design@gmai</small></div><span className={styles.accountArrows}><Icon name="sidebar-account-chevron-up" width={11} height={6}/><Icon name="sidebar-account-chevron-down" width={11} height={6}/></span></div>
  </aside>;
}
