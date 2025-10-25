import React from 'react';
import { Tooltip } from '@mui/material'
import AddIcon from '@mui/icons-material/Add';
import ToolbarButton from '../../ToolbarButton';
import OutlineIconButton from '../../OutlineIconButton';

// Button copmonent that opens modal to open add elements modal
const CreateElementButton = ({ onClick }) => {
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
    <Tooltip title='Create Element'>
      <div>
        {isLargeViewport
          ? (
            <ToolbarButton
              buttonName='Element'
              name='CreateElement'
              onClick={onClick}
              icon={<AddIcon />}
              colour='secondary'
              variant='contained'
            />
            )
          : (
            <OutlineIconButton
              name='CreateElement'
              onClick={onClick}
              icon={<AddIcon />}
              colour='secondary'
            />
            )}
      </div>
    </Tooltip>
  )
}

export default CreateElementButton
