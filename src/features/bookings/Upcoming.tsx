import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { calls,money } from "./seed";
export function Upcoming({remaining}:{remaining:string}){
  return <><div className="list-title"><strong>UPCOMING <b>3</b></strong></div><div className="call-list">{calls.map((call,index)=><div className="call-row" key={call.name}>
    <div className={"date-tile "+(index===0?"today":"")}><small>{call.day}</small><strong>{call.number}</strong></div><Avatar source={call.avatar}/>
    <div><h3>{call.name}</h3><p><Icon name={call.kind==="Video"?"upcoming-video-camera":"upcoming-phone"} width={12} height={9}/>{call.time} · {call.kind} · {call.minutes} min · {money(call.price)}</p></div>
    <div className="call-action">{index===0?<><Icon name="upcoming-clock" width={10}/>Starts in {remaining}</>:<button disabled>Details</button>}</div>
    <Icon name="upcoming-more-horizontal" width={17} height={16}/></div>)}</div></>;
}
