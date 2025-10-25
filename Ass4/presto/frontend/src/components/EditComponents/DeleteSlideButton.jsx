import React from 'react';
import IconButton from '@mui/material/IconButton';
import RemoveIcon from '@mui/icons-material/Remove';
import { useDispatch, useSelector } from 'react-redux';
import { setPresentations } from '../../presentationsSlice';
import { useParams } from 'react-router-dom';
import { putStore, getStore } from '../../helper';

// button component that deletes the current slide
const DeleteSlideButton = ({ pageNo, setPageNo, totalSlides, setTotalSlides }) => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();

  // Updates the database with the deleted slide and changes the current page
  const deleteSlide = async () => {
    console.log(totalSlides)
    if (totalSlides === 1) {
      alert('Error: attempting to delete only slide in presentation.');
      return;
    }
    try {
      const response = (await getStore(token));
      const currPres = response.presentations.find((pres) => pres.id === id);

      const newRevision = [...currPres.slideHistory[0]];
      newRevision.splice(pageNo, 1);
      currPres.slideHistory.unshift(newRevision);
      dispatch(setPresentations(response.presentations));
      putStore(response, token);

      setTotalSlides(totalSlides - 1);
      setPageNo(pageNo > 0 ? pageNo - 1 : 0);
    } catch (err) {
      alert(err);
    }
  };

  return (
    <>
      <IconButton name='DeleteSlide' onClick={deleteSlide} aria-label='Remove' color='secondary'>
        <RemoveIcon />
      </IconButton>
    </>
  );
};

export default DeleteSlideButton;
