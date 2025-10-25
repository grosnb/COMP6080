import React from 'react';
import ToolbarButton from '../../ToolbarButton';
import BinIcon from '@mui/icons-material/DeleteOutline';
import DeletePresModal from './DeletePresModal';
import { setState } from '../../../deletePresModalSlice';
import { useDispatch } from 'react-redux';
import { Tooltip } from '@mui/material';
import OutlineIconButton from '../../OutlineIconButton';

// Button component for deleting the slide deck (presentation)
// Clicking this button will bring up the confirmation modal
const DeletePresButton = () => {
  const dispatch = useDispatch();
  const handleOpen = () => dispatch(setState(true));
  const [isLargeViewport, setIsLargeViewport] = React.useState(window.innerWidth > 750); // Adjust the breakpoint as needed

  React.useEffect(() => {
    const handleResize = () => {
      setIsLargeViewport(window.innerWidth > 750); // Adjust the breakpoint as needed
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <Tooltip title="Delete Slide Deck">
      <div>
        {isLargeViewport
          ? (
          <ToolbarButton
            buttonName='Delete Deck'
            name='DeletePresentation'
            onClick={handleOpen}
            icon={<BinIcon />}
          />
            )
          : (
          <OutlineIconButton
            name='DeletePresentation'
            onClick={handleOpen}
            icon={<BinIcon />}
            colour='primary'
          />
            )}
        <DeletePresModal />

      </div>
    </Tooltip>
  );
};

export default DeletePresButton;
