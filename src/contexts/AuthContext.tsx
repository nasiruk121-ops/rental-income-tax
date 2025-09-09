import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  email: string;
  role: 'property_owner' | 'tenant' | 'community_manager';
  name: string;
  phone: string;
  address: string;
  profileImage: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  updateUser: (userData: Partial<User>) => void;
  setRole: (role: User['role']) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users
const demoUsers: User[] = [
  {
    id: '1',
    email: 'owner@demo.com',
    role: 'property_owner',
    name: 'John Smith',
    phone: '+1234567890',
    address: '123 Main St, City',
    profileImage:
      'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '2',
    email: 'tenant@demo.com',
    role: 'tenant',
    name: 'Sarah Johnson',
    phone: '+1234567891',
    address: '456 Oak Ave, City',
    profileImage:
      'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
  {
    id: '3',
    email: 'manager@demo.com',
    role: 'community_manager',
    name: 'Mike Davis',
    phone: '+1234567892',
    address: '789 Pine St, City',
    profileImage:
      'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=150',
  },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // 1) Initial hydration on mount
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('user');
      const savedRole = localStorage.getItem('role') as User['role'] | null;

      if (savedUser) {
        const parsed = JSON.parse(savedUser) as User;
        const merged: User = savedRole ? { ...parsed, role: savedRole } : parsed;
        setUser(merged);
        setIsAuthenticated(true);
      }
    } catch {
      // Corrupted storage — reset
      localStorage.removeItem('user');
      localStorage.removeItem('role');
      setUser(null);
      setIsAuthenticated(false);
    }
  }, []);

  // 2) Cross-tab sync (listens for changes in other tabs)
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== 'user' && e.key !== 'role') return;
      try {
        const savedUser = localStorage.getItem('user');
        const savedRole = localStorage.getItem('role') as User['role'] | null;

        if (savedUser) {
          const parsed = JSON.parse(savedUser) as User;
          const merged: User = savedRole ? { ...parsed, role: savedRole } : parsed;
          setUser(merged);
          setIsAuthenticated(true);
        } else {
          setUser(null);
          setIsAuthenticated(false);
        }
      } catch {
        setUser(null);
        setIsAuthenticated(false);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Demo login
    const foundUser = demoUsers.find((u) => u.email === email);

    if (foundUser && password === 'password123') {
      // Honor a role chosen earlier in the flow (if any)
      const chosenRole = localStorage.getItem('role') as User['role'] | null;
      const finalUser = chosenRole ? { ...foundUser, role: chosenRole } : foundUser;

      setUser(finalUser);
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(finalUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('user');
    localStorage.removeItem('role'); // ← clear standalone role too
  };

  const updateUser = (userData: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...userData };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
    if (userData.role) {
      localStorage.setItem('role', userData.role);
    }
  };

  const setRole = (role: User['role']) => {
    if (!user) return;
    const updated = { ...user, role };
    setUser(updated);
    localStorage.setItem('user', JSON.stringify(updated));
    localStorage.setItem('role', role);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated, updateUser, setRole }}>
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
