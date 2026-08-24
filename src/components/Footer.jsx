import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer" id="site-footer">
      <div className="footer-container">
        
        {/* Column 1: About Us */}
        <div className="footer-column">
          <h4>About Us</h4>
          <div className="footer-brand" style={{ marginTop: "12px" }}>
            <span className="brand-logo-text">
              Wize<span className="brand-dot">.</span>
            </span>
          </div>
          <p className="footer-tagline" style={{ marginTop: "8px" }}>
            Wize is an interactive learning platform designed to demystify digital finance, teach scam defense, and build confidence through hands-on practice. We empower everyday users to transact safely.
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div className="footer-column">
          <h4>Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/learn">Glossary</Link></li>
            <li><Link to="/safety">Safety Habits</Link></li>
            <li><Link to="/practice">Simulator</Link></li>
          </ul>
        </div>

        {/* Column 3: Topics */}
        <div className="footer-column">
          <h4>Topics</h4>
          <ul className="footer-links">
            <li><Link to="/learn/upi-payments">UPI Payments</Link></li>
            <li><Link to="/learn/digital-wallets">Mobile Wallets</Link></li>
            <li><Link to="/learn/otp-pin-safety">OTP & PIN Safety</Link></li>
            <li><Link to="/learn/qr-payments">QR Code Safety</Link></li>
          </ul>
        </div>

        {/* Column 4: Security Advisory */}
        <div className="footer-column">
          <h4>Platform Notice</h4>
          <div className="footer-advisory-panel">
            <h5>
              <span>🛡️</span> Literacy Sandbox
            </h5>
            <p>
              Wize is an educational simulator designed to practice safety habits. We do not process real financial transactions, money, or real bank credentials.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Bottom bar */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Wize. Built for confident digital learning ♥</p>
        <div className="footer-bottom-links">
          <Link to="/learn">Get Started</Link>
          <Link to="/practice">Sandbox Mode</Link>
        </div>
      </div>
    </footer>
  );
}
