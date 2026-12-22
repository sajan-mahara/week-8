import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  useEffect(() => {
    api.get("/auth/me").then(r => setUser(r.data.user)).catch(() => setUser(null)).finally(() => setCheckingAuth(false));
  }, []);
  const signup = async data => { const r = await api.post("/auth/signup", data); setUser(r.data.user); };
  const login = async data => { const r = await api.post("/auth/login", data); setUser(r.data.user); };
  const logout = async () => { await api.post("/auth/logout"); setUser(null); };
  return <AuthContext.Provider value={{ user, checkingAuth, signup, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
