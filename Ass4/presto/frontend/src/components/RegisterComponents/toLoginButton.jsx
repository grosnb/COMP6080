import React from 'react';
import { useNavigate } from 'react-router-dom';
import BaseButton from '../BaseButton';

// Button component to go to the login page
const toLoginButton = () => {
  const navigate = useNavigate();
  return (
    <BaseButton
      buttonName='Go to Login'
      onClick={() => navigate('/login')}
      margin="10px"/>
  );
}

export default toLoginButton;
