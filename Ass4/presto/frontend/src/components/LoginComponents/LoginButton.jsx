import React from 'react';
import BaseButton from '../BaseButton';

// Button component that sends a request to log in the user
function LoginButton ({ onClick }) {
  return (
    <BaseButton buttonName='Login' onClick={onClick}/>
  );
}

export default LoginButton;
