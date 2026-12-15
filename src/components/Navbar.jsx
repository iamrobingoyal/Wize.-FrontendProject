import { NavLink, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { usePreferences } from "../context/PreferencesContext";
import Icon from "./Icon";

const links = [
  { to: "/shield", label: "Check" },
  { to: "/learn", label: "Learn" },
  { to: "/threats", label: "Patterns" },
  { to: "/resources/updates", label: "CyberDost" },
  { to: "/practice", label: "Practice", private: true },
  { to: "/dashboard", label: "Progress", private: true },
];

export default function Navbar({ user, setUser }) {
  const { theme, setTheme, textScale, setTextScale } = usePreferences();
  const [menuOpen, setMenuOpen] = useState(false);
  const [displayOpen, setDisplayOpen] = useState(false);
  const displayRef = useRef(null);
  const location = useLocation();

  const [lastPath, setLastPath] = useState(location.pathname);
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setMenuOpen(false);
    setDisplayOpen(false);
  }

  useEffect(() => {
    if (!displayOpen) return undefined;
    const onClick = (event) => {
      if (displayRef.current && !displayRef.current.contains(event.target)) setDisplayOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setDisplayOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [displayOpen]);

  const scalePercent = Math.round(textScale * 100);
  const firstName = user?.name?.split(" ")[0];
  const initial = (firstName || "W").slice(0, 1).toUpperCase();

  return (
    <header className="site-header">
      <div className="container nav">
        <NavLink to="/" end className="wordmark" aria-label="Wize home">
          <span className="wordmark-mark" aria-hidden="true">W</span>
          Wize
        </NavLink>

        <nav id="primary-nav" className="nav-links" data-open={menuOpen} aria-label="Main">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} className={link.private ? "nav-private" : ""}>
              {link.label}
              {link.private && !user && <Icon name="lock" size={12} className="nav-lock" />}
            </NavLink>
          ))}
          <NavLink to="/recovery" className="nav-help nav-help-mobile">
            <Icon name="help" size={16} /> Need help now
          </NavLink>
        </nav>

        <div className="nav-tools">
          <NavLink to="/recovery" className="nav-help nav-help-desktop">
            <Icon name="help" size={16} /> Need help now
          </NavLink>

          <div className="display-wrap" ref={displayRef}>
            <button
              type="button"
              className="icon-btn"
              aria-label="Display settings"
              aria-expanded={displayOpen}
              aria-controls="display-panel"
              onClick={() => setDisplayOpen((open) => !open)}
            >
              <Icon name="display" size={18} />
            </button>

            {displayOpen && (
              <div className="display-panel" id="display-panel" role="dialog" aria-label="Display settings">
                <div className="display-row">
                  <span className="display-label">Theme</span>
                  <div className="segmented" role="group" aria-label="Theme">
                    <button type="button" aria-pressed={theme !== "dark"} onClick={() => setTheme("light")}>
                      <Icon name="sun" size={15} /> Light
                    </button>
                    <button type="button" aria-pressed={theme === "dark"} onClick={() => setTheme("dark")}>
                      <Icon name="moon" size={15} /> Dark
                    </button>
                  </div>
                </div>
                <div className="display-row">
                  <span className="display-label">Text size <b>{scalePercent}%</b></span>
                  <div className="segmented" role="group" aria-label="Text size">
                    <button type="button" onClick={() => setTextScale(textScale - 0.1)} disabled={textScale <= 0.8} aria-label="Smaller text">A−</button>
                    <button type="button" onClick={() => setTextScale(1)}>Reset</button>
                    <button type="button" onClick={() => setTextScale(textScale + 0.1)} disabled={textScale >= 1.4} aria-label="Larger text">A+</button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {user ? (
            <div className="user-slot">
              <span className="user-chip" title={user.email}>
                <span className="user-avatar">{initial}</span>
                <span className="user-name">{firstName}</span>
              </span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setUser(null)}>
                Log out
              </button>
            </div>
          ) : (
            <div className="user-slot">
              <NavLink to="/login" className="btn btn-secondary btn-sm nav-login">Log in</NavLink>
              <NavLink to="/signup" className="btn btn-primary btn-sm">Start</NavLink>
            </div>
          )}

          <button
            type="button"
            className="icon-btn nav-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
