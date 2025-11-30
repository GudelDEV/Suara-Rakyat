// service/AuthContext.jsx
import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser && storedToken) {
      setUser({ name: storedUser, token: storedToken });
    }
  }, []);

  const login = (userData) => {
    localStorage.setItem("user", userData.name);
    localStorage.setItem("token", userData.token);
    localStorage.setItem("userId", userData.id);
    setUser(userData); // ini yg bikin Navbar reaktif
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
