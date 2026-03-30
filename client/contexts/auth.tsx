import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'user';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => boolean;
  register: (email: string, password: string, name: string, role: UserRole) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo credentials database
const VALID_CREDENTIALS: Record<string, { password: string; name: string }> = {
  'user@demo.com': { password: 'password123', name: 'Demo User' },
  'admin@demo.com': { password: 'admin123', name: 'Demo Admin' },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = (email: string, password: string, role: UserRole): boolean => {
    // Check if credentials are valid
    const credentials = VALID_CREDENTIALS[email];

    if (!credentials || credentials.password !== password) {
      return false; // Invalid credentials
    }

    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: credentials.name,
      role,
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return true; // Success
  };

  const register = (email: string, password: string, name: string, role: UserRole): boolean => {
    // Check if email already exists
    if (VALID_CREDENTIALS[email]) {
      return false; // Email already registered
    }

    // For demo, we'll allow registration with any password
    // In production, you'd hash and store passwords securely
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role,
    };
    setUser(newUser);
    localStorage.setItem('user', JSON.stringify(newUser));
    return true; // Success
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
