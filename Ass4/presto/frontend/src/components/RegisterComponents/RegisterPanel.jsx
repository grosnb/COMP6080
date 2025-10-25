import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setToken } from '../../tokenSlice';
import axios from 'axios';
import { Paper, Grid, Typography } from '@mui/material';
import ToLoginButton from './toLoginButton';
import { useTheme } from '@mui/material/styles';
import EmailInput from './EmailInput';
import PasswordInput from './PasswordInput';
import NameInput from './NameInput';
import RegisterButton from './RegisterButton';
import ConfirmPasswordInput from './ConfirmPasswordInput';

// Component for the register page
const RegisterPanel = () => {
  const theme = useTheme();
  const token = useSelector((state) => state.token.value);
  const dispatch = useDispatch();
  const [email, setEmail] = React.useState('email');
  const [password, setPassword] = React.useState('password');
  const [passwordConfirm, setPasswordConfirm] = React.useState('password');
  const [name, setName] = React.useState('name name');
  const [error, setError] = React.useState('')
  const navigate = useNavigate();

  React.useEffect(() => {
    if (token !== null) {
      navigate('/dashboard');
    }
  }, [token]);

  // Function that registers the user, returning appropriate errors when
  // necessary
  const register = async () => {
    if (email === '') {
      setError('Email field is empty');
      return;
    }
    if (password === '') {
      setError('Password field is empty');
      return;
    }
    if (passwordConfirm === '') {
      setError('Confirm Password field is empty');
      return;
    }
    if (name === '') {
      setError('Name field is empty');
      return;
    }
    if (password !== passwordConfirm) {
      setError('Confirmation Password does not match Password');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:5005/admin/auth/register',
        {
          email,
          password,
          name,
        }
      );
      await axios.put(
        'http://localhost:5005/store',
        {
          store: { presentations: [] }
        },
        {
          headers: {
            Authorization: response.data.token,
          }
        }
      );
      dispatch(setToken(response.data.token));
      navigate('/dashboard');
    } catch (err) {
      setError(err.response.data.error)
      // alert(err.response.data.error);
    }
  };

  // Following functions handle the updating of state based on input fields
  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      register();
    }
  };

  const handleEmail = (event) => {
    setEmail(event);
    if (error.includes('Email')) {
      setError('');
    }
  }

  const handlePasswordConfirm = (event) => {
    setPasswordConfirm(event);
    if (error.includes('Confirmation Password')) {
      setError('');
    }
  }

  const handlePassword = (event) => {
    setPassword(event);
    if (error.startsWith('Password')) {
      setError('');
    }
  }

  const handleName = (event) => {
    setName(event);
    if (error.includes('Name')) {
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
                Presto Register
              </Typography>
            </Grid>
            <Grid item xs>
              <EmailInput
                name='RegisterEmailInput'
                setEmail={handleEmail}
                onKeyDown={handleKeyDown}
                error={error.includes('Email')}
                helperText={error.includes('Email') ? error : ''}
              />
            </Grid>
            <Grid item xs>
              <PasswordInput
                name='RegisterPasswordInput'
                setPassword={handlePassword}
                onKeyDown={handleKeyDown}
                error={error.startsWith('Password')}
                helperText={error.startsWith('Password') ? error : ''}
              />
            </Grid>
            <Grid item xs>
              <ConfirmPasswordInput
                name='RegisterConfirmPasswordInput'
                setConfirmPassword={handlePasswordConfirm}
                onKeyDown={handleKeyDown}
                error={error.includes('Confirmation Password')}
                helperText={error.includes('Confirmation Password') ? error : ''}
              />
            </Grid>
            <Grid item xs>
              <NameInput setName={handleName}
                name='RegisterNameInput'
                onKeyDown={handleKeyDown}
                error={error.includes('Name')}
                helperText={error.includes('Name') ? error : ''}
              />
            </Grid>
            <Grid item xs>
              <RegisterButton onClick={register} sx={{ mt: 3, mb: 2 }}/>
            </Grid>
            <Grid item xs>
              <ToLoginButton sx={{ mt: 3, mb: 2 }}/>
            </Grid>
          </Grid>
        </Paper>
      </Grid>
    </Grid>
  );
}

export default RegisterPanel;
