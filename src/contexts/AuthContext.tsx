import React, { useEffect, useState, createContext, useContext } from 'react';
export type Role = 'Super Admin' | 'Personnel' | 'Resident';
interface User {
  name: string;
  email: string;
  role: Role;
}
interface AuthContextType {
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string, role: Role) => void;
  logout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({ children }: {children: React.ReactNode;}) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const storedUser = localStorage.getItem('trashtalk_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);
  const login = (email: string, role: Role) => {
    // Mock user names based on role
    let name = 'Resident';
    if (role === 'Super Admin') name = 'System Admin';
    if (role === 'Personnel') name = 'James Valdez';
    if (role === 'Resident') name = 'Juan Dela Cruz';
    const newUser = {
      email,
      role,
      name
    };
    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('trashtalk_user', JSON.stringify(newUser));
  };
  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('trashtalk_user');
  };
  if (isLoading) return null;
  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        logout
      }}>
      
      {children}
    </AuthContext.Provider>);

}
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};