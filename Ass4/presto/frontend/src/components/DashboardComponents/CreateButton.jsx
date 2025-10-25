import React from 'react';
import ToolbarButton from '../ToolbarButton';
import AddIcon from '@mui/icons-material/Add';
import CreateModal from './CreateModal';
import { setState } from '../../createSlideModalSlice';
import { useDispatch } from 'react-redux';
import { Tooltip } from '@mui/material';
import OutlineIconButton from '../OutlineIconButton';

// Button component to open up the create presentation modal
const CreateButton = () => {
  const dispatch = useDispatch();
  const handleOpen = () => dispatch(setState(true));

  // Viewport size adjustments to the contents of the button
  // Removing text on smaller screen sizes
  const [isLargeViewport, setIsLargeViewport] = React.useState(window.innerWidth > 1050);
  React.useEffect(() => {
    const handleResize = () => {
      setIsLargeViewport(window.innerWidth > 1050);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  return (
    <Tooltip title="Create Presentation">
      <div>
        {isLargeViewport
          ? (
              <ToolbarButton
                buttonName='New Deck'
                name='newPresentation'
                onClick={handleOpen}
                icon={<AddIcon />}
              />
            )
          : (
              <OutlineIconButton
                name='newPresentation'
                onClick={handleOpen}
                icon={<AddIcon />}
                colour='primary'
              />
            )}
        <CreateModal />
      </div>
    </Tooltip>
  )
}

export default CreateButton;
