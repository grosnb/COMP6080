import React from 'react';

// Component that displays an element of type image
const ImageElement = ({ data }) => {
  return (
    <img src={data.base64} alt={data.description} style={{ height: '100%', width: '100%', position: 'absolute', }} />
  )
}

export default ImageElement
