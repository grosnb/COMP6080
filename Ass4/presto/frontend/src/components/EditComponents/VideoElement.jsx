import React from 'react';
import { Box } from '@mui/system';
import ReactPlayer from 'react-player';

// Component for a element of type video
const VideoElement = ({ data }) => {
  const url = data.url;
  let autoPlay = false;
  if (data.autoPlay === 'On') {
    // url = `${data.url}?autoplay=1&mute=1`;
    autoPlay = true;
  }
  return (
    <Box sx={{ position: 'absolute', }} width='100%' height='100%' display='flex' alignItems='center' justifyContent='center' bgcolor='primary.dark' data-testid='video-test'>
      <ReactPlayer
        url={url}
        playing={autoPlay}
        width='90%'
        height='90%'
        controls={true}
        style={{ zIndex: '10000' }}
      />
      {/* <iframe width='90%' height='90%' src={url} title='YouTube video player' frameBorder={0} allow='accelerometer; autoplay *; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' referrerPolicy='strict-origin-when-cross-origin' allowfullscreen></iframe> */}
    </Box>
  )
}

export default VideoElement
