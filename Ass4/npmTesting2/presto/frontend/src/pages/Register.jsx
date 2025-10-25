import React from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setToken } from '../tokenSlice';
import axios from 'axios';

import ToLoginSwitch from '../components/toLoginSwitch';

function Register () {
  const token = useSelector((state) => state.token.value);
  const dispatch = useDispatch();
  const [email, setEmail] = React.useState('email');
  const [password, setPassword] = React.useState('password');
  const [name, setName] = React.useState('name name');
  const navigate = useNavigate();

  if (token !== null) {
    return <Navigate to="/dashboard" />;
  }

  const register = async () => {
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
      Name:{' '}
      <input
        type='text'
        onChange={(e) => setName(e.target.value)}
        placeholder={name}
      />
      <br />
      <button onClick={register}>Register</button>
      <ToLoginSwitch />
    </>
  );
}

export default Register;
