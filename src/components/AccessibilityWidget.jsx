import { useState, useEffect, useRef } from "react";
import gsap from "gsap";

export default function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [textScale, setTextScale] = useState(() => {
    const saved = localStorage.getItem("wize-text-scale");
    return saved ? parseFloat(saved) : 1.0;
  });
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("wize-theme") === "dark";
  });

  const panelRef = useRef(null);

  // Apply text size scaling on change
  useEffect(() => {
    document.documentElement.style.fontSize = `${textScale * 100}%`;
    localStorage.setItem("wize-text-scale", textScale.toString());
  }, [textScale]);

  // Sync theme changes from outside / toggle inside
  useEffect(() => {
    const handleStorageChange = () => {
      setDarkMode(localStorage.getItem("wize-theme") === "dark");
    };
    window.addEventListener("storage", handleStorageChange);
    
    // Periodically sync theme state in case local storage is written directly
    const interval = setInterval(() => {
      const currentTheme = localStorage.getItem("wize-theme") === "dark";
      if (currentTheme !== darkMode) {
        setDarkMode(currentTheme);
      }
    }, 500);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      clearInterval(interval);
    };
  }, [darkMode]);

  const handleToggleTheme = () => {
    const nextTheme = !darkMode;
    setDarkMode(nextTheme);
    document.body.classList.toggle("dark-mode", nextTheme);
    localStorage.setItem("wize-theme", nextTheme ? "dark" : "light");

    // Animate the button inside widget if visible
    gsap.to(".widget-theme-toggle", {
      rotation: "+=360",
      duration: 0.4,
      ease: "power2.out"
    });
  };

  const adjustTextScale = (amount) => {
    setTextScale((prev) => {
      let next = prev + amount;
      if (next > 1.4) next = 1.4; // cap at 140%
      if (next < 0.8) next = 0.8; // floor at 80%
      return parseFloat(next.toFixed(2));
    });
  };

  const resetTextScale = () => {
    setTextScale(1.0);
  };

  const togglePanel = () => {
    if (!isOpen) {
      setIsOpen(true);
      // Wait for React render cycle then slide open using GSAP
      setTimeout(() => {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, scale: 0.9, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: "back.out(1.5)" }
        );
      }, 0);
    } else {
      gsap.to(panelRef.current, {
        opacity: 0,
        scale: 0.9,
        y: 20,
        duration: 0.25,
        ease: "power2.in",
        onComplete: () => setIsOpen(false)
      });
    }
  };

  return (
    <div className="accessibility-widget-wrapper">
      
      {/* Floating Toggle Icon */}
      <button 
        className={`floating-widget-btn ${isOpen ? "active" : ""}`}
        onClick={togglePanel}
        aria-label="Open Accessibility Panel"
      >
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="22" 
          height="22" 
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor" 
          strokeWidth="2.5"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM3 10.5h18M12 10.5v11m-6-11l3 7m9-7l-3 7" />
        </svg>
      </button>

      {/* Floating Glass Settings Panel */}
      {isOpen && (
        <div ref={panelRef} className="accessibility-panel">
          <header className="panel-header">
            <h4>Accessibility Options</h4>
            <button onClick={togglePanel} className="panel-close-btn">×</button>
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
                  onClick={handleToggleTheme} 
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
  );
}
