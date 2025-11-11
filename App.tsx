
import React, { useState, useCallback } from 'react';
import { AuthProvider } from './hooks/useAuth';
import LoginScreen from './components/LoginScreen';
import PendingApprovalScreen from './components/PendingApprovalScreen';
import Gallery from './components/Gallery';
import { AuthStatus } from './types';

const App: React.FC = () => {
  const [authStatus, setAuthStatus] = useState<AuthStatus>(AuthStatus.UNAUTHENTICATED);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLogin = useCallback((asAdmin: boolean) => {
    setIsAdmin(asAdmin);
    // Admins are approved by default
    setAuthStatus(asAdmin ? AuthStatus.APPROVED : AuthStatus.PENDING);
  }, []);

  const handleApproval = useCallback(() => {
    setAuthStatus(AuthStatus.APPROVED);
  }, []);

  const handleLogout = useCallback(() => {
    setAuthStatus(AuthStatus.UNAUTHENTICATED);
    setIsAdmin(false);
  }, []);

  const renderContent = () => {
    switch (authStatus) {
      case AuthStatus.UNAUTHENTICATED:
        return <LoginScreen onLogin={handleLogin} />;
      case AuthStatus.PENDING:
        return <PendingApprovalScreen onApprove={handleApproval} />;
      case AuthStatus.APPROVED:
        return <Gallery onLogout={handleLogout} isAdmin={isAdmin} />;
      default:
        return <LoginScreen onLogin={handleLogin} />;
    }
  };

  return (
    <AuthProvider value={{ authStatus, login: () => handleLogin(false), approve: handleApproval, logout: handleLogout }}>
      <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
        {renderContent()}
      </div>
    </AuthProvider>
  );
};

export default App;
