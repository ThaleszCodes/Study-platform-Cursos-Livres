
import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, pass: string) => Promise<void>;
  signup: (email: string, pass: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Simula a verificação de uma sessão existente no localStorage
    try {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Falha ao carregar dados do usuário:", error);
      localStorage.removeItem('user');
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, _: string): Promise<void> => {
    setLoading(true);
    // TODO: Substituir esta lógica simulada por uma chamada de API real
    // Ex: const { data } = await api.post('/login', { email, password });
    console.log(`Tentativa de login com: ${email}`);
    return new Promise(resolve => {
      setTimeout(() => {
        const mockUser: User = { id: 'user-123', email };
        localStorage.setItem('user', JSON.stringify(mockUser));
        setUser(mockUser);
        setLoading(false);
        resolve();
      }, 1000);
    });
  };

  const signup = async (email: string, _: string): Promise<void> => {
    setLoading(true);
    // TODO: Substituir esta lógica simulada por uma chamada de API real
    // Ex: const { data } = await api.post('/register', { email, password });
    console.log(`Tentativa de cadastro com: ${email}`);
    return new Promise(resolve => {
      setTimeout(() => {
        const mockUser: User = { id: 'user-123', email };
        localStorage.setItem('user', JSON.stringify(mockUser));
        setUser(mockUser);
        setLoading(false);
        resolve();
      }, 1000);
    });
  };

  const logout = (): void => {
    // TODO: Adicionar chamada de API para invalidar a sessão no backend, se necessário
    localStorage.removeItem('user');
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    signup,
    logout,
    loading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
