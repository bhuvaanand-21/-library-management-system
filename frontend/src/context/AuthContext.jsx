import React, { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('olms_user');
    return raw ? JSON.parse(raw) : null;
  });

  const loginSession = (token, userData) => {
    localStorage.setItem('olms_token', token);
    localStorage.setItem('olms_user', JSON.stringify(userData));
    setUser(userData);
  };

  const updateUser = (partial) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...partial };
      localStorage.setItem('olms_user', JSON.stringify(updated));
      return updated;
    });
  };

  const logout = () => {
    localStorage.removeItem('olms_token');
    localStorage.removeItem('olms_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loginSession, updateUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
