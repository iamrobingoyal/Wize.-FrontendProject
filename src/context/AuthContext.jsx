import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("wize-session")) || null; } catch { return null; }
  });
  const login = (profile) => { setUser(profile); localStorage.setItem("wize-session", JSON.stringify(profile)); };
  const logout = () => { setUser(null); localStorage.removeItem("wize-session"); };
  const value = useMemo(() => ({ user, setUser: login, login, logout }), [user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
// oxlint-disable-next-line react/only-export-components
export const useAuth = () => useContext(AuthContext);
