import React from 'react';
import TextElement from '../EditComponents/TextElement';
import ImageElement from '../EditComponents/ImageElement';
import VideoElement from '../EditComponents/VideoElement';
import CodeElement from '../EditComponents/CodeElement';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';

// function that creates a node for content based on data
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

// An element that cannot be moved
const ImmovableElement = ({ data, zIndex, version, pageNo }) => {
  const { id, page } = useParams();
  let slide = page - 1;
  if (!slide && slide !== 0) {
    slide = pageNo;
  }
  const presentations = useSelector(state => state.presentations.value);
  const elementInfo = presentations.find((pres) => pres.id === id).slideHistory[version][slide].elements.find(e => e.id === data.id);
  return (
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
  )
}

export default ImmovableElement
