"use client";
import { createContext, useContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import { registerUser } from "@/services/AuthService";
import { AuthContextType, userType } from "@/Types";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const signup = async (userData: userType) => {
    try {
      await registerUser(userData); 
      Cookies.set("auth-token", "true", { expires: 7 }); 
      setIsLoggedIn(true); 
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  useEffect(() => {
    const token = Cookies.get("auth-token");
    setIsLoggedIn(!!token);
  }, []);

  const login = () => {
    Cookies.set("auth-token", "true", { expires: 7 });
    setIsLoggedIn(true);
  };

  const logout = () => {
    Cookies.remove("auth-token");
    setIsLoggedIn(false);
    window.location.href = "/"; 
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);

  // This check "narrows" the type.
  // If context exists, TypeScript knows it MUST be AuthContextType (not null).
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};
