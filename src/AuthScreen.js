// virtual-partner-frontend/src/AuthScreen.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

// The Backend URL is accessed via the .env file 
const API_URL = process.env.REACT_APP_API_URL;

function AuthScreen({ onAuthSuccess, setNeedsOnboarding }) {
  const [loading, setLoading] = useState(true);
  // Removed [error, setError] state to fix the "no-unused-vars" warning
  const navigate = useNavigate();

  // --- Session Persistence Logic (WhatsApp/Insta style) ---
  useEffect(() => {
    const checkExistingSession = async () => {
      const existingUserId = localStorage.getItem('user_id');
      if (existingUserId) {
        try {
          // 1. Send the user ID to the deployed Render backend for verification
          const response = await axios.post(`${API_URL}/api/auth/login`, { user_id: existingUserId });
          
          if (response.data.success) {
            // User is valid and session persists
            onAuthSuccess(response.data, false); 
            navigate('/'); // Go straight to chat
          } else {
            // User ID is invalid or marked for new setup
            localStorage.removeItem('user_id');
            setLoading(false);
          }
        } catch (e) {
          // API is unreachable or other error. Cannot confirm session.
          console.error("API Connection Error during session check:", e);
          localStorage.removeItem('user_id');
          setLoading(false);
        }
      } else {
        setLoading(false);
      }
    };
    
    checkExistingSession();
  }, [onAuthSuccess, navigate, setNeedsOnboarding]);


  // --- Action: Redirect to Onboarding for New Users ---
  const handleStartNew = () => {
    setNeedsOnboarding(true);
    navigate('/onboarding');
  };

  if (loading) {
    return (
      <div className="auth-container" style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2>Loading Existing Session...</h2>
      </div>
    );
  }

  return (
    <div className="auth-container" style={{ textAlign: 'center', marginTop: '50px', maxWidth: '400px', margin: '50px auto' }}>
      <h2>Welcome to your Virtual Partner</h2>
      <p>Your session has expired or is new. Please start a new relationship.</p>
      
      <button 
        onClick={handleStartNew} 
        style={{ padding: '10px 20px', fontSize: '16px', backgroundColor: '#008069', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', marginTop: '20px' }}
      >
        Start New Partner Experience (Go to Onboarding)
      </button>
    </div>
  );
}

export default AuthScreen;