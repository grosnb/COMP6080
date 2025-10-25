import React from 'react';
import { Typography } from '@mui/material';

// Component that holds the text element
const TextElement = ({ data }) => {
  return (
    <Typography sx={{
      fontFamily: data.fontFamily,
      fontSize: `${data.fontSize}em`,
      wordBreak: 'break-word',
      border: 'Gainsboro solid 2px',
      height: 'calc(100% - 4px)',
      width: 'calc(100% - 8px)',
      paddingLeft: '4px',
      position: 'absolute',
    }} color={data.fontColour}>
      {data.text}
    </Typography>
  )
}

export default TextElement
