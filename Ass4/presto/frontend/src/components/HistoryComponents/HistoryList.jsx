import React, { useEffect, useState } from 'react';
import { Grid, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { setPresentations } from '../../presentationsSlice';
import { getPresentations } from '../../helper';
import HistoryCard from './HistoryCard';
import { useParams } from 'react-router-dom';

// Component that displays a list of versions for the current slide
function HistoryList () {
  const token = useSelector(state => state.token.value);
  const { id, page } = useParams();
  const presentations = useSelector(state => state.presentations.value);
  const dispatch = useDispatch();

  const [thisSlideHistory, setThisSlideHistory] = useState(null);

  useEffect(() => {
    // function that fetches the presentation versions that have the current page
    const fetchPresentations = async () => {
      try {
        const presentations = await getPresentations(token);
        dispatch(setPresentations(presentations));
        const presentation = presentations.find(pres => pres.id === id);
        const presHistory = presentation.slideHistory;
        const history = presHistory.map(versionHis => versionHis[page - 1]);
        setThisSlideHistory(history);
      } catch (error) {
        console.error('Error fetching presentations:', error);
      }
    };

    fetchPresentations();
  }, [token, id, page, dispatch]);

  if (!presentations || !id || !page) {
    return null;
  }

  return (
    <Box sx={{ flexGrow: 1, margin: '20px' }}>
      <Grid name='gridcontianer' container spacing={{ xs: 2, sm: 3 }} justifyContent="center">
        {thisSlideHistory && thisSlideHistory.map((historyItem, index) => (
          historyItem !== undefined && <Grid item xs={12} key={index}>
            <HistoryCard img={null} order={index} style={{ margin: '0 auto' }}/>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default HistoryList;
