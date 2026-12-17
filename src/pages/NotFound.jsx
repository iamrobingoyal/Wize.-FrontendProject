import { Link } from 'react-router-dom';

export function NotFound() {
  return (
    <section className="page-section">
      <div className="container" style={{ maxWidth: '38rem' }}>
        <div className="surface-card" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
          <span className="section-eyebrow">Page Not Found (404)</span>
          <h1>We could not find that page</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
            The link may have moved or been mistyped. Let us guide you back to safety.
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn--primary">
              Go to Home
            </Link>
            <Link to="/shield" className="btn btn--secondary">
              Open Wize Shield
            </Link>
            <Link to="/help" className="btn btn--secondary">
              Emergency Help
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
