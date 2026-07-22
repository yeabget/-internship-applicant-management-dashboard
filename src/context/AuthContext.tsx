import React, { createContext, useContext, useState } from "react";
import api from "../api/axios";

interface AuthContextType {
  token: string | null;
  login: (email: string, pass: string) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));

 const login = async (email: string, password: string) => {
    // Change this:
    // const response = await api.post("/login", { email, password });
    
    // To this:
    const response = await api.post("/auth/login", { email, password });
    
    const accessToken = response.data.accessToken;
    localStorage.setItem("token", accessToken);
    setToken(accessToken);
  };
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    window.location.href = "/";
  };

  return (
    <AuthContext.Provider value={{ token, login, logout, isAuthenticated: !!token }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};