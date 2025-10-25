import React from 'react';
import { Modal, Typography, Box, Toolbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setState } from '../../../deletePresModalSlice';
import ToolbarButton from '../../ToolbarButton';
import { setPresentations } from '../../../presentationsSlice';
import { useParams, useNavigate } from 'react-router-dom';
import { putStore, getStore } from '../../../helper';

// Modal for confirming whether to delete the current presentation or not
const DeletePresModal = () => {
  const openState = useSelector((state) => state.deletePresModal.value);
  const dispatch = useDispatch();
  const handleClose = () => dispatch(setState(false));

  const token = useSelector((state) => state.token.value);
  const { id } = useParams();

  const navigate = useNavigate();
  const goToDashboard = () => {
    navigate('/dashboard');
  };

  // Function to delete this presentation from the database
  const accept = async () => {
    try {
      const response = (await getStore(token));
      response.presentations = response.presentations.filter(
        (pres) => pres.id !== id
      );
      dispatch(setPresentations(response.presentations));
      putStore(response, token);
      handleClose();
      goToDashboard();
    } catch (err) {
      alert(err);
    }
  };

  // Function to cancel the deletion of this presentation
  const decline = () => {
    handleClose();
  };

  return (
    <div>
      <Modal
        open={openState}
        onClose={handleClose}
        aria-labelledby='modal-modal-title'
        aria-describedby='modal-modal-description'
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '40%',
            bgcolor: 'background.paper',
            border: '2px solid #000',
            boxShadow: 24,
            p: 4,
          }}
        >
          <Typography
            id='modal-modal-title'
            variant='h6'
            component='h2'
            sx={{ color: 'text.primary' }}
          >
            Are you sure?
          </Typography>
          <Toolbar sx={{ justifyContent: 'space-evenly' }} disableGutters>
            <ToolbarButton
              buttonName='Yes'
              name="Yes"
              onClick={accept}
            />
            <ToolbarButton
              buttonName='No'
              onClick={decline}
            />
          </Toolbar>
        </Box>
      </Modal>
    </div>
  );
};

export default DeletePresModal;
