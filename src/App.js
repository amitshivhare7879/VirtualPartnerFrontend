// virtual-partner-frontend/src/App.js

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AuthScreen from './AuthScreen.js';
import OnboardingScreen from './OnboardingScreen.js';
import ChatScreen from './ChatScreen';
import './App.css'; // For basic styling

function App() {
  // Global state for user session
  const [user, setUser] = useState(null); 
  const [needsOnboarding, setNeedsOnboarding] = useState(false);

  // Function to save user data on successful login/registration
  const handleAuthSuccess = (userData, onboardingNeeded) => {
    if (onboardingNeeded) {
      setNeedsOnboarding(true);
    } else {
      setUser(userData);
      localStorage.setItem('user_id', userData.user_id);
    }
  };

  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Route 1: Initial load / Login screen 
            Checks for existing user_id in localStorage 
          */}
          <Route 
            path="/auth" 
            element={
              user ? (
                <Navigate to="/" />
              ) : (
                <AuthScreen 
                  onAuthSuccess={handleAuthSuccess} 
                  setNeedsOnboarding={setNeedsOnboarding} 
                />
              )
            } 
          />
          
          {/* Route 2: Onboarding Flow 
            Only accessible if needsOnboarding is true 
          */}
          <Route 
            path="/onboarding" 
            element={
              needsOnboarding ? (
                <OnboardingScreen onOnboardingComplete={setUser} />
              ) : (
                <Navigate to="/auth" />
              )
            } 
          />

          {/* Route 3: Main Chat Interface 
            The home screen for logged-in users 
          */}
          <Route 
            path="/" 
            element={
              user ? (
                <ChatScreen user={user} />
              ) : (
                <Navigate to="/auth" />
              )
            } 
          />

          {/* Redirects any unknown path to /auth */}
          <Route path="*" element={<Navigate to="/auth" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;