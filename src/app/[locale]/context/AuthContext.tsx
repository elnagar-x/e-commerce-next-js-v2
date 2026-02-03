"use client";
import { createContext, useContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import { registerUser, loginUser } from "@/services/AuthService"; // Import loginUser
import { AuthContextType, userType } from "@/Types";
import { useRouter } from "next/navigation";

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true); // Added loading state
  const router = useRouter();

  useEffect(() => {
    const token = Cookies.get("auth-token");
    setIsLoggedIn(!!token);
    setIsLoading(false); // Done checking cookie
  }, []);

  const signup = async (userData: userType) => {
    try {
      const newUser = await registerUser(userData);
      Cookies.set("auth-token", newUser.id.toString(), { expires: 7 });
      setIsLoggedIn(true);
      router.push("/"); // Clean redirect
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const login = async (credentials: Pick<userType, "email" | "password">) => {
    try {
      const user = await loginUser(credentials);
      // Store the actual User ID instead of just "true" for better tracking
      Cookies.set("auth-token", user.id.toString(), { expires: 7 });
      setIsLoggedIn(true);
      router.push("/");
    } catch (error) {
      console.error(error);
      throw error;
    }
  };

  const logout = () => {
    Cookies.remove("auth-token");
    setIsLoggedIn(false);
    router.refresh(); // Refresh current route to trigger middleware check
    router.push("/login");
  };

  return (
    // You'll need to update your AuthContextType to include isLoading if you use it
    <AuthContext.Provider
      value={{ isLoggedIn, isLoading, login, logout, signup } as any}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};