import React from 'react';
import { Tooltip } from '@mui/material'
import Wallpaper from '@mui/icons-material/Wallpaper';
import ToolbarButton from '../../ToolbarButton';
import OutlineIconButton from '../../OutlineIconButton';

// Button copmonent that opens modal to add a background
const AddBackgroundButton = ({ setBackgroundModal }) => {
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
    <Tooltip title="Add Background">
      <div>
        {isLargeViewport
          ? (
            <ToolbarButton
              buttonName='Background'
              name='AddBackground'
              onClick={e => setBackgroundModal(true)}
              icon={<Wallpaper />}
              colour='secondary'
              variant='contained'
            />
            )
          : (
            <OutlineIconButton
              name='AddBackground'
              onClick={e => setBackgroundModal(true)}
              icon={<Wallpaper />}
              colour='secondary'
            />
            )}
      </div>
    </Tooltip>
  )
}

export default AddBackgroundButton
