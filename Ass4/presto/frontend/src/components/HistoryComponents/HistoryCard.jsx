import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardContent, Typography, CardActionArea } from '@mui/material';
import HistorySlide from './HistorySlide';

// Component card that displays the slide and its version number
const HistoryCard = ({ order, style }) => {
  const { id, page } = useParams();
  const navigate = useNavigate();
  const openDocument = () => {
    navigate(`/revision-history/${id}/${page}/${order}`);
  }
  return (
    <Card variant='outlined' name={order} style={style} sx={{
      backgroundColor: 'background.paper',
      color: 'text.secondary',
      minWidth: '100px',
      maxWidth: '300px',
    }}>
      <CardActionArea onClick={openDocument}>
        <HistorySlide version={order} style={{ fontSize: '3px' }}/>
        <CardContent>
          <Typography variant="body2" color='text.primary'>
            {order}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default HistoryCard;
