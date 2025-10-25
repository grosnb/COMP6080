import React, { useState } from 'react';
import { Container } from '@mui/material';
import PrestoToolbar from './components/DashboardComponents/PrestoToolbar';

const Dashboard = () => {
  const [searchQuery, setSearchQuery] = useState('');
  return (
    <Container>
      <PrestoToolbar setSearchQuery={ setSearchQuery } />
      <p>{ searchQuery }</p>
    </Container>
  )
}

export default Dashboard
