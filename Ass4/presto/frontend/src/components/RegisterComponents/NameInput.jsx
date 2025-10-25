import React from 'react';
import RegisterTextInput from './RegisterTextInput'

// Input component for Name
const RegisterName = ({ setName, onKeyDown, error, helperText, name }) => {
  return (
    <RegisterTextInput
      label='Name'
      onChange={(e) => setName(e.target.value)}
      defaultValue='name name'
      onKeyDown={onKeyDown}
      error={error}
      helperText={helperText}
      name={name}
    />
  );
}

export default RegisterName
