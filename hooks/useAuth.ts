
import React, { createContext, useContext } from 'react';
import { AuthStatus } from '../types';

interface AuthContextType {
  authStatus: AuthStatus;
  login: () => void;
  approve: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = AuthContext.Provider;

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
