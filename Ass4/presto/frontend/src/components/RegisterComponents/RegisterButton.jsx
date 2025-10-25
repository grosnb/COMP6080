import React from 'react';
import BaseButton from '../BaseButton';

// Button component to trigger the registration of a user
function RegisterButton ({ onClick }) {
  return (
    <BaseButton buttonName='Register' onClick={onClick}/>
  );
}

export default RegisterButton;
