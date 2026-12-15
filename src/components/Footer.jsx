import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <Link to="/" className="wordmark">
            <span className="wordmark-mark" aria-hidden="true">W</span>
            Wize
          </Link>
          <p>
            A training ground for UPI, QR, wallet and OTP safety. Check a message,
            practise the pause, recover if something already went wrong. Not a bank.
            Not a payment app.
          </p>
        </div>

        <nav className="footer-col" aria-label="Open now">
          <h2>Open now</h2>
          <Link to="/shield">Check a message</Link>
          <Link to="/learn">Lessons</Link>
          <Link to="/threats">Scam patterns</Link>
          <Link to="/resources/updates">CyberDost updates</Link>
          <Link to="/recovery" className="footer-strong">Recovery guidance</Link>
        </nav>

        <nav className="footer-col" aria-label="With a profile">
          <h2>With a profile</h2>
          <Link to="/practice">Practice missions</Link>
          <Link to="/dashboard">Your progress</Link>
          <Link to="/safety">Safety habits</Link>
          <Link to="/signup">Create a profile</Link>
        </nav>

        <div className="footer-col">
          <h2>If money has gone</h2>
          <a href="tel:1930" className="footer-strong">Call 1930</a>
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noreferrer">cybercrime.gov.in</a>
          <Link to="/recovery">Step-by-step guidance</Link>
        </div>
      </div>

      <div className="container footer-base">
        <p>© {new Date().getFullYear()} Wize. Nothing you type here is uploaded, and no real payments are made.</p>
      </div>
    </footer>
  );
}
