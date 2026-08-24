import { NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import gsap from "gsap";

export default function Navbar({ user, setUser }) {
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("wize-theme") === "dark"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  
  // Accessibility state
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const [textScale, setTextScale] = useState(() => {
    const saved = localStorage.getItem("wize-text-scale");
    return saved ? parseFloat(saved) : 1.0;
  });

  // Apply root text scale sizing
  useEffect(() => {
    document.documentElement.style.fontSize = `${textScale * 100}%`;
    localStorage.setItem("wize-text-scale", textScale.toString());
  }, [textScale]);

  // 1. GSAP Entrance Animation on mount
  useEffect(() => {
    gsap.fromTo(
      ".navbar",
      { y: -64, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  const toggleTheme = () => {
    const nextTheme = !darkMode;
    setDarkMode(nextTheme);

    document.body.classList.toggle("dark-mode", nextTheme);
    localStorage.setItem("wize-theme", nextTheme ? "dark" : "light");

    // Circular rotation spin animation using GSAP for buttons
    gsap.to(".theme-toggle-btn", {
      rotation: "+=360",
      duration: 0.5,
      ease: "power2.out"
    });
    
    // Also spin the toggle inside panel if open
    gsap.to(".widget-theme-toggle", {
      rotation: "+=360",
      duration: 0.5,
      ease: "power2.out"
    });
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    closeMenu();
  };

  // Accessibility helpers
  const adjustTextScale = (amount) => {
    setTextScale((prev) => {
      let next = prev + amount;
      if (next > 1.4) next = 1.4;
      if (next < 0.8) next = 0.8;
      return parseFloat(next.toFixed(2));
    });
  };

  const resetTextScale = () => {
    setTextScale(1.0);
  };

  const toggleAccessibility = () => {
    if (!accessibilityOpen) {
      setAccessibilityOpen(true);
      setTimeout(() => {
        gsap.fromTo(
          ".accessibility-panel",
          { opacity: 0, scale: 0.95, y: -10 },
          { opacity: 1, scale: 1, y: 0, duration: 0.3, ease: "power2.out" }
        );
      }, 0);
    } else {
      gsap.to(".accessibility-panel", {
        opacity: 0,
        scale: 0.95,
        y: -10,
        duration: 0.2,
        ease: "power2.in",
        onComplete: () => setAccessibilityOpen(false)
      });
    }
  };

  return (
    <header className="navbar" style={{ position: "sticky" }}>
      <div className="nav-container" style={{ position: "relative" }}>
        <NavLink
          to="/"
          className="brand"
          onClick={closeMenu}
        >
          <div className="brand-logo-container">
            <span className="brand-logo-text">
              Wize<span className="brand-dot">.</span>
            </span>
            <small className="brand-subtext">Learn. Pay. Stay Safe.</small>
          </div>
        </NavLink>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Open navigation"
        >
          ☰
        </button>

        <nav
          className={
            menuOpen
              ? "nav-links open"
              : "nav-links"
          }
        >
          <NavLink
            to="/"
            end
            onClick={closeMenu}
          >
            Home
          </NavLink>

          <a
            href="#site-footer"
            onClick={(e) => {
              e.preventDefault();
              closeMenu();
              document.getElementById("site-footer")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            About Us
          </a>

          {user && (
            <>
              <NavLink
                to="/safety"
                onClick={closeMenu}
              >
                Safety
              </NavLink>

              <NavLink
                to="/practice"
                onClick={closeMenu}
              >
                Practice
              </NavLink>

              <NavLink
                to="/dashboard"
                onClick={closeMenu}
              >
                Dashboard
              </NavLink>
            </>
          )}
        </nav>

        <div className="nav-actions">
          {/* Theme button */}
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {darkMode ? "🌙" : "☀️"}
          </button>

          {/* Accessibility toggle sliders icon ("three line adjustments") */}
          <button
            className={`accessibility-toggle-btn ${accessibilityOpen ? "active" : ""}`}
            onClick={toggleAccessibility}
            aria-label="Accessibility Settings"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="18" 
              height="18" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              strokeLinejoin="round"
            >
              <line x1="4" y1="4" x2="20" y2="4" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="20" x2="20" y2="20" />
              <circle cx="8" cy="4" r="2.5" fill="currentColor" />
              <circle cx="16" cy="12" r="2.5" fill="currentColor" />
              <circle cx="12" cy="20" r="2.5" fill="currentColor" />
            </svg>
          </button>

          {user ? (
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span className="brand-text" style={{ fontSize: "12px", color: "var(--text-secondary)", display: "none", md: "inline" }}>
                Hi, {user.name.split(" ")[0]}
              </span>
              <button
                onClick={handleLogout}
                className="nav-button"
                style={{ background: "transparent", color: "var(--text)", border: "1px solid var(--border)" }}
              >
                Log Out
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className="nav-button"
              onClick={closeMenu}
            >
              Get started
            </NavLink>
          )}
        </div>

        {/* Dropdown Accessibility panel, aligned absolutely below the header actions */}
        {accessibilityOpen && (
          <div className="accessibility-panel">
            <header className="panel-header">
              <h4>Accessibility Options</h4>
              <button onClick={toggleAccessibility} className="panel-close-btn">×</button>
            </header>

            <div className="panel-body">
              {/* 1. Text Sizer */}
              <div className="panel-section">
                <span className="section-label">TEXT SIZE ({Math.round(textScale * 100)}%)</span>
                <div className="size-buttons">
                  <button 
                    onClick={() => adjustTextScale(-0.1)} 
                    className="widget-btn" 
                    disabled={textScale <= 0.8}
                    title="Decrease text size"
                  >
                    A-
                  </button>
                  <button 
                    onClick={resetTextScale} 
                    className="widget-btn"
                    title="Reset text size"
                  >
                    Reset
                  </button>
                  <button 
                    onClick={() => adjustTextScale(0.1)} 
                    className="widget-btn" 
                    disabled={textScale >= 1.4}
                    title="Increase text size"
                  >
                    A+
                  </button>
                </div>
              </div>

              {/* 2. Theme Selector */}
              <div className="panel-section">
                <span className="section-label">THEME SELECTION</span>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                    {darkMode ? "Dark Mode Active" : "Light Mode Active"}
                  </span>
                  <button 
                    onClick={toggleTheme} 
                    className="widget-theme-toggle"
                    aria-label="Toggle theme inside widget"
                  >
                    {darkMode ? "🌙" : "☀️"}
                  </button>
                </div>
              </div>

              {/* 3. Voice Assistant (Coming Soon) */}
              <div className="panel-section disabled">
                <div className="section-title-row">
                  <span className="section-label">VOICE READER</span>
                  <span className="badge-soon">COMING SOON</span>
                </div>
                <p className="section-desc">Text-to-speech assistant to read out glossary terms and sandbox steps.</p>
              </div>

              {/* 4. Language Selector (Coming Soon) */}
              <div className="panel-section disabled">
                <div className="section-title-row">
                  <span className="section-label">LANGUAGE</span>
                  <span className="badge-soon">COMING SOON</span>
                </div>
                <p className="section-desc">Translate system layout and advisories to regional vernaculars.</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
