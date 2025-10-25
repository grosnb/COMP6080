import React, { useEffect } from 'react';
import { Container, Box } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import PageNoLabel from './PageNoLabel';
import Element from './Element';
import { setPresentations } from '../../presentationsSlice';
import { getPresentations } from '../../helper';

// Component that displays the content of each slide
const Slide = ({ pageNo, totalSlides, hasChanged, setHasChanged }) => {
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();
  const dispatch = useDispatch();
  const presentations = useSelector(state => state.presentations.value);
  let presBg = null;
  let slide = null;

  // function that fetches the data of the current slide page in the most recent
  // version
  const fetchData = async () => {
    try {
      if (presentations.length === 0) {
        const fetchedPresentations = await getPresentations(token);
        dispatch(setPresentations(fetchedPresentations));
      }

      const currPres = presentations.find((pres) => pres.id === id);
      if (currPres) {
        slide = currPres.slideHistory[0][pageNo];
        presBg = currPres.background;
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };
  useEffect(() => {
    fetchData();
    if (hasChanged === true) {
      setHasChanged(false);
    }
  }, [pageNo, presentations.length, totalSlides, hasChanged]);

  fetchData();
  let bgColour = null;
  if (slide !== null) {
    bgColour = (slide.background !== null ? slide.background : (presBg !== null ? presBg : 'white'));
  }
  return (
    <Container disableGutters>
      <Box
        bgcolor={bgColour}
        sx={{
          position: 'relative',
          backgroundImage: slide?.background,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          aspectRatio: '16/9',
          outline: 1,
        }}
      >
        {slide && slide.elements.map((element, index) => (
          <Element key={index} data={element} zIndex={index + 100} pageNo={pageNo} index={index} setHasChanged={setHasChanged} />
        ))}
        <PageNoLabel pageNo={pageNo} />
      </Box>
    </Container>
  );
};

export default Slide;
