import React, { useEffect, useState, createContext, useContext } from 'react';
import { auditLogger } from '../services/AuditLogger';
export type Role = 'Super Admin' | 'Admin' | 'Personnel' | 'Resident';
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
    if (role === 'Admin') name = 'Administrator';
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

    // Audit log successful login
    auditLogger.log({
      actorId: email,
      actorEmail: email,
      actorRole: role,
      actionType: 'USER_LOGIN',
      resourceType: 'USER',
      resourceId: email,
      resourceName: name,
      ipAddress: '192.168.1.100', // Would be actual IP in production
      userAgent: navigator.userAgent,
      details: {
        description: `User ${name} (${email}) logged in successfully`
      },
      severity: 'LOW'
    });
  };
  const logout = () => {
    if (user) {
      // Audit log logout before clearing user data
      auditLogger.log({
        actorId: user.email,
        actorEmail: user.email,
        actorRole: user.role,
        actionType: 'USER_LOGOUT',
        resourceType: 'USER',
        resourceId: user.email,
        resourceName: user.name,
        ipAddress: '192.168.1.100', // Would be actual IP in production
        userAgent: navigator.userAgent,
        details: {
          description: `User ${user.name} (${user.email}) logged out`
        },
        severity: 'LOW'
      });
    }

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