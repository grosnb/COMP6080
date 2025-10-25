import React, { useState } from 'react';
import { Modal, Typography, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setState } from '../../createSlideModalSlice';
import FadeMenu from './FadeMenu';
import CreateElementForm from './CreateElementForm';

// Modal for creating an element on the edit page
const CreateElementModal = ({ setHasChanged }) => {
  const openState = useSelector((state) => state.createSlideModal.value);
  const dispatch = useDispatch();
  const handleClose = () => dispatch(setState(false));
  const [selected, setSelected] = useState('Text')

  return (
    <div>
      <Modal
        open={openState}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70%',
          bgcolor: 'background.paper',
          border: '2px solid #000',
          boxShadow: 24,
          p: 4,
        }}>
          <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ color: 'text.primary', }}>
            Create Element
          </Typography>
          <FadeMenu name='CreateElementMenu' selected={ selected } setSelected={ setSelected } />
          <CreateElementForm selected={ selected } setHasChanged={setHasChanged} />
        </Box>
      </Modal>
    </div>
  );
}

export default CreateElementModal
