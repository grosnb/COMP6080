import React from 'react';
import { TextField } from '@mui/material';

// Input component for the register and login pages
const RegisterTextInput = ({ label, defaultValue, onChange, onKeyDown, error, helperText, name }) => {
  return (
    <TextField
      id="outlined-basic"
      fullWidth
      required
      label={label}
      variant="outlined"
      defaultValue={defaultValue}
      onChange={onChange}
      onKeyDown={onKeyDown}
      error={error}
      helperText={helperText}
      name={name}
    />
  );
}

export default RegisterTextInput
