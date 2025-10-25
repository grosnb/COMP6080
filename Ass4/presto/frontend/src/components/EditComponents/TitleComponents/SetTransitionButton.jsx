import React from 'react';
import { Tooltip } from '@mui/material'
import AnimationIcon from '@mui/icons-material/Animation';
import ToolbarButton from '../../ToolbarButton';
import OutlineIconButton from '../../OutlineIconButton';

// Button component to open transition modal
const SetTransitionButton = ({ setTransitionModal }) => {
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
    <Tooltip title="Update Transition">
      <div>
        {isLargeViewport
          ? (
            <ToolbarButton
              buttonName='Transition'
              name='AddTransition'
              onClick={e => setTransitionModal(true)}
              icon={<AnimationIcon />}
              colour='secondary'
              variant='contained'
            />
            )
          : (
            <OutlineIconButton
              name='AddTransition'
              onClick={e => setTransitionModal(true)}
              icon={<AnimationIcon />}
              colour='secondary'
            />
            )}
      </div>
    </Tooltip>
  )
}

export default SetTransitionButton
