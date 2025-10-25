import React, { useState } from 'react';
import { Modal, Typography, Box, TextField, Toolbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import ToolbarButton from '../../ToolbarButton';
import { setPresentations } from '../../../presentationsSlice';
import { useParams } from 'react-router-dom';
import { putStore, getStore } from '../../../helper';

// Modal for editing the title of the slide deck
const TitleModal = ({ openState, setOpenState, title, setTitle }) => {
  const [name, setName] = useState('');
  const dispatch = useDispatch();
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();
  const handleClose = () => {
    setOpenState(false);
  }

  // Function that updates the title of the presentation in the database
  const update = async () => {
    try {
      const response = (await getStore(token));
      const currPres = response.presentations.find(
        (pres) => pres.id === id
      );
      currPres.title = name;
      setTitle(name);
      dispatch(setPresentations(response.presentations));
      putStore(response, token);
      handleClose();
    } catch (err) {
      alert(err);
    }
  };

  const enterEvent = (e) => {
    if (e.key === 'Enter') {
      update();
    }
  }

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
            width: '70%',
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
            Updated Presentation Title
          </Typography>
          <TextField
            name='NewPresentationName'
            color=''
            label='Presentation Name'
            margin='normal'
            fullWidth
            defaultValue={title}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={e => enterEvent(e)}
          />
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton buttonName='Update' name='UpdateTitle' onClick={update} />
          </Toolbar>
        </Box>
      </Modal>
    </div>
  );
};

export default TitleModal;
