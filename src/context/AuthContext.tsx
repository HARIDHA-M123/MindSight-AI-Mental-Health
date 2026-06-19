import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export interface User {
  id: string;
  fullName: string;
  email: string;
  avatar: string;
  role: string;
  joinDate: string;
  lastLogin: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (fullName: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS: { email: string; password: string; user: User }[] = [
  {
    email: 'demo@mindsight.ai',
    password: 'demo123',
    user: {
      id: 'usr_001',
      fullName: 'Alex Johnson',
      email: 'demo@mindsight.ai',
      avatar: '',
      role: 'Patient',
      joinDate: '2025-09-15',
      lastLogin: new Date().toISOString(),
    },
  },
];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('mindsight_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 1200));
    const match = DEMO_USERS.find((u) => u.email === email && u.password === password);
    if (match) {
      const loggedIn = { ...match.user, lastLogin: new Date().toISOString() };
      setUser(loggedIn);
      localStorage.setItem('mindsight_user', JSON.stringify(loggedIn));
      return true;
    }
    // Allow any email/password combo for demo purposes
    const newUser: User = {
      id: `usr_${Date.now()}`,
      fullName: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      email,
      avatar: '',
      role: 'Patient',
      joinDate: new Date().toISOString().split('T')[0],
      lastLogin: new Date().toISOString(),
    };
    setUser(newUser);
    localStorage.setItem('mindsight_user', JSON.stringify(newUser));
    return true;
  };

  const signup = async (fullName: string, email: string, _password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 1500));
    const newUser: User = {
      id: `usr_${Date.now()}`,
      fullName,
      email,
      avatar: '',
      role: 'Patient',
      joinDate: new Date().toISOString().split('T')[0],
      lastLogin: new Date().toISOString(),
    };
    setUser(newUser);
    localStorage.setItem('mindsight_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mindsight_user');
  };

  const updateProfile = (updates: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...updates };
    setUser(updated);
    localStorage.setItem('mindsight_user', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
