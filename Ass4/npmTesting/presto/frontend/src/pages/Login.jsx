import React from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setToken } from '../tokenSlice';
import axios from 'axios';

import ToRegisterSwitch from '../components/toRegisterSwitch';

function Login () {
  const token = useSelector((state) => state.token.value);
  const dispatch = useDispatch();
  const [email, setEmail] = React.useState('email');
  const [password, setPassword] = React.useState('password');
  const navigate = useNavigate();

  if (token !== null) {
    return <Navigate to="/dashboard" />;
  }

  const login = async () => {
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
      alert(err.response.data.error);
    }
  };

  return (
    <>
      Email:{' '}
      <input
        type='text'
        onChange={(e) => setEmail(e.target.value)}
        placeholder={email}
      />
      <br />
      Password:{' '}
      <input
        type='text'
        onChange={(e) => setPassword(e.target.value)}
        placeholder={password}
      />
      <br />
      <button onClick={login}>Login</button>
      <ToRegisterSwitch />
    </>
  );
}

export default Login;
