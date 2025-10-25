import React from 'react';
import { useNavigate } from 'react-router-dom';
import BaseButton from '../BaseButton';

// Button component that sends the user to the register page
const toRegisterButton = () => {
  const navigate = useNavigate();
  return (
    <BaseButton
      buttonName='Go to Register'
      onClick={() => navigate('/register')}
      margin="10px"/>
  );
}

export default toRegisterButton;
