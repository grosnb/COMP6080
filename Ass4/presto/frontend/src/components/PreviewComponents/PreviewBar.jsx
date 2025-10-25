import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import LogoutButton from '../LogoutButton';

// Component holding the preview nav bar
const PreviewBar = () => {
  return (
    <React.Fragment>
      <AppBar position='fixed'>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant='h6' color='text.primary' component='div'>
            Presto
          </Typography>
          <Toolbar sx={{ columnGap: '10px' }}>
            <LogoutButton />
          </Toolbar>
        </Toolbar>
      </AppBar>
      {/* Used to prevent elements 'hiding' behind the fixed toolbar */}
      <Toolbar />
    </React.Fragment>
  );
};

export default PreviewBar;
