import { Landing } from "@/components/layout/Landing";
import "./auth.css";

export function AuthFrame({children,step}:{children:React.ReactNode;step:"entry"|"password"}) {
  return <main className={"auth-stage "+step}><div className="auth-backdrop" inert aria-hidden><Landing /></div><div className="auth-plane"><section className="auth-card">{children}</section></div></main>;
}
