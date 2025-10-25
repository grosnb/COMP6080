import React, { useState } from 'react';
import { Modal, Typography, Box, TextField, Toolbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setState } from '../../createSlideModalSlice';
import ToolbarButton from './ToolbarButton';
import AddIcon from '@mui/icons-material/Add';
import axios from 'axios';
import { setPresentations } from '../../presentationsSlice';

const CreateModal = () => {
  const putStore = async (data) => {
    try {
      await axios.put('http://localhost:5005/store', { store: data }, {
        headers: {
          Authorization: token,
        }
      });
    } catch (err) {
      alert(err);
    }
  }
  const getStore = async () => {
    try {
      const response = await axios.get('http://localhost:5005/store', {
        headers: {
          Authorization: token,
        },
      });
      return response;
    } catch (err) {
      alert(err);
    }
  };
  const [name, setName] = useState('');
  const openState = useSelector((state) => state.createSlideModal.value);
  const dispatch = useDispatch();
  const handleClose = () => dispatch(setState(false));
  const token = useSelector((state) => state.token.value);
  const create = async () => {
    try {
      const time = Date.now();
      const response = (await getStore()).data.store.store;
      const newPresentation = {
        title: name,
        thumbnail: null,
        description: '',
        slides: [{
          backgroundColour: '#FFFFFF',
          background: null,
          transitionIn: null,
          transitionOut: null,
          elements: [],
        }],
        defaultBackgroundColour: '#FFFFFF',
        defaultFontFamily: 'Arial',
        lastAccessed: time,
      };
      response.presentations.unshift(newPresentation);
      dispatch(setPresentations(response.presentations));
      putStore(response);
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
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 400,
          bgcolor: 'background.paper',
          border: '2px solid #000',
          boxShadow: 24,
          p: 4,
        }}>
          <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ color: 'text.primary', }}>
            Create Presentation
          </Typography>
          <TextField color='' label="Presentation Name" margin='normal' fullWidth onChange={e => setName(e.target.value)} />
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton buttonName='Create' onClick={create} icon={<AddIcon />} />
          </Toolbar>
        </Box>
      </Modal>
    </div>
  );
}

export default CreateModal;
