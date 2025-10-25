import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import ControlBar from '../components/EditComponents/NavBarComponents/ControlBar';
import SlidesList from '../components/ReorderComponents/SlidesList';

// Component for the reorder page
function Reorder () {
  return (
    <Container>
      <ControlBar />
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography variant='h4'>
          Rearrange Slides. Click Back to Save.
        </Typography>
      </Box>
      <SlidesList />
    </Container>
  );
}

export default Reorder;
