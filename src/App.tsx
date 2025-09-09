import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { DataProvider } from './contexts/DataContext';
import SignupLogin from './components/SignupLogin';
import Dashboard from './components/Dashboard';
import Settings from './components/Settings';
import ProtectedRoute from './components/ProtectedRoute';
import SplashScreen from './components/SplashScreen'; // ← NEW
import './App.css';
import NewPasswordFromLink from './components/NewPasswordFromLink';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setShowSplash(false), 3000); // 3 seconds
    return () => clearTimeout(t);
  }, []);

  return (
    <AuthProvider>
      <DataProvider>
        {/* Show splash first, then mount the Router and the rest */}
        {showSplash ? (
          <SplashScreen />
        ) : (
          <div className="App">
            <Router>
              <Routes>
                  {/* auth flow */}
              <Route path="/auth" element={<SignupLogin />} />

                  {/* password reset screen opened from email link */}
              <Route path="/reset" element={<NewPasswordFromLink />} />
                <Route
                  path="/dashboard"
                  element={
                    <ProtectedRoute>
                      <Dashboard />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/settings"
                  element={
                    <ProtectedRoute>
                      <Settings />
                    </ProtectedRoute>
                  }
                />
                <Route path="/" element={<Navigate to="/auth" replace />} />
              </Routes>
            </Router>
          </div>
        )}
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
