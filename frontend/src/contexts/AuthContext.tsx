import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';

interface Expert {
  id: string;
  email: string;
  name: string;
  title?: string;
  expertise: string[];
}

interface AuthContextType {
  user: Expert | null;
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

interface SignupData {
  email: string;
  password: string;
  name: string;
  title?: string;
  expertise: string[];
  bio?: string;
  yearsOfExperience?: number;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<Expert | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const response = await axios.post('/api/auth/expert/login', { email, password });
    const { token, expert } = response.data;

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(expert));
    setToken(token);
    setUser(expert);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  };

  const signup = async (data: SignupData) => {
    const response = await axios.post('/api/auth/expert/signup', data);
    const { token, expert } = response.data;

    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(expert));
    setToken(token);
    setUser(expert);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, token, login, signup, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
