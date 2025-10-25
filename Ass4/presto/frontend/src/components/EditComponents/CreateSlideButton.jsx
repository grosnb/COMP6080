import React from 'react';
import IconButton from '@mui/material/IconButton';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from 'react-redux';
import { setPresentations } from '../../presentationsSlice';
import { useParams } from 'react-router-dom';
import { putStore, getStore } from '../../helper';

// Button that adds a new slide
const CreateSlideButton = ({ pageNo, setPageNo }) => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();

  // function that adds a new slide and switches current page to the new slide
  const createSlide = async () => {
    try {
      const response = (await getStore(token));
      const currPres = response.presentations.find((pres) => pres.id === id);
      const newSlide = {
        backgroundColour: currPres.defaultBackgroundColour,
        background: null,
        transitionIn: null,
        transitionOut: null,
        elements: [],
      };

      const newRevision = [...currPres.slideHistory[0]];
      newRevision.push(newSlide);
      currPres.slideHistory.unshift(newRevision);
      dispatch(setPresentations(response.presentations));
      putStore(response, token);
      setPageNo(currPres.slideHistory[0].length - 1);
    } catch (err) {
      alert(err);
    }
  };

  return (
    <>
      <IconButton name='AddSlide' onClick={createSlide} aria-label='Add' color='secondary'>
        <AddIcon />
      </IconButton>
    </>
  );
};

export default CreateSlideButton;
