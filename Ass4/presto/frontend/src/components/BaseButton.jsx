import React from 'react';
import { Button } from '@mui/material';

// Button component as a base
const BaseButton = ({ buttonName, onClick, icon }) => {
  return (
    <Button variant="outlined" fullWidth
      startIcon={icon}
      color='primary'
      margin="dense"
      sx={{
        flexGrow: '0',
        flexShrink: '0',
      }} onClick={onClick}>
      {buttonName}
    </Button>
  )
}

export default BaseButton
