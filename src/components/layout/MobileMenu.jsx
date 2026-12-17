import { useEffect, useRef } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { useAccessibility } from '../../hooks/useAccessibility.js';
import { CloseIcon } from '../common/Icons.jsx';

export function MobileMenu({ isOpen, onClose, triggerRef, onLogout }) {
  const { isAuthenticated, user } = useAuth();
  const { t } = useAccessibility();
  const panelRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const firstFocusable = panelRef.current?.querySelector('button, a');
      firstFocusable?.focus();

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef?.current?.focus();
    }
    return undefined;
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) return null;

  return (
    <div
      className="mobile-menu-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <nav
        ref={panelRef}
        className="mobile-menu-panel"
        aria-label="Mobile navigation"
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '1.15rem' }}>
            Wize Menu
          </span>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <CloseIcon size={20} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          <NavLink to="/" end className="site-nav__link" onClick={onClose}>
            {t('nav.home')}
          </NavLink>
          <NavLink to="/academy" className="site-nav__link" onClick={onClose}>
            {t('nav.academy')}
          </NavLink>
          <NavLink to="/shield" className="site-nav__link" onClick={onClose}>
            {t('nav.shield')}
          </NavLink>
          <NavLink to="/help" className="site-nav__link" onClick={onClose}>
            {t('nav.help')}
          </NavLink>
        </div>

        <div className="dropdown__divider" />

        {isAuthenticated ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', padding: '0 0.5rem' }}>
              Signed in as <strong>{user?.fullName}</strong>
            </div>
            <Link to="/account" className="site-nav__link" onClick={onClose}>
              {t('nav.myWize')}
            </Link>
            <Link to="/account/settings" className="site-nav__link" onClick={onClose}>
              {t('nav.preferences')}
            </Link>
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                onClose();
                onLogout();
              }}
            >
              {t('nav.logout')}
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <Link to="/login" className="btn btn--secondary" onClick={onClose}>
              {t('nav.login')}
            </Link>
            <Link to="/signup" className="btn btn--primary" onClick={onClose}>
              {t('nav.getStarted')}
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
