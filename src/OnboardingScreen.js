// virtual-partner-frontend/src/OnboardingScreen.js

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const API_URL = process.env.REACT_APP_API_URL;

function OnboardingScreen({ onOnboardingComplete }) {
  const [gender, setGender] = useState('');
  const [partnerName, setPartnerName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!gender || !partnerName) {
      setError('Please select your gender and name your partner.');
      return;
    }
    setLoading(true);
    setError('');

    try {
      // Calls your /api/auth/register endpoint on the Render backend
      const response = await axios.post(`${API_URL}/api/auth/register`, {
        user_gender: gender,
        partner_name: partnerName,
        // Optional: email/password fields could be added here
      });

      if (response.data.success) {
        const userData = response.data;
        localStorage.setItem('user_id', userData.user_id);
        
        onOnboardingComplete(userData); // Set the user state
        navigate('/'); // Go to the main chat screen
      } else {
        setError('Registration failed. Please try again.');
      }
    } catch (e) {
      console.error("Registration error:", e);
      setError('Server error during registration. Check console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="onboarding-container" style={{ maxWidth: '400px', margin: '50px auto' }}>
      <h2>Let's set up your Virtual Partner</h2>
      
      <form onSubmit={handleRegister}>
        {/* Step 1: Choose Your Gender */}
        <div style={{ marginBottom: '20px' }}>
          <label>1. I am:</label><br />
          <select value={gender} onChange={(e) => setGender(e.target.value)} disabled={loading}>
            <option value="">-- Select --</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          <p style={{ fontSize: '0.8em', color: '#666' }}>
            *Your partner will be assigned the opposite gender based on your choice (Dual Personality System).
          </p>
        </div>

        {/* Step 2: Name Your Partner */}
        <div style={{ marginBottom: '20px' }}>
          <label>2. Name your Virtual Partner:</label>
          <input 
            type="text" 
            value={partnerName} 
            onChange={(e) => setPartnerName(e.target.value)} 
            placeholder="e.g., Ritu, Amit, or a custom name"
            required
            disabled={loading}
          />
        </div>

        {error && <p style={{ color: 'red' }}>{error}</p>}
        
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : 'Start Conversation'}
        </button>
      </form>
    </div>
  );
}

export default OnboardingScreen;