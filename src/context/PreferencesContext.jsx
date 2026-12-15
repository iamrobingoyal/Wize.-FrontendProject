import { createContext, useContext, useEffect, useMemo, useState } from "react";
const PreferencesContext = createContext(null);
export function PreferencesProvider({ children }) {
  const [theme, setTheme] = useState(() => localStorage.getItem("wize-theme") || "light");
  const [textScale, setTextScale] = useState(() => Number(localStorage.getItem("wize-text-scale")) || 1);
  useEffect(() => { document.body.classList.toggle("dark-mode", theme === "dark"); document.documentElement.style.fontSize = `${textScale * 100}%`; }, [theme, textScale]);
  const setThemePreference = (value) => { setTheme(value); localStorage.setItem("wize-theme", value); document.body.classList.toggle("dark-mode", value === "dark"); };
  const setScale = (value) => { const next = Math.min(1.4, Math.max(.8, value)); setTextScale(next); localStorage.setItem("wize-text-scale", String(next)); document.documentElement.style.fontSize = `${next * 100}%`; };
  const value = useMemo(() => ({ theme, setTheme: setThemePreference, textScale, setTextScale: setScale }), [theme, textScale]);
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}
// oxlint-disable-next-line react/only-export-components
export const usePreferences = () => useContext(PreferencesContext);
