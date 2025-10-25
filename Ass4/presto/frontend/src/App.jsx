import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setToken } from './tokenSlice';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Edit from './pages/Edit';
import Preview from './pages/Preview';
import './global.css';
import RevisionHistory from './pages/RevisionHistory';
import 'typeface-merriweather';
import 'typeface-roboto';
import 'typeface-exo';
import Reorder from './pages/Reorder';

// Theme for application
const darkTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#FFFFFF',
      light: '#FFFFFF',
      dark: '#121212',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#191970',
      dark: '#f5f5f5',
    },
  },
  typography: {
    fontFamily: [
      'Arial',
      'Roboto',
      'Merriweather',
      'Exo',
    ].join(','),
  },
})

// Main app component
const App = () => {
  if (localStorage.getItem('token')) {
    const token = localStorage.getItem('token');
    const dispatch = useDispatch();
    dispatch(setToken(token));
  }

  return (
    <ThemeProvider theme={darkTheme}>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Navigate to='/login' />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/register' element={<Register />} />
          <Route path='/login' element={<Login />} />
          <Route path='/edit/:id/:page' element={<Edit />} />
          <Route path='/preview/:id/:page' element={<Preview />} />
          <Route path='/revision-history/:id/:page/:version' element={<RevisionHistory />} />
          <Route path='/reorder/:id/' element={<Reorder />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
