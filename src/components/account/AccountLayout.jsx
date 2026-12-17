import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { getInitials } from '../../utils/validation.js';

export function AccountLayout() {
  const { user } = useAuth();
  const createdLabel = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Recently';

  return (
    <section className="page-section reveal-section">
      <div className="container">
        <div
          className="surface-card surface-card--tinted"
          style={{
            marginBottom: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div
              className="avatar-circle"
              style={{ width: '3.25rem', height: '3.25rem', fontSize: '1.15rem' }}
              aria-hidden="true"
            >
              {getInitials(user?.fullName)}
            </div>
            <div>
              <h1 style={{ fontSize: '1.6rem', marginBottom: '0.2rem' }}>{user?.fullName}</h1>
              <p style={{ color: 'var(--text-secondary)', marginBottom: 0, fontSize: '0.92rem' }}>
                {user?.email} • Member since {createdLabel}
              </p>
            </div>
          </div>

          <nav aria-label="My Wize sections" style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <NavLink to="/account" end className="site-nav__link">
              Overview
            </NavLink>
            <NavLink to="/account/history" className="site-nav__link">
              Activity &amp; Scans
            </NavLink>
            <NavLink to="/account/settings" className="site-nav__link">
              Settings
            </NavLink>
          </nav>
        </div>

        <Outlet />
      </div>
    </section>
  );
}
