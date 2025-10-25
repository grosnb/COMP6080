import React from 'react';
import { Card, CardMedia, CardContent, Typography, CardActionArea } from '@mui/material';

const PresentationCard = ({ img, title, description, numSlides }) => {
  if (img === null) {
    img = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAACoCAMAAABt9SM9AAAAA1BMVEX///+nxBvIAAAAR0lEQVR4nO3BAQEAAACCIP+vbkhAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAO8GxYgAAb0jQ/cAAAAASUVORK5CYII=';
  }
  const openDocument = () => {
    console.log('does nothing yet');
  }
  return (
    <Card variant='outlined' sx={{
      backgroundColor: 'background.paper',
      color: 'text.secondary',
      minWidth: '100px',
      maxWidth: '300px',
    }}>
      <CardActionArea onClick={openDocument}>
        <CardMedia
          component='img'
          alt='presentation thumbnail'
          sx={{ aspectRatio: '16/9' }}
          image={img}
        />
        <CardContent>
          <Typography variant="body2" color='text.primary'>
            {title}
          </Typography>
          <Typography variant="body2" color='text.secondary'>
            {description}
          </Typography>
          <Typography variant="body2" color='text.secondary'>
            {numSlides} Slides
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default PresentationCard;
