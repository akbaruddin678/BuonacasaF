import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { api } from "./api";

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(null); // null = unknown/loading

  const refresh = useCallback(async () => {
    try {
      const res = await api.adminMe();
      setIsAdmin(!!res.isAdmin);
    } catch {
      setIsAdmin(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = useCallback(async (username, password) => {
    await api.adminLogin(username, password);
    setIsAdmin(true);
  }, []);

  const logout = useCallback(async () => {
    await api.adminLogout();
    setIsAdmin(false);
  }, []);

  return (
    <AdminAuthContext.Provider value={{ isAdmin, login, logout, refresh }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
