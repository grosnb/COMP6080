import React from 'react';
import { Button } from '@mui/material';

// Button component as a base for outlined icon buttons
const OutlineIconButton = ({ onClick, icon, colour, variant, name }) => {
  let chosenColour = 'primary';
  if (colour) {
    chosenColour = colour;
  }
  return (
    <Button variant="outlined" color={chosenColour}
      name={name}
      sx={{
        flexGrow: '0',
        flexShrink: '0',
        variant
      }} onClick={onClick}>
      {icon}
    </Button>
  )
}

export default OutlineIconButton
