import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setToken } from '../../tokenSlice';
import axios from 'axios';
import { Paper, Grid, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import EmailInput from '../RegisterComponents/EmailInput';
import PasswordInput from '../RegisterComponents/PasswordInput';
import LoginButton from './LoginButton';
import ToRegisterButton from './toRegisterButton';

// Component that holds the input fields and buttons for the login page
const LoginPanel = () => {
  const theme = useTheme();
  const token = useSelector((state) => state.token.value);
  const dispatch = useDispatch();
  const [email, setEmail] = React.useState('email');
  const [password, setPassword] = React.useState('password');
  const [error, setError] = React.useState('')
  const navigate = useNavigate();

  React.useEffect(() => {
    if (token !== null) {
      navigate('/dashboard');
    }
  }, [token]);

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      login();
    }
  };

  // Function that handles the login, outputting the appropriate errors as
  // necessary
  const login = async () => {
    if (email === '') {
      setError('Email field is empty');
      return;
    }
    if (password === '') {
      setError('Password field is empty');
      return;
    }
    try {
      const response = await axios.post(
        'http://localhost:5005/admin/auth/login',
        {
          email,
          password,
        }
      );
      dispatch(setToken(response.data.token));
      navigate('/dashboard');
    } catch (err) {
      if (err.response.data.error === 'Invalid username or password') {
        console.log('here')
        setError('Invalid email or password')
      }
    }
  };

  // Function to store the email details
  const handleEmail = (event) => {
    setEmail(event);
    if (error.includes('email')) {
      setError('');
    }
  }

  // Function to store the password details
  const handlePassword = (event) => {
    setPassword(event);
    if (error.includes('password')) {
      setError('');
    }
  }

  return (
    <Grid container justifyContent="center" alignItems="center" sx={{ height: '100vh' }} bgcolor={theme.palette.background.default}>
      <Grid item xs={12} sm={8} md={6} lg={4}>
        <Paper elevation={1} sx={{ padding: '30px' }}>
          <Grid container spacing={2} direction="column">
            <Grid item xs sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}>
              <Typography variant="h6" color="text.primary" component="div">
                Presto Login
              </Typography>
            </Grid>
            <Grid item xs>
              <EmailInput
                name='LoginEmailInput'
                setEmail={handleEmail}
                onKeyDown={handleKeyDown}
                error={error.includes('email')}
                helperText={error.includes('email') ? error : ''}
              />
            </Grid>
            <Grid item xs>
              <PasswordInput
                name='LoginPasswordInput'
                setPassword={handlePassword}
                onKeyDown={handleKeyDown}
                error={error.includes('password')}
                helperText={error.includes('password') ? error : ''}
              />
            </Grid>
            <Grid item xs>
              <LoginButton onClick={login} sx={{ mt: 3, mb: 2 }}/>
            </Grid>
            <Grid item xs>
              <ToRegisterButton sx={{ mt: 3, mb: 2 }}/>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
    </Grid>
  );
}

export default LoginPanel;
