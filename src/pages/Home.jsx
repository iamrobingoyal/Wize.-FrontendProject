import { Link } from "react-router-dom";
import Icon from "../components/Icon";
import { useAuth } from "../context/AuthContext";

const tools = [
  { number: "01", icon: "shield", label: "CHECK A MESSAGE", title: "Spot the pressure.", description: "Paste a suspicious message and see the warning signs explained, one by one.", to: "/shield", action: "Inspect a message", tone: "mint" },
  { number: "02", icon: "practice", label: "PRACTICE A DECISION", title: "Build the reflex.", description: "Step into realistic scam situations and practise your next move without real money.", to: "/practice", action: "Explore missions", tone: "lavender" },
  { number: "03", icon: "help", label: "GET HELP", title: "Know what comes next.", description: "If something already happened, find a clear checklist and official reporting links.", to: "/recovery", action: "Find help", tone: "peach" },
];

export default function Home() {
  const { user } = useAuth();
  return <main className="fresh-home">
    <section className="fresh-hero">
      <div className="container fresh-hero-grid">
        <div className="fresh-hero-copy">
          <span className="fresh-kicker"><span className="kicker-dot" /> DIGITAL PAYMENT SAFETY, MADE HUMAN</span>
          <h1>A little pause can make a <em>big difference.</em></h1>
          <p>Scams rely on urgency. Wize helps you slow down, recognise the signs, and make a safer next move.</p>
          <div className="fresh-actions"><Link className="fresh-button primary" to="/shield">Check a message</Link><Link className="fresh-button outline" to={user ? "/practice" : "/signup"}>Try a practice mission</Link></div>
          <div className="fresh-privacy"><span className="privacy-icon"><Icon name="lock" size={16} /></span><span>Message checks stay on your device.<br /><b>No bank account or real payment needed.</b></span></div>
        </div>
        <div className="hero-visual" aria-label="Illustration showing a suspicious refund message and its warning signs">
          <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
          <div className="visual-heading"><span>THE PAUSE PRACTICE</span><span>✳</span></div>
          <div className="message-window"><div className="window-top"><span className="message-avatar">!</span><div><strong>Unknown sender</strong><small>Just now · SMS</small></div><span className="window-dots">•••</span></div><div className="message-body">Your account is <mark>blocked!</mark> Scan this QR code and enter your <mark>UPI PIN</mark> to receive your refund immediately.</div><div className="message-foot">EXAMPLE MESSAGE <span>↗</span></div></div>
          <div className="insight-card insight-one"><span className="insight-symbol">✳</span><div><strong>Urgency detected</strong><small>Pressure is a warning sign</small></div></div>
          <div className="insight-card insight-two"><span className="insight-symbol coral">!</span><div><strong>Secret requested</strong><small>Never share your UPI PIN</small></div></div>
          <div className="visual-caption">PAUSE <span>✳</span> VERIFY <span>✳</span> DECIDE</div>
        </div>
      </div>
    </section>
    <section className="fresh-ticker" aria-label="Safety reminder"><div className="container"><span>STOP THE RUSH</span><b>✳</b><span>CHECK THE DETAILS</span><b>✳</b><span>TRUST YOUR PAUSE</span><b>✳</b><span>KEEP LEARNING</span></div></section>
    <section className="container fresh-tools-section">
      <div className="fresh-section-heading"><div><span className="section-eyebrow">A SAFER NEXT STEP</span><h2>Where would you like<br />to start?</h2></div><p>Whether you're curious, unsure, or need help now, there's a place for you here.</p></div>
      <div className="fresh-tool-grid">{tools.map((tool) => <Link to={tool.to} className={`fresh-tool-card ${tool.tone}`} key={tool.number}><div className="tool-card-top"><span className="tool-card-icon"><Icon name={tool.icon} size={24} /></span><span>{tool.number} / 03</span></div><div><span className="tool-label">{tool.label}</span><h3>{tool.title}</h3><p>{tool.description}</p></div><span className="tool-card-action">{tool.action}</span></Link>)}</div>
    </section>
    <section className="fresh-why"><div className="container fresh-why-grid"><div><span className="section-eyebrow">WHY WIZE EXISTS</span><h2>Scammers create the rush.<br /><em>We make room to think.</em></h2></div><div><p>A convincing message can happen to anyone. Wize turns common payment-scam patterns into practical, judgment-free learning.</p><Link to="/learn" className="fresh-text-link">Explore the learning library</Link></div></div></section>
    <section className="container fresh-recovery"><div><span>NEED HELP NOW?</span><h2>You don't have to figure<br />it out alone.</h2><p>Get practical next steps and official reporting contacts.</p></div><Link to="/recovery" className="fresh-button light">View recovery guide</Link></section>
  </main>;
}
