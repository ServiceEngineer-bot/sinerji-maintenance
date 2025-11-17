import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // Check for stored user on mount
    const storedUser = localStorage.getItem('erp_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    // Demo credentials
    const demoUsers: Record<string, { password: string; user: User }> = {
      admin: {
        password: 'admin123',
        user: {
          id: '1',
          username: 'admin',
          email: 'admin@erp.com',
          role: 'admin',
          firstName: 'Admin',
          lastName: 'User',
        },
      },
      manager: {
        password: 'manager123',
        user: {
          id: '2',
          username: 'manager',
          email: 'manager@erp.com',
          role: 'manager',
          firstName: 'Manager',
          lastName: 'User',
        },
      },
      employee: {
        password: 'employee123',
        user: {
          id: '3',
          username: 'employee',
          email: 'employee@erp.com',
          role: 'employee',
          firstName: 'Employee',
          lastName: 'User',
        },
      },
    };

    const userCredentials = demoUsers[username];
    if (userCredentials && userCredentials.password === password) {
      setUser(userCredentials.user);
      localStorage.setItem('erp_user', JSON.stringify(userCredentials.user));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('erp_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
