import React, { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import PageNoLabel from '../EditComponents/PageNoLabel';
import { setPresentations } from '../../presentationsSlice';
import { getPresentations } from '../../helper';
import ImmovableElement from '../HistoryComponents/ImmovableElement';

// Component that displays the slide contents in an uneditable state
const SlidePreview = ({ pageNo }) => {
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();
  const dispatch = useDispatch();
  const presentations = useSelector(state => state.presentations.value);
  let bgColour = null;
  let slide = null;
  const updateSlide = useRef();

  // function that fetches the current page's data
  const fetchData = async () => {
    try {
      if (presentations.length === 0) {
        const fetchedPresentations = await getPresentations(token);
        dispatch(setPresentations(fetchedPresentations));
      }

      const currPres = presentations.find((pres) => pres.id === id);
      if (currPres) {
        slide = currPres.slideHistory[0][pageNo];
        const presBg = currPres.background;
        bgColour = (slide.background !== null ? slide.background : (presBg !== null ? presBg : 'white'));
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
    const currPres = presentations.find((pres) => pres.id === id);
    console.log(currPres);
    if (currPres && currPres.transition === 'Fade') {
      updateSlide.current.animate(
        {
          opacity: [0, 1]
        },
        1000
      )
    }
  }, [pageNo, presentations.length]);
  fetchData();

  return (
    <Box
      bgcolor={bgColour}
      sx={{
        position: 'relative',
        backgroundImage: slide?.background,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        aspectRatio: '16/9',
      }}
      ref={updateSlide}
    >
      {slide && slide.elements.map((element, index) => (
        <ImmovableElement key={index} version={0} data={element} zIndex={index + 100} />
      ))}
      <PageNoLabel pageNo={pageNo} />
    </Box>
  );
};

export default SlidePreview;
