"use client";

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
}

export interface InstagramAccount {
  id: string;
  username: string;
  profilePicture: string;
  followersCount: number;
  isConnected: boolean;
  lastSyncTime: Date | null;
}

interface AuthContextType {
  user: User | null;
  instagramAccount: InstagramAccount | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  connectInstagram: () => Promise<void>;
  disconnectInstagram: () => void;
  refreshInstagramData: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [instagramAccount, setInstagramAccount] = useState<InstagramAccount | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("sponsored_user");
    const storedInstagram = localStorage.getItem("sponsored_instagram");
    
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    if (storedInstagram) {
      const parsed = JSON.parse(storedInstagram);
      parsed.lastSyncTime = parsed.lastSyncTime ? new Date(parsed.lastSyncTime) : null;
      setInstagramAccount(parsed);
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newUser: User = {
      id: "user_" + Math.random().toString(36).substr(2, 9),
      email,
      name: email.split("@")[0],
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    };
    
    setUser(newUser);
    localStorage.setItem("sponsored_user", JSON.stringify(newUser));
    setIsLoading(false);
  };

  const signup = async (email: string, password: string, name: string) => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const newUser: User = {
      id: "user_" + Math.random().toString(36).substr(2, 9),
      email,
      name,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
    };
    
    setUser(newUser);
    localStorage.setItem("sponsored_user", JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    setInstagramAccount(null);
    localStorage.removeItem("sponsored_user");
    localStorage.removeItem("sponsored_instagram");
  };

  const connectInstagram = async () => {
    setIsLoading(true);
    // Simulate OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const account: InstagramAccount = {
      id: "ig_" + Math.random().toString(36).substr(2, 9),
      username: "your_brand_official",
      profilePicture: "https://api.dicebear.com/7.x/shapes/svg?seed=instagram",
      followersCount: 125400,
      isConnected: true,
      lastSyncTime: new Date(),
    };
    
    setInstagramAccount(account);
    localStorage.setItem("sponsored_instagram", JSON.stringify(account));
    setIsLoading(false);
  };

  const disconnectInstagram = () => {
    setInstagramAccount(null);
    localStorage.removeItem("sponsored_instagram");
  };

  const refreshInstagramData = async () => {
    if (!instagramAccount) return;
    
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const updated = {
      ...instagramAccount,
      lastSyncTime: new Date(),
    };
    
    setInstagramAccount(updated);
    localStorage.setItem("sponsored_instagram", JSON.stringify(updated));
    setIsLoading(false);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        instagramAccount,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        connectInstagram,
        disconnectInstagram,
        refreshInstagramData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
