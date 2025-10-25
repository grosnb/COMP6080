import React from 'react';
import RegisterTextInput from './RegisterTextInput'

// Input component for confirming password
const RegisterPassword = ({ setConfirmPassword, onKeyDown, error, helperText, name }) => {
  return (
    <RegisterTextInput
      label='Confirm Password'
      onChange={(e) => setConfirmPassword(e.target.value)}
      defaultValue='password'
      onKeyDown={onKeyDown}
      error={error}
      helperText={helperText}
      name={name}
    />
  );
}

export default RegisterPassword
