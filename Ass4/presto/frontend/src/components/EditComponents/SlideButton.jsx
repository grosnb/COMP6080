import React from 'react';
import IconButton from '@mui/material/IconButton';

// Slide button component that only displays an icon as the button
const SlideButton = ({ onClick, icon, name, colour }) => {
  return (
    <IconButton
      variant='outlined'
      color= {colour || 'secondary'}
      name={name}
      sx={{
        flexGrow: '0',
        flexShrink: '0',
      }}
      onClick={onClick}
    >
      {icon}
    </IconButton>
  );
};

export default SlideButton;
