import React, { useState } from 'react';
import { Modal, Typography, Box, TextField, Toolbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setState } from '../../createSlideModalSlice';
import ToolbarButton from '../ToolbarButton';
import AddIcon from '@mui/icons-material/Add';
import { setPresentations } from '../../presentationsSlice';
import { v4 as uuidv4 } from 'uuid';
import { putStore, getStore } from '../../helper';

// Modal for creating a new presentation
const CreateModal = () => {
  const [name, setName] = useState('');
  const openState = useSelector((state) => state.createSlideModal.value);
  const dispatch = useDispatch();
  const handleClose = () => dispatch(setState(false));
  const token = useSelector((state) => state.token.value);

  // Function creates a blank presentation with the default values of a white
  // background and 1 slide, an id is randomly generated.
  const create = async () => {
    try {
      const time = Date.now();
      const uuid = uuidv4();
      const response = (await getStore(token));
      const slides = [{
        backgroundColour: '#FFFFFF',
        background: null,
        transitionIn: null,
        transitionOut: null,
        elements: [],
      }];
      const newPresentation = {
        title: name,
        thumbnail: null,
        description: '',
        id: uuid,
        slideHistory: [slides],
        defaultBackgroundColour: '#FFFFFF',
        defaultFontFamily: 'Arial',
        lastAccessed: time,
        transition: 'None',
      };
      response.presentations.unshift(newPresentation);
      dispatch(setPresentations(response.presentations));
      putStore(response, token);
      handleClose();
    } catch (err) {
      alert(err);
    }
  }
  return (
    <div>
      <Modal
        open={openState}
        onClose={handleClose}
        aria-labelledby="modal-create-presentation-title"
        aria-describedby="modal-create-presentation-description"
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
          <Typography id="modal-create-presentation-title" variant="h6" component="h2" sx={{ color: 'text.primary', }}>
            Create Presentation
          </Typography>
          <TextField color='' label="Presentation Name" name='PresentationNameField' margin='normal' fullWidth onChange={e => setName(e.target.value)} />
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton buttonName='Create' name='CreatePresentation' onClick={create} icon={<AddIcon />} />
          </Toolbar>
        </Box>
      </Modal>
    </div>
  );
}

export default CreateModal;
