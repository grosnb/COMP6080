import React from 'react';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import TitleModal from './TitleModal';
import { Tooltip } from '@mui/material';

// Button component to open the modal for editing the title
const TitleEditButton = ({ title, setTitle }) => {
  const [openState, setOpenState] = React.useState(false);

  const handleOpen = () => {
    setOpenState(true);
  };

  return (
    <>
      <Tooltip title="Edit Title">
        <IconButton onClick={handleOpen} name='TitleEdit' aria-label='edit' color='secondary'>
          <EditIcon />
        </IconButton>
      </Tooltip>
      <TitleModal
        openState={openState}
        setOpenState={setOpenState}
        title={title}
        setTitle={setTitle}
      />
    </>
  );
};

export default TitleEditButton;
