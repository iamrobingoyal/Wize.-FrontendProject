import { Link } from 'react-router-dom';
import { AlertTriangleIcon, CheckCircleIcon, ShieldIcon } from '../common/Icons.jsx';

export function PhoneScamMockup({ variant = 'upi' }) {
  if (variant === 'kyc') {
    return (
      <div className="tara-phone" aria-label="Phone preview showing a fake bank KYC SMS">
        <div className="tara-phone__notch" aria-hidden="true" />
        <div className="tara-phone__screen">
          <div className="tara-phone__status">
            <span>9:41</span>
            <span>SMS • +91 90000 11223</span>
          </div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--color-error)' }}>
            REAL-LIFE SCAM: FAKE BANK KYC
          </div>
          <div className="tara-phone__bubble tara-phone__bubble--scam">
            <p style={{ marginBottom: 0, fontSize: '0.86rem', lineHeight: 1.45 }}>
              <mark className="shield-highlight">URGENT:</mark> Your bank account will be{' '}
              <mark className="shield-highlight">blocked within 10 minutes</mark>. Complete{' '}
              <mark className="shield-highlight">PAN KYC</mark> at{' '}
              <span style={{ textDecoration: 'underline' }}>http://verify-bank-kyc.xyz</span> or{' '}
              <mark className="shield-highlight">share OTP</mark>.
            </p>
          </div>
          <div className="tara-phone__alert">
            <AlertTriangleIcon size={16} />
            <div>
              <strong>Wize Shield: 4 Red Flags</strong>
              <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                Panic deadline + fake KYC + unverified http:// link + OTP demand.
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'qr') {
    return (
      <div className="tara-phone" aria-label="Phone preview showing a QR refund scam">
        <div className="tara-phone__notch" aria-hidden="true" />
        <div className="tara-phone__screen">
          <div className="tara-phone__status">
            <span>9:42</span>
            <span>OLX / Marketplace Chat</span>
          </div>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.06em', color: 'var(--color-error)' }}>
            REAL-LIFE SCAM: QR REFUND TRAP
          </div>
          <div className="tara-phone__bubble tara-phone__bubble--scam">
            <p style={{ marginBottom: '0.55rem', fontSize: '0.85rem', lineHeight: 1.45 }}>
              &ldquo;I am sending Rs 2,500 advance. Scan this QR code and enter your UPI PIN to
              credit the money.&rdquo;
            </p>
            <div
              style={{
                padding: '0.6rem',
                borderRadius: '10px',
                border: '1px dashed var(--border-strong)',
                textAlign: 'center',
                fontSize: '0.78rem',
                fontWeight: 600,
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              [ Fictional QR: Debits Rs 2,500 ]
            </div>
          </div>
          <div className="tara-phone__alert tara-phone__alert--safe">
            <CheckCircleIcon size={16} />
            <div>
              <strong>Golden Rule</strong>
              <div style={{ fontSize: '0.77rem', color: 'var(--text-secondary)' }}>
                Scanning a QR + entering PIN sends money OUT. Never scan to receive!
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default: Hero UPI Collect Request Scam with floating Tara-style insight chips
  return (
    <div className="tara-hero-stage">
      <div className="tara-hero-glow" aria-hidden="true" />
      <div className="tara-floating-chip tara-floating-chip--top">
        <span className="tara-chip-dot tara-chip-dot--warn" aria-hidden="true" />
        <span>Fake cashback trap spotted</span>
      </div>

      <div className="tara-phone" aria-label="Phone preview showing a UPI collect request scam">
        <div className="tara-phone__notch" aria-hidden="true" />
        <div className="tara-phone__screen">
          <div className="tara-phone__status">
            <span>9:41</span>
            <span>UPI Request</span>
          </div>
          <div className="tara-phone__card">
            <span className="pill pill--warning" style={{ fontSize: '0.7rem', marginBottom: '0.45rem' }}>
              Dummy Scam Scenario
            </span>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '0.15rem' }}>
              Rs 4,999
            </div>
            <div style={{ fontSize: '0.79rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
              From: <strong>reward.cashback@okdemo</strong>
            </div>
            <p style={{ fontSize: '0.82rem', marginBottom: '0.8rem', lineHeight: 1.45 }}>
              &ldquo;Festival Cashback Approved — Enter UPI PIN to receive Rs 4,999&rdquo;
            </p>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <Link to="/academy/understanding-upi" className="btn btn--primary btn--sm" style={{ flex: 1 }}>
                Decline
              </Link>
              <Link to="/shield" className="btn btn--secondary btn--sm" style={{ flex: 1 }}>
                <ShieldIcon size={14} />
                <span>Check</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="tara-floating-chip tara-floating-chip--bottom">
        <span className="tara-chip-dot tara-chip-dot--safe" aria-hidden="true" />
        <span>No PIN needed to receive money</span>
      </div>
    </div>
  );
}
