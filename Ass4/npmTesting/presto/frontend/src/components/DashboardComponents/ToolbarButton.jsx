import React from 'react';
import { Button } from '@mui/material';

const ToolbarButton = ({ buttonName, onClick, icon }) => {
  return (
    <Button variant="outlined" startIcon={icon} color='primary' sx={{
      flexGrow: '0',
      flexShrink: '0',
    }} onClick={onClick}>
      {buttonName}
    </Button>
  )
}

export default ToolbarButton
