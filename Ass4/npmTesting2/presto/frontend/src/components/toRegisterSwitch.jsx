import React from 'react';
import { useNavigate } from 'react-router-dom';

function toRegisterSwitch () {
  const navigate = useNavigate();
  return <button onClick={() => navigate('/Register')}>Go to Register</button>;
}

export default toRegisterSwitch;
