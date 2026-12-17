import { Link } from 'react-router-dom';
import { useAccessibility } from '../../hooks/useAccessibility.js';

export function Footer() {
  const { t } = useAccessibility();

  return (
    <footer className="site-footer tara-footer">
      <div className="container">
        <div className="tara-footer__bar">
          <div className="tara-footer__links">
            <Link to="/">Home</Link>
            <Link to="/academy">Academy</Link>
            <Link to="/academy/demo">Intro Demo</Link>
            <Link to="/shield">Shield</Link>
            <Link to="/help">Emergency Help</Link>
          </div>
          <div className="tara-footer__links">
            <a href="tel:1930" style={{ color: 'var(--color-error)', fontWeight: 600 }}>
              Helpline 1930
            </a>
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              cybercrime.gov.in
            </a>
          </div>
        </div>

        <div className="tara-footer__meta">
          <span>{t('footer.tagline')}</span>
          <span>{t('footer.demoNote')}</span>
        </div>

        <div className="tara-footer__wordmark" aria-hidden="true">
          Wize
        </div>
      </div>
    </footer>
  );
}
