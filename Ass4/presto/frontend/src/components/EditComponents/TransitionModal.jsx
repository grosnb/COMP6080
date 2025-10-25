import React, { useState } from 'react';
import { Modal, Typography, Box, Toolbar } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import FadeMenu from './FadeMenu';
import axios from 'axios';
import { setPresentations } from '../../presentationsSlice';
import { useParams } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import ToolbarButton from '../ToolbarButton';

// Modal for the transitions between slides
const TransitionModal = ({ setHasChanged, transitionModal, setTransitionModal }) => {
  const openState = transitionModal;
  const dispatch = useDispatch();
  const handleClose = () => setTransitionModal(false);
  const [transition, setTransition] = useState('');
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();

  // function that puts the new data in redux and database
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

  // Function that handles click event, adding the transition to the database
  // and redux
  const handleClick = async () => {
    const response = await axios.get('http://localhost:5005/store', {
      headers: {
        Authorization: token,
      },
    });
    const currPres = response.data.store.presentations.find(
      (pres) => pres.id === id
    );
    currPres.transition = transition;
    putStore(response.data.store);
    handleClose();
    setHasChanged(true);
  }

  // Function that adds the transition in
  const prepopulate = async () => {
    const response = await axios.get('http://localhost:5005/store', {
      headers: {
        Authorization: token,
      },
    });
    const currPres = response.data.store.presentations.find(
      (pres) => pres.id === id
    );
    if (transition === '') {
      setTransition(currPres.transition);
    }
  }

  prepopulate();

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
          width: '50%',
          bgcolor: 'background.paper',
          border: '2px solid #000',
          boxShadow: 24,
          p: 4,
        }}>
          <Typography id="modal-modal-title" variant="h6" component="h2" sx={{ color: 'text.primary', }}>
            Change Transition
          </Typography>
          <FadeMenu selected={transition} setSelected={setTransition} menuItems={['None', 'Fade']} displayPhrase='Transition:'/>
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton buttonName='Update' onClick={handleClick} icon={<AddIcon />} />
          </Toolbar>
        </Box>
      </Modal>
    </div>
  );
}

export default TransitionModal
