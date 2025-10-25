import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import PageNoLabel from '../EditComponents/PageNoLabel';
import { setPresentations } from '../../presentationsSlice';
import { getPresentations } from '../../helper';
import ImmovableElement from './ImmovableElement';

// Component that displays the slide based on a certain version supplied in props
const HistorySlide = ({ version, style }) => {
  const token = useSelector((state) => state.token.value);
  const { id, page } = useParams();
  const dispatch = useDispatch();
  const presentations = useSelector(state => state.presentations.value);
  let slide = null;

  // Gets the details of the slide and its version from the databse
  const fetchData = async () => {
    try {
      if (presentations.length === 0) {
        const fetchedPresentations = await getPresentations(token);
        dispatch(setPresentations(fetchedPresentations));
      }

      const currPres = presentations.find((pres) => pres.id === id);
      if (currPres) {
        slide = currPres.slideHistory[version][page - 1];
      }
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  useEffect(() => {
    fetchData();
  }, [page, presentations.length, version]);
  fetchData();

  return (
    <Box
      bgcolor={slide?.backgroundColour}
      sx={{
        position: 'relative',
        backgroundImage: slide?.background,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        aspectRatio: '16/9',
        outline: 1,
      }}
      style={style}
    >
      {slide && slide.elements.map((element, index) => (
        <ImmovableElement key={index} version={version} data={element} zIndex={index + 100} />
      ))}
      <PageNoLabel pageNo={page - 1} />
    </Box>
  );
};

export default HistorySlide;
