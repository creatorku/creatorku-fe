
import { useState, useEffect, createContext, useContext } from 'react';
import { 
  isAuthenticated as checkAuth, 
  getUserName as getName,
  logoutUser
} from '@/lib/helpers/authHelpers';
import { useNavigate } from 'react-router-dom';

interface AuthContextType {
  isAuthenticated: boolean;
  userName: string | null;
  login: (name: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  userName: null,
  login: () => {},
  logout: () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [userName, setUserName] = useState<string | null>(null);
  const navigate = useNavigate();
  
  useEffect(() => {
    // Check authentication status on mount
    setIsAuthenticated(checkAuth());
    setUserName(getName());
  }, []);
  
  const login = (name: string) => {
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userName', name);
    setIsAuthenticated(true);
    setUserName(name);
  };
  
  const logout = () => {
    logoutUser();
    setIsAuthenticated(false);
    setUserName(null);
    navigate('/login');
  };
  
  return (
    <AuthContext.Provider value={{ isAuthenticated, userName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

export default useAuth;
