import React from 'react';
import { Navigate, useParams, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Container, Toolbar, Tooltip } from '@mui/material';
import ControlBar from '../components/EditComponents/NavBarComponents/ControlBar';
import Slide from '../components/EditComponents/Slide';
import SlideButton from '../components/EditComponents/SlideButton';
import TitleComponents from '../components/EditComponents/TitleComponents/TitleComponents';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import EastIcon from '@mui/icons-material/East';
import CreateSlideButton from '../components/EditComponents/CreateSlideButton';
import axios from 'axios';
import DeleteSlideButton from '../components/EditComponents/DeleteSlideButton';

// Component for the edit page
const Edit = () => {
  const { id, page } = useParams();
  const navigate = useNavigate();
  const token = useSelector((state) => state.token.value);
  const [pageNo, setPageNo] = React.useState(page - 1);
  const [totalSlides, setTotalSlides] = React.useState(0);
  const [hasChanged, setHasChanged] = React.useState(false);

  const updatePageNo = (newPageNo) => {
    navigate(`/edit/${id}/${newPageNo + 1}`);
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
      updatePageNo(0);
    }
  }

  React.useEffect(() => {
    checkTotalSlides();
  }, [pageNo])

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
    <Container style={{ height: 'calc(100vh-64px)' }}>
      <ControlBar />
      <TitleComponents setHasChanged={setHasChanged} />
      <Slide pageNo={pageNo} totalSlides={totalSlides} hasChanged={hasChanged} setHasChanged={setHasChanged}/>
      <Toolbar sx={{ justifyContent: 'space-evenly' }}>
        {pageNo > 0
          ? (
            <Tooltip title="Previous Slide">
              <div>
                <SlideButton
                  name='PreviousSlide'
                  onClick={handlePreviousPage}
                  icon={<KeyboardBackspaceIcon />}/>
              </div>
            </Tooltip>
            )
          : (
          <div style={{ width: '40px' }} />
            )}
        <Tooltip title="Delete Slide">
          <div>
            <DeleteSlideButton pageNo={pageNo} setPageNo={updatePageNo} totalSlides={totalSlides} setTotalSlides={setTotalSlides}/>
          </div>
        </Tooltip>
        <Tooltip title="Add Slide">
          <div>
            <CreateSlideButton pageNo={pageNo} setPageNo={updatePageNo} />
          </div>
        </Tooltip>
        {pageNo < totalSlides - 1
          ? (
            <Tooltip title="Next Slide">
              <div>
                <SlideButton
                  name='NextSlide'
                  onClick={handleNextPage}
                  icon={<EastIcon />} />
              </div>
            </Tooltip>
            )
          : (
          <div style={{ width: '40px' }} /> // Placeholder for next button
            )}
      </Toolbar>
    </Container>
  );
}

export default Edit;
