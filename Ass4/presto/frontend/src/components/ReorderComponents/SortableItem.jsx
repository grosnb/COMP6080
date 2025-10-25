import React, { useEffect } from 'react';
import { Box, styled } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import PageNoLabel from '../EditComponents/PageNoLabel';
import { setPresentations } from '../../presentationsSlice';
import { getPresentations } from '../../helper';
import ImmovableElement from '../HistoryComponents/ImmovableElement';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

// Component that handles the dragging functionality of slides in the reorder page
const SortableItem = ({ pageNo, sortableId }) => {
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();
  const dispatch = useDispatch();
  const presentations = useSelector(state => state.presentations.value);
  let bgColour = null;
  let slide = null;

  if (typeof pageNo === 'string') {
    pageNo = Number(pageNo);
  }
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: sortableId });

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
  }, [pageNo, presentations.length]);
  fetchData();

  const Container = styled('div')({
    transform: CSS.Transform.toString(transform),
    transition,
    aspectRatio: '16/9',
    maxWidth: '600px',
    minWidth: '300px',
    border: '2px solid black',
    margin: '10px',
    zIndex: isDragging ? '100' : 'auto',
    opacity: isDragging ? 0.3 : 1
  });

  return (
    <Container ref={setNodeRef}>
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
        {...listeners} {...attributes}
      >
        {slide && slide.elements.map((element, index) => (
          <ImmovableElement key={index} version={0} data={element} zIndex={index + 100} pageNo={pageNo} />
        ))}
        <PageNoLabel pageNo={pageNo} />
    </Box>
  </Container>
  );
};

export default SortableItem;
