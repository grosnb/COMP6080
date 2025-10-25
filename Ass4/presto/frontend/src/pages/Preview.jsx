import React from 'react';
import { Navigate, useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Toolbar, Grid } from '@mui/material';
import PreviewBar from '../components/PreviewComponents/PreviewBar';
import SlidePreview from '../components/PreviewComponents/PreviewSlide';
import SlideButton from '../components/EditComponents/SlideButton';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import EastIcon from '@mui/icons-material/East';
import axios from 'axios';

// Component for the preview page
const Preview = () => {
  const { id, page } = useParams();
  const navigate = useNavigate();
  const token = useSelector((state) => state.token.value);
  const [pageNo, setPageNo] = React.useState(page - 1);
  const [totalSlides, setTotalSlides] = React.useState(0);

  const updatePageNo = (newPageNo) => {
    console.log('new page number is run: ', newPageNo);
    navigate(`/preview/${id}/${newPageNo + 1}`);
    setPageNo(newPageNo);
  }

  const checkTotalSlides = async () => {
    const response = await axios.get('http://localhost:5005/store', {
      headers: {
        Authorization: token,
      },
    });
    const currPres = response.data.store.presentations.find(
      (pres) => pres.id === id
    );
    setTotalSlides(currPres.slideHistory[0].length);
    if (currPres.slideHistory[0].length < pageNo) {
      // alert('The page number you have attempted to use is too large. Redirecting you to the first slide');
      updatePageNo(0);
    }
  };

  React.useEffect(() => {
    checkTotalSlides();
  }, [pageNo]);

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft' && pageNo > 0) {
        updatePageNo(pageNo - 1);
      } else if (event.key === 'ArrowRight' && pageNo < totalSlides - 1) {
        updatePageNo(pageNo + 1);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [pageNo, totalSlides]);

  if (token === null) {
    return <Navigate to='/login' />;
  }

  const handleNextPage = () => {
    updatePageNo(pageNo + 1); // Update pageNo when button is clicked
  };

  const handlePreviousPage = () => {
    updatePageNo(pageNo - 1); // Update pageNo when button is clicked
  };

  return (
    <Grid container style={{ minHeight: '100vh' }}>
      <Grid item xs={12}>
        <PreviewBar />
      </Grid>
      <Grid item container justifyContent="center" alignItems="center" xs={12}>
        <Grid item sx={{ width: '100%' }}>
          <SlidePreview pageNo={pageNo} sx={{ height: '100vh', width: '100%' }} />
        </Grid>
      </Grid>
      <Grid item xs={12}>
        <Toolbar sx={{ justifyContent: 'space-evenly' }}>
            {pageNo > 0
              ? (
            <SlideButton
              name='PreviousSlide'
              onClick={handlePreviousPage}
              icon={<KeyboardBackspaceIcon />}
            />
                )
              : (
            <div style={{ width: '40px' }} />
                )}
            {pageNo < totalSlides - 1
              ? (
            <SlideButton
              name='NextSlide'
              onClick={handleNextPage}
              icon={<EastIcon />} />
                )
              : (
            <div style={{ width: '40px' }} /> // Placeholder for next button
                )}
        </Toolbar>
      </Grid>
    </Grid>
  );
};

export default Preview;
