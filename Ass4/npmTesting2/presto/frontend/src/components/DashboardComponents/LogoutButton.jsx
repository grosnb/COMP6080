import React from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { deleteToken } from '../../tokenSlice';
import ToolbarButton from './ToolbarButton';
import LogoutIcon from '@mui/icons-material/Logout';

function LogoutButton () {
  const token = useSelector((state) => state.token.value);
  const dispatch = useDispatch();
  const logout = async () => {
    try {
      await axios.post(
        'http://localhost:5005/admin/auth/logout',
        {},
        {
          headers: {
            Authorization: token,
          },
        }
      );
      dispatch(deleteToken());
    } catch (err) {
      console.log(err);
      alert(err.response.data.error);
    }
  };
  return (
    <ToolbarButton buttonName="Logout" onClick={logout} icon={<LogoutIcon />} />
  )
}

export default LogoutButton;
