import React from 'react';
import HistoryIcon from '@mui/icons-material/History';
import { useNavigate, useParams } from 'react-router-dom';
import SlideButton from './SlideButton';
import { Tooltip } from '@mui/material';

// Button component that navigates to the version history page of the current
// slide deck
const HistoryButton = () => {
  const navigate = useNavigate();
  const { id, page } = useParams();
  const goToRevision = () => {
    navigate(`/revision-history/${id}/${page}/0`);
  }
  return (
    <Tooltip title="Revision History">
      <div>
        <SlideButton
          name='HistoryButton'
          onClick={goToRevision}
          icon={<HistoryIcon />}
        />
      </div>
    </Tooltip>
  );
};

export default HistoryButton;
