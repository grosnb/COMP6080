import React, { useState } from 'react';
import { Modal, Typography, Box, TextField, Toolbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import FadeMenu from './FadeMenu';
import axios from 'axios';
import { setPresentations } from '../../presentationsSlice';
import { useParams } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import ToolbarButton from '../ToolbarButton';

// Modal for changing the background of the slide
const BackgroundModal = ({ setHasChanged, backgroundModal, setBackgroundModal }) => {
  const openState = backgroundModal;
  const dispatch = useDispatch();
  const handleClose = () => setBackgroundModal(false);
  const [selectedScope, setSelectedScope] = useState('This Slide');
  const [backgroundStyle, setBackgroundStyle] = useState('Solid');
  const [backgroundA, setBackgroundA] = useState('white');
  const [backgroundB, setBackgroundB] = useState('white');
  const token = useSelector((state) => state.token.value);
  const { id, page } = useParams();

  // function that updates the redux and database with the new data
  const putStore = async (data) => {
    try {
      await axios.put('http://localhost:5005/store', { store: data }, {
        headers: {
          Authorization: token,
        }
      });
      dispatch(setPresentations(data.presentations));
    } catch (err) {
      alert(err);
    }
  }

  // function that handles the click event, changing the background when
  // necessary
  const handleClick = async () => {
    let bg = '';
    if (backgroundStyle === 'Solid') {
      bg = backgroundA;
    } else {
      bg = `linear-gradient(to right bottom, ${backgroundA}, ${backgroundB})`;
    }
    const response = await axios.get('http://localhost:5005/store', {
      headers: {
        Authorization: token,
      },
    });
    const currPres = response.data.store.presentations.find(
      (pres) => pres.id === id
    );
    if (selectedScope === 'This Slide') {
      const slide = currPres.slideHistory[0][page - 1];
      slide.background = bg;
    } else {
      currPres.background = bg;
    }
    putStore(response.data.store);
    handleClose();
    setHasChanged(true);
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
          width: '60%',
          bgcolor: 'background.paper',
          border: '2px solid #000',
          boxShadow: 24,
          p: 4,
        }}>
          <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ color: 'text.primary', }}>
            Change Background
          </Typography>
          <FadeMenu selected={selectedScope} setSelected={setSelectedScope} menuItems={['This Slide', 'This Presentation']} displayPhrase='Apply to:'/>
          <FadeMenu selected={backgroundStyle} setSelected={setBackgroundStyle} menuItems={['Solid', 'Gradient']} displayPhrase='Solid/Gradient:'/>
          {backgroundStyle === 'Solid'
            ? (
                <TextField color='' label="Solid Colour" margin='normal' fullWidth onChange={e => { setBackgroundA(e.target.value) }} />
              )
            : (
                <React.Fragment>
                  <TextField color='' label="Top-Left Colour" margin='normal' fullWidth onChange={e => { setBackgroundA(e.target.value) }} />
                  <TextField color='' label="Bottom-Right Colour" margin='normal' fullWidth onChange={e => { setBackgroundB(e.target.value) }} />
                </React.Fragment>
              )
          }
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton buttonName='Update' onClick={handleClick} icon={<AddIcon />} />
          </Toolbar>
        </Box>
      </Modal>
    </div>
  );
}

export default BackgroundModal
