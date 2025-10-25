import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import PrestoSearchBar from './PrestoSearchBar';
import LogoutButton from '../LogoutButton';
import CreateButton from './CreateButton';

// Component that contains the navbar for the dashboard
const PrestoToolbar = () => {
  return (
    <React.Fragment>
      <AppBar position='fixed'>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant="h6" color="text.primary" component="div">
            Presto
          </Typography>
          <PrestoSearchBar />
          <Toolbar sx={{ columnGap: '10px' }}>
            <CreateButton />
            <LogoutButton />
          </Toolbar>
        </Toolbar>
      </AppBar>
      {/* Used to prevent elements 'hiding' behind the fixed toolbar */}
      <Toolbar />
    </React.Fragment>
  )
}

export default PrestoToolbar
