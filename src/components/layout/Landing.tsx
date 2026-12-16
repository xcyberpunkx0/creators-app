import Link from "next/link";

export function Landing() {
  return <main className="landing">
    <header><span className="landing-logo" /><nav>{["eyebrow","headline","actions","media"].map((target,index) => <a key={target} href={"#" + target}>Nav {index+1}</a>)}</nav>
      <div className="landing-links"><Link href="/auth">Sign In</Link><Link href="/auth">Join as a Creator</Link></div></header>
    <section className="landing-hero"><p id="eyebrow" className="eyebrow">PLACEHOLDER EYEBROW TEXT</p><h1 id="headline">Lo-Fi Dummy Headline Goes Here</h1>
      <p className="landing-copy">Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.</p>
      <div id="actions" className="landing-actions"><Link href="/auth">Get Started</Link><a href="#media">Learn More</a></div>
      <div id="media" className="media-placeholder">IMAGE PLACEHOLDER</div></section></main>;
}
