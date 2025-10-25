import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Container } from '@mui/material';
import PrestoToolbar from '../components/DashboardComponents/PrestoToolbar';
import PresentationList from '../components/DashboardComponents/PresentationList';

// Component for the dashboard page
function Dashboard () {
  const token = useSelector(state => state.token.value);

  if (token === null) {
    return <Navigate to='/login' />;
  }

  return (
    <Container>
      <PrestoToolbar />
      <PresentationList />
    </Container>
  );
}

export default Dashboard;
