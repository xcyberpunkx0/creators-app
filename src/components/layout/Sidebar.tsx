import { Icon } from "@/components/ui/Icon";
const groups=[
  ["OVERVIEW",[["Home","home"],["Bookings","bookings-calendar"],["Messages","messages"],["Analytics","analytics"]]],
  ["MAIN",[["Brands & Work","brands-handshake"],["DM Automation","automation-bolt"],["Scheduling Posts","scheduling-photos"]]],
  ["MORE",[["Wallet & Earnings","wallet"],["Learn & Earn","learn-book"]]]
] as const;
export function Sidebar(){
  return <aside className="sidebar"><strong className="wordmark"><i/>Creators.app</strong>
    <p className="nav-label">YOUR WEBSITE</p><div className="website-box"><span className="initial">AK</span>creators.app/aanya<Icon name="sidebar-website-chevron" width={6} height={11}/></div>
    {groups.map(([title,items])=><section key={title}><p className="nav-label">{title}</p>{items.map(([label,icon])=><div key={icon} aria-current={label==="Bookings"?"page":undefined} className="nav-item"><span className="nav-icon"><img alt="" src={"/assets/icons/sidebar-"+icon+".svg"}/></span>{label}{label==="Brands & Work"&&<small>3</small>}</div>)}</section>)}
    <div className="account-box"><span className="initial">KD</span><div>Karina Dang<small>karinadang.design@gmai</small></div><span className="account-arrows"><Icon name="sidebar-account-chevron-up" width={11} height={6}/><Icon name="sidebar-account-chevron-down" width={11} height={6}/></span></div>
  </aside>;
}
