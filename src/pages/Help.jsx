import { Link } from 'react-router-dom';
import { useAccessibility } from '../hooks/useAccessibility.js';
import {
  AlertTriangleIcon,
  LifeBuoyIcon,
  PhoneIcon,
  ShieldIcon,
} from '../components/common/Icons.jsx';

export function Help() {
  const { t } = useAccessibility();

  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '58rem' }}>
        <div className="surface-card surface-card--tinted" style={{ marginBottom: '1.5rem' }}>
          <span className="section-eyebrow">
            <LifeBuoyIcon size={16} />
            <span>Public Emergency Assistance</span>
          </span>
          <h1>{t('help.title')}</h1>
          <p className="section-subtitle" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {t('help.tagline')}
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
            If you suspect financial fraud, shared an OTP or PIN, or noticed an unauthorized payment,
            act calmly and follow the official steps below right away.
          </p>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a href="tel:1930" className="btn btn--primary btn--lg">
              <PhoneIcon size={18} />
              <span>{t('help.helplineLabel')}</span>
            </a>
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--secondary btn--lg"
            >
              <span>{t('help.portalLabel')}</span>
            </a>
          </div>
        </div>

        <div className="grid-2" style={{ marginBottom: '1.5rem' }}>
          <div className="surface-card">
            <h2>If money was debited or OTP/PIN was shared</h2>
            <ol style={{ paddingLeft: '1.2rem', display: 'grid', gap: '0.65rem', color: 'var(--text-secondary)' }}>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Contact your bank immediately:</strong>{' '}
                Use the official customer care number printed on your debit/credit card or inside your official bank app to freeze your account, UPI, or card.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Call 1930 (India National Cyber Fraud Helpline):</strong>{' '}
                Report the unauthorized transaction as soon as possible so authorities can attempt to flag the recipient account.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>File an official report at cybercrime.gov.in:</strong>{' '}
                Submit details on the Government of India National Cyber Crime Reporting Portal and note down your acknowledgement number.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Preserve evidence safely:</strong>{' '}
                Take screenshots of SMS alerts, UPI transaction IDs, caller numbers, and chat messages without deleting them.
              </li>
            </ol>
          </div>

          <div className="surface-card">
            <h2>If you received a suspicious message or call</h2>
            <ul style={{ paddingLeft: '1.2rem', display: 'grid', gap: '0.65rem', color: 'var(--text-secondary)' }}>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Stop communicating:</strong>{' '}
                Do not reply, call back unknown numbers, or stay on video calls with callers threatening &ldquo;digital arrest&rdquo; or account closure.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Do not install remote-access apps:</strong>{' '}
                If you installed AnyDesk, TeamViewer, QuickSupport, or an unknown `.apk` file, turn off mobile data/Wi-Fi and uninstall it immediately.
              </li>
              <li>
                <strong style={{ color: 'var(--text-primary)' }}>Beware of fake recovery agents:</strong>{' '}
                Never pay strangers online who promise to &ldquo;recover&rdquo; lost money for a fee.
              </li>
            </ul>
            <div style={{ marginTop: '1rem' }}>
              <Link to="/shield" className="btn btn--secondary">
                <ShieldIcon size={17} />
                <span>Check a Message in Wize Shield</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="status-banner status-banner--warning" role="note">
          <AlertTriangleIcon size={20} />
          <div>
            <strong>Important notice:</strong> Wize is an educational and safety guidance companion.
            Wize does not process complaints directly and cannot guarantee recovery of lost funds—please
            always report directly to your bank, helpline <strong>1930</strong>, and{' '}
            <strong>cybercrime.gov.in</strong>.
          </div>
        </div>
      </div>
    </section>
  );
}

export default Help;
