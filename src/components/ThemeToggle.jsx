import { useState } from "react";

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode((previousMode) => {
      const newMode = !previousMode;

      document.body.classList.toggle(
        "dark-mode",
        newMode
      );

      return newMode;
    });
  };

  return (
    <button
      className={`theme-toggle ${
        darkMode ? "active" : ""
      }`}
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
    >
      <span className="toggle-circle"></span>
    </button>
  );
}

export default ThemeToggle;