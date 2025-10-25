import React from 'react';
import { Tooltip } from '@mui/material'
import SwapHorizIcon from '@mui/icons-material/SwapHoriz';
import ToolbarButton from '../../ToolbarButton';
import OutlineIconButton from '../../OutlineIconButton';

// Button copmonent that opens page to reorder slides
const ReorderSlidesButton = ({ reorder }) => {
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
    <Tooltip title="Reorder Slides">
      <div>
        {isLargeViewport
          ? (
            <ToolbarButton
              buttonName='Reorder'
              name='AddReorder'
              onClick={reorder}
              icon={<SwapHorizIcon />}
              colour='secondary'
              variant='contained'
            />
            )
          : (
            <OutlineIconButton
              name='AddReorder'
              onClick={reorder}
              icon={<SwapHorizIcon />}
              colour='secondary'
            />
            )}
      </div>
    </Tooltip>
  )
}

export default ReorderSlidesButton
