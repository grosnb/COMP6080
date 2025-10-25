import React from 'react';
import { useNavigate } from 'react-router-dom';

function toLoginSwitch () {
  const navigate = useNavigate();
  return <button onClick={() => navigate('/login')}>Go to Login</button>;
}

export default toLoginSwitch;
