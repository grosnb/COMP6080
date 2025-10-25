import React from 'react';
import { Button } from '@mui/material';

// Button component as a base for tool bar
const ToolbarButton = ({ buttonName, onClick, icon, colour, variant, name }) => {
  let chosenColour = 'primary';
  if (colour) {
    chosenColour = colour;
  }
  return (
    <Button variant="outlined" startIcon={icon} color={chosenColour}
      name={name}
      sx={{
        flexGrow: '0',
        flexShrink: '0',
        variant,
      }} onClick={onClick}>
      {buttonName}
    </Button>
  )
}

export default ToolbarButton
