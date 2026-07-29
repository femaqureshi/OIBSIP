/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('pizzaUser')) || null);
  const [token, setToken] = useState(() => localStorage.getItem('pizzaToken') || null);

  const login = (userData, tok) => {
    setUser(userData);
    setToken(tok);
    localStorage.setItem('pizzaUser', JSON.stringify(userData));
    localStorage.setItem('pizzaToken', tok);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('pizzaUser');
    localStorage.removeItem('pizzaToken');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);