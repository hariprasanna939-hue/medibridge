import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '@/types/hospital';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (hospitalId: string, otp: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const SESSION_TIMEOUT = 30 * 60 * 1000; // 30 minutes

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [lastActivity, setLastActivity] = useState(Date.now());

  useEffect(() => {
    const savedUser = localStorage.getItem('hospital_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    const handleActivity = () => setLastActivity(Date.now());

    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('click', handleActivity);

    return () => {
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('click', handleActivity);
    };
  }, []);

  useEffect(() => {
    if (!user) return;

    const checkSession = setInterval(() => {
      if (Date.now() - lastActivity > SESSION_TIMEOUT) {
        logout();
      }
    }, 60000);

    return () => clearInterval(checkSession);
  }, [user, lastActivity]);

  const login = async (hospitalId: string, otp: string, role: UserRole): Promise<boolean> => {
    // Mock authentication
    if (otp === '123456' && hospitalId.length >= 4) {
      const mockUser: User = {
        id: crypto.randomUUID(),
        hospitalId,
        hospitalName: 'SmartCare Health',
        role,
        name: role === 'admin' ? 'Dr. Sharma (Admin)' : role === 'doctor' ? 'Dr. Patel' : 'Control Room',
      };
      setUser(mockUser);
      localStorage.setItem('hospital_user', JSON.stringify(mockUser));
      return true;
    }
    return false;
  };

  useEffect(() => {
    // Bypass login for demo - Default to Admin
    if (!user) {
      const mockAdmin: User = {
        id: 'default-admin-id',
        hospitalId: 'SCH-001',
        hospitalName: 'SmartCare Health',
        role: 'admin',
        name: 'Dr. Sharma (Admin)',
      };
      setUser(mockAdmin);
      localStorage.setItem('hospital_user', JSON.stringify(mockAdmin));
    }
  }, []);

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hospital_user');
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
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
