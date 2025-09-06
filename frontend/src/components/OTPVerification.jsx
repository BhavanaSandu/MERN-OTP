import React, { useState } from 'react';
import axios from '../api';

const OTPVerification = ({ email, onVerified }) => {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const handleVerify = async e => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('/auth/verify-otp', { email, otp });
      onVerified();
    } catch (err) {
      setError(err.response?.data?.message || 'OTP verification failed');
    }
  };

  return (
    <form onSubmit={handleVerify}>
      <input 
        type="text" 
        placeholder="Enter OTP" 
        value={otp} 
        onChange={e => setOtp(e.target.value)} 
        required 
      />
      <button type="submit">Verify OTP</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
};

export default OTPVerification;
