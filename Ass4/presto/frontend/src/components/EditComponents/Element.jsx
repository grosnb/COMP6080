import React, { useState } from 'react';
import TextElement from './TextElement';
import ImageElement from './ImageElement';
import VideoElement from './VideoElement';
import CodeElement from './CodeElement';
import { Box, Modal, Typography } from '@mui/material';
import Draggable from 'react-draggable';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { setPresentations } from '../../presentationsSlice';
import CreateElementForm from './CreateElementForm';

// Function that creates a node for content based on data
const createContentNode = (data) => {
  switch (data.type) {
    case 'Text':
      return <TextElement data={data.typeSpecificData} />;
    case 'Image':
      return <ImageElement data={data.typeSpecificData} />;
    case 'Video':
      return <VideoElement data={data.typeSpecificData} />;
    case 'Code':
      return <CodeElement data={data.typeSpecificData} />;
    default:
      return null;
  }
}

// function converts px to percentage
const pxToPercentage = (node, x) => {
  if (x) {
    const xTransform = node.computedStyleMap().get('transform')[0].x.value;
    return (node.offsetLeft + xTransform) * 100 / node.parentNode.clientWidth;
  }
  const yTransform = node.computedStyleMap().get('transform')[0].y.value;
  return (node.offsetTop + yTransform) * 100 / node.parentNode.clientHeight;
}

// Component that holds an element
const Element = ({ data, zIndex, pageNo, setHasChanged }) => {
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();
  const [focused, setFocus] = useState(false);
  const dispatch = useDispatch();
  const [editState, setEditState] = useState(false);
  const presentations = useSelector(state => state.presentations.value);
  const elementInfo = presentations.find((pres) => pres.id === id).slideHistory[0][pageNo].elements.find(e => e.id === data.id);

  const putStore = async (data) => {
    try {
      await axios.put('http://localhost:5005/store', { store: data }, {
        headers: {
          Authorization: token,
        }
      });
      setHasChanged(true);
      dispatch(setPresentations(data.presentations));
    } catch (err) {
      alert(err);
    }
  }

  const handleStop = async (event) => {
    try {
      if (editState === false) {
        const node = event.target.parentNode;
        const xPosition = pxToPercentage(node, true);
        const yPosition = pxToPercentage(node, false);
        // The element's positional data is reassigned with the percentages. The react-draggable package
        // assigns px values, which breaks the percentage-based positioning when the window size is
        // changed.
        const response = await axios.get('http://localhost:5005/store', {
          headers: {
            Authorization: token,
          },
        });
        const currPres = response.data.store.presentations.find(
          (pres) => pres.id === id
        );
        const index = currPres.slideHistory[0][pageNo].elements.findIndex(e => e.id === data.id);

        const newRevision = JSON.parse(JSON.stringify(currPres.slideHistory[0]));
        newRevision[pageNo].elements[index].xPosition = `${xPosition}%`;
        newRevision[pageNo].elements[index].yPosition = `${yPosition}%`;
        currPres.slideHistory.unshift(newRevision);
        putStore(response.data.store);
      }
    } catch (error) {
      console.error('Error fetching slide:', error);
    }
  }

  const handleDelete = async () => {
    const response = await axios.get('http://localhost:5005/store', {
      headers: {
        Authorization: token,
      },
    });
    const currPres = response.data.store.presentations.find(
      (pres) => pres.id === id
    );
    const elements = [...currPres.slideHistory[0][pageNo].elements];
    elements.splice(elements.findIndex(e => e.id === data.id), 1);
    const updatedSlide = { ...currPres.slideHistory[0][pageNo] };
    updatedSlide.elements = elements;
    const updatedPresentations = [...response.data.store.presentations];
    const updatedPresentation = { ...currPres };
    const updatedSlides = [...updatedPresentation.slideHistory[0]];
    updatedSlides[pageNo] = updatedSlide;

    const updatedSlideHistory = [...updatedPresentation.slideHistory];
    updatedSlideHistory.unshift(updatedSlides);
    updatedPresentation.slideHistory = updatedSlideHistory;

    updatedPresentation.slideHistory[0] = updatedSlides;
    const index = updatedPresentations.findIndex((pres) => pres.id === id);
    updatedPresentations[index] = updatedPresentation;
    response.data.store.presentations = updatedPresentations;
    putStore(response.data.store);
  }

  const handleEdit = () => {
    setEditState(true);
  }

  const handleClose = () => {
    setEditState(false);
  }

  return (
    <React.Fragment>
      <Draggable
        bounds='parent'
        onStop={handleStop}
        onStart={e => { e.preventDefault(); }}
        onMouseDown={e => { setFocus(true); }}
        position={{ x: 0, y: 0 }}>
        {focused === true
          ? (
            <Box sx={{
              width: data.width,
              height: data.height,
              position: 'absolute',
              top: elementInfo.yPosition,
              left: elementInfo.xPosition,
              overflow: 'hidden',
              zIndex,
            }}>
              {createContentNode(data)}
              <div style={{ position: 'absolute', width: '100%', height: '100%', zIndex: '5000' }} onContextMenu={e => { e.preventDefault(); handleDelete() }} onDoubleClick={handleEdit}></div>
            </Box>
            )
          : (
              <Box sx={{
                width: data.width,
                height: data.height,
                position: 'absolute',
                top: elementInfo.yPosition,
                left: elementInfo.xPosition,
                overflow: 'hidden',
                zIndex,
              }}>
                {createContentNode(data)}
              </Box>
            )}
      </Draggable>
      <div>
        <Modal
          open={editState}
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
              Edit Element
            </Typography>
            <CreateElementForm selected={ data.type } pageNo={ pageNo } editFlag={true} targetId={data.id} handleClose={handleClose} />
          </Box>
        </Modal>
      </div>
    </React.Fragment>
  )
}

export default Element
