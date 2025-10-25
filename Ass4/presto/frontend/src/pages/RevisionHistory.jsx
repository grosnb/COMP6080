import React from 'react';
import { Navigate, useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Toolbar, Grid } from '@mui/material';
import PreviewBar from '../components/PreviewComponents/PreviewBar';
import SlideButton from '../components/EditComponents/SlideButton';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import EastIcon from '@mui/icons-material/East';
import axios from 'axios';
import HistorySlide from '../components/HistoryComponents/HistorySlide';
import HistoryList from '../components/HistoryComponents/HistoryList';
import RestoreButton from '../components/HistoryComponents/RestoreButton';

// Component for the revision history page
const RevisionHistory = () => {
  const { id, page, version } = useParams();
  const navigate = useNavigate();
  const token = useSelector((state) => state.token.value);
  const [pageNo, setPageNo] = React.useState(page - 1);
  const [totalSlides, setTotalSlides] = React.useState(0);

  const updatePageNo = (newPageNo) => {
    navigate(`/revision-history/${id}/${newPageNo + 1}/${version}`);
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
    setTotalSlides(currPres.slideHistory[version].length);
    if (currPres.slideHistory[version].length < pageNo) {
      // alert('The page number you have attempted to use is too large. Redirecting you to the first slide');
      updatePageNo(0);
    }
  };

  React.useEffect(() => {
    checkTotalSlides();
  }, [pageNo, version]);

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
    <Grid container style={{ maxHeight: 'calc(100vh)' }}>
      <Grid item xs={12} sx={{ paddingBottom: '20px' }}>
        <PreviewBar />
      </Grid>
      <Grid item container justifyContent="flex-start" alignItems="center" xs={12} spacing={0} style={{ height: '80vh', margin: '0 10px' }}>
        <Grid item xs={12} md={9} sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <HistorySlide version={version}/>
          <Toolbar sx={{ justifyContent: 'space-evenly' }}>
            {pageNo > 0
              ? (
              <SlideButton
                  onClick={handlePreviousPage}
                  icon={<KeyboardBackspaceIcon />}
              />
                )
              : (
              <div style={{ width: '40px' }} />
                )}
            <RestoreButton />
            {pageNo < totalSlides - 1
              ? (
              <SlideButton onClick={handleNextPage} icon={<EastIcon />} />
                )
              : (
              <div style={{ width: '40px' }} /> // Placeholder for next button
                )}
          </Toolbar>
        </Grid>
        <Grid item xs={12} md={3} style={{ height: '100%', overflow: 'auto' }}>
          <HistoryList />
        </Grid>
      </Grid>
    </Grid>
  );
};

export default RevisionHistory;
