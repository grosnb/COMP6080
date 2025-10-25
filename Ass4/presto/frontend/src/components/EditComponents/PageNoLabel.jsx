import React from 'react';
import { Typography } from '@mui/material';

// Component that displays the current page number being displayed in the bottom
// left of a slide
const PageNoLabel = ({ pageNo }) => {
  return (
    <Typography
      sx={{
        position: 'absolute',
        bottom: 2,
        left: 7,
        color: 'black',
        fontSize: '1em',
        zIndex: 1500,
      }}
    >
      {String(pageNo + 1)}
    </Typography>
  );
};

export default PageNoLabel;
