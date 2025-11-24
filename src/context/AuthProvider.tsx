import React, { useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';
import { AuthContext } from './auth-context';
import { UserData, AuthContextType } from './auth-types';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<UserData | null>(null);
  // console.log(user)

  useEffect(() => {
    const token = localStorage.getItem('gapdesk_token');
    // console.log(token)
    if (token) {
      try {
        const decoded = jwtDecode<Partial<any>>(token);
        setUser({
          id: decoded.profileId || '',
          fullName: decoded.given_name,
          email: decoded.email || '',
          role: decoded.role || '',
          companyId: decoded.companyId || '',
        });
        setIsAuthenticated(true);
      } catch (error) {
        console.error('Error decoding token:', error);
        localStorage.removeItem('gapdesk_token');
      }
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('gapdesk_token');
    if (token) {
      const decoded = jwtDecode<Partial<any>>(token);
      if (decoded.exp * 1000 < Date.now()) {
        logout();
      }
    }
  })

  const login = (token: string) => {
    localStorage.setItem('gapdesk_token', token);
    const decoded = jwtDecode<Partial<any>>(token);
    setUser({
      id: decoded.profileId || '',
      fullName: decoded.given_name,
      email: decoded.email || '',
      role: decoded.role || '',
      companyId: decoded.companyId || '',
    });
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('gapdesk_token');
    sessionStorage.removeItem('navPath')
    window.location.href = '/login';
    setUser(null);
    setIsAuthenticated(false);
  };

  const contextValue: AuthContextType = {
    isAuthenticated,
    user,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
}