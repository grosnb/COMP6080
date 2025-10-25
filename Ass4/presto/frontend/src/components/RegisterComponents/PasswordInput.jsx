import React from 'react';
import RegisterTextInput from './RegisterTextInput'

// Input component for password
const RegisterPassword = ({ setPassword, onKeyDown, error, helperText, name }) => {
  return (
    <RegisterTextInput
      label='Password'
      onChange={(e) => setPassword(e.target.value)}
      defaultValue='password'
      onKeyDown={onKeyDown}
      error={error}
      helperText={helperText}
      name={name}
    />
  );
}

export default RegisterPassword
