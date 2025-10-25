import React from 'react';
import SlideButton from '../SlideButton';
import Visibility from '@mui/icons-material/Visibility';
import { Tooltip } from '@mui/material';

// Button that opens a new tab for the preview page
const PreviewButton = ({ id }) => {
  const openDocument = () => {
    window.open(`/preview/${id}/1`, '_blank');
  };
  return (
    <Tooltip title="Preview">
      <div>
        <SlideButton name='Preview' onClick={openDocument} icon={<Visibility />} />
      </div>
    </Tooltip>
  );
};

export default PreviewButton;
