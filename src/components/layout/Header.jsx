import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';
import { useAccessibility } from '../../hooks/useAccessibility.js';
import { useToast } from '../common/ToastContext.jsx';
import { AccessibilityMenu } from '../accessibility/AccessibilityMenu.jsx';
import { MobileMenu } from './MobileMenu.jsx';
import { MenuIcon } from '../common/Icons.jsx';
import { getInitials } from '../../utils/validation.js';

export function Header() {
  const { user, isAuthenticated, logout } = useAuth();
  const { t } = useAccessibility();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const menuTriggerRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    if (!profileOpen) return undefined;
    const handleOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    const handleEsc = (event) => {
      if (event.key === 'Escape') setProfileOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [profileOpen]);

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
    showToast('Signed out safely. Your saved records remain stored for your account.');
    navigate('/', { replace: true });
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-logo" aria-label="Wize Home">
          <span>Wize</span>
        </Link>

        <nav className="site-nav" aria-label="Primary navigation">
          <NavLink to="/" end className="site-nav__link">
            {t('nav.home')}
          </NavLink>
          <NavLink to="/academy" className="site-nav__link">
            {t('nav.academy')}
          </NavLink>
          <NavLink to="/shield" className="site-nav__link">
            {t('nav.shield')}
          </NavLink>
          <NavLink to="/help" className="site-nav__link">
            {t('nav.help')}
          </NavLink>
        </nav>

        <div className="header-actions">
          <AccessibilityMenu />

          {isAuthenticated ? (
            <div className="dropdown header-desktop-auth" ref={profileRef}>
              <button
                type="button"
                className="avatar-trigger"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
                aria-label={`Account menu for ${user?.fullName}`}
              >
                <span className="avatar-circle" aria-hidden="true">
                  {getInitials(user?.fullName)}
                </span>
                <span style={{ fontSize: '0.9rem' }}>{user?.fullName?.split(' ')[0]}</span>
              </button>

              {profileOpen && (
                <div className="dropdown__menu" role="menu">
                  <div style={{ padding: '0.45rem 0.75rem', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {user?.email}
                  </div>
                  <div className="dropdown__divider" />
                  <Link
                    to="/account"
                    className="dropdown__item"
                    role="menuitem"
                    onClick={() => setProfileOpen(false)}
                  >
                    {t('nav.myWize')}
                  </Link>
                  <Link
                    to="/account/settings"
                    className="dropdown__item"
                    role="menuitem"
                    onClick={() => setProfileOpen(false)}
                  >
                    {t('nav.preferences')}
                  </Link>
                  <div className="dropdown__divider" />
                  <button
                    type="button"
                    className="dropdown__item"
                    role="menuitem"
                    onClick={handleLogout}
                  >
                    {t('nav.logout')}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="header-desktop-auth" style={{ display: 'flex', gap: '0.5rem' }}>
              <Link to="/login" className="btn btn--ghost btn--sm">
                {t('nav.login')}
              </Link>
              <Link to="/signup" className="btn btn--primary btn--sm">
                {t('nav.getStarted')}
              </Link>
            </div>
          )}

          <button
            ref={menuTriggerRef}
            type="button"
            className="btn btn--secondary btn--sm header-menu-toggle"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <MenuIcon size={20} />
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        triggerRef={menuTriggerRef}
        onLogout={handleLogout}
      />
    </header>
  );
}
