import React from 'react';
import RegisterTextInput from './RegisterTextInput'

// Input component for Email
const EmailInput = ({ setEmail, onKeyDown, error, helperText, name }) => {
  return (
    <RegisterTextInput
      label='Email'
      onChange={(e) => setEmail(e.target.value)}
      defaultValue='email'
      onKeyDown={onKeyDown}
      error={error}
      helperText={helperText}
      name={name}
    />
  );
}

export default EmailInput
