import React from 'react';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { deleteToken } from '../tokenSlice';
import ToolbarButton from './ToolbarButton';
import LogoutIcon from '@mui/icons-material/Logout';
import { Tooltip } from '@mui/material';
import OutlineIconButton from './OutlineIconButton';

// Button component that logs the user out
const LogoutButton = () => {
  const token = useSelector((state) => state.token.value);
  const dispatch = useDispatch();

  // Function that logs the user out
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
      alert(err.response.data.error);
    }
  };

  const [isLargeViewport, setIsLargeViewport] = React.useState(window.innerWidth > 768); // Adjust the breakpoint as needed

  React.useEffect(() => {
    const handleResize = () => {
      setIsLargeViewport(window.innerWidth > 768); // Adjust the breakpoint as needed
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  return (
    <Tooltip title="Logout">
      <div>
        {isLargeViewport
          ? (
              <ToolbarButton
                buttonName='Logout'
                name='Logout'
                onClick={logout}
                icon={<LogoutIcon />}
              />
            )
          : (
              <OutlineIconButton
                name='Logout'
                onClick={logout}
                icon={<LogoutIcon />}
                colour='primary'
              />
            )}
      </div>
    </Tooltip>
  )
}

export default LogoutButton;
