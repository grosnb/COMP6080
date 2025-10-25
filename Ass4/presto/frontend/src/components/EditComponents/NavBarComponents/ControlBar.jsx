import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';
import LogoutButton from '../../LogoutButton';
import BackButton from './BackButton';
import DeletePresButton from './DeletePresButton';

// Nav bar component that holds the content of the edit page nav bar
const ControlBar = ({ onBack }) => {
  return (
    <React.Fragment>
      <AppBar position='fixed'>
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Typography variant='h6' color='text.primary' component='div'>
            Presto
          </Typography>
          <Toolbar sx={{ columnGap: '10px' }}>
            <DeletePresButton />
            <BackButton onClick={onBack} />
            <LogoutButton />
          </Toolbar>
        </Toolbar>
      </AppBar>
      {/* Used to prevent elements 'hiding' behind the fixed toolbar */}
      <Toolbar />
    </React.Fragment>
  );
};

export default ControlBar;
