import React from 'react';
import { Button } from '@mui/material';

// Button component that displays an icon without the outline
const NoOutlineButton = ({ onClick, icon }) => {
  return (
    <Button
      variant='text'
      startIcon={icon}
      color='secondary'
      sx={{
        flexGrow: '0',
        flexShrink: '0',
      }}
      onClick={onClick}
    >
    </Button>
  );
};

export default NoOutlineButton;
