
import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'student' | 'company';

export interface UserProfile {
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  bio?: string;
}

interface AuthContextType {
  user: UserProfile | null;
  login: (email: string, role: UserRole) => Promise<void>;
  signup: (profile: UserProfile) => Promise<void>;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('vibe_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, role: UserRole) => {
    // Simulated API call
    const simulatedUser: UserProfile = {
      name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
      email,
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`
    };
    setUser(simulatedUser);
    localStorage.setItem('vibe_user', JSON.stringify(simulatedUser));
  };

  const signup = async (profile: UserProfile) => {
    // Simulated API call
    const newUser = { ...profile, avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${profile.email}` };
    setUser(newUser);
    localStorage.setItem('vibe_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vibe_user');
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (user) {
      const updated = { ...user, ...updates };
      setUser(updated);
      localStorage.setItem('vibe_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
