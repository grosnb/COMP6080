import React from 'react';
import ToolbarButton from '../../ToolbarButton';
import BackIcon from '@mui/icons-material/ArrowBackIosNew';
import { useNavigate } from 'react-router-dom';
import { Tooltip } from '@mui/material';
import OutlineIconButton from '../../OutlineIconButton';

// Button component that navigates the user back to the dashboard
const BackButton = ({ onClick }) => {
  const navigate = useNavigate();
  const goToDashboard = () => {
    navigate('/dashboard');
  }

  let handleClick = onClick;
  if (!handleClick) {
    handleClick = goToDashboard;
  }

  // Text content of button is displayed depending on the viewport size
  const [isLargeViewport, setIsLargeViewport] = React.useState(window.innerWidth > 750);
  React.useEffect(() => {
    const handleResize = () => {
      setIsLargeViewport(window.innerWidth > 750);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <Tooltip title="Back to Dashboard">
      <div>
        {isLargeViewport
          ? (
            <ToolbarButton
              buttonName='Back'
              name='BackButton'
              onClick={handleClick}
              icon={<BackIcon />}
            />
            )
          : (
            <OutlineIconButton
              name='BackButton'
              onClick={handleClick}
              icon={<BackIcon />}
              colour='primary'
            />
            )}
      </div>
    </Tooltip>
  );
};

export default BackButton;
