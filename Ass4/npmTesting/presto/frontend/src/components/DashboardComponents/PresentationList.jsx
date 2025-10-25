import React from 'react';
import { Grid, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import PresentationCard from './PresentationCard';
import { setPresentations } from '../../presentationsSlice';

function PresentationList () {
  const token = useSelector(state => state.token.value);
  const searchQuery = useSelector(state => state.searchQuery.value);
  const presentations = useSelector(state => state.presentations.value)
  const dispatch = useDispatch();
  React.useEffect(() => {
    axios
      .get('http://localhost:5005/store', {
        headers: {
          Authorization: token,
        },
      })
      .then((response) => {
        dispatch(setPresentations(response.data.store.store.presentations))
      });
  }, []);
  const filteredPresentations = presentations.filter((presentation) => {
    const caseInsensitiveQuery = searchQuery.toLowerCase();
    const caseInsensitiveTitle = presentation.title.toLowerCase();
    return caseInsensitiveTitle.includes(caseInsensitiveQuery);
  });

  return (
    <Box sx={{ flexGrow: 1, margin: '50px' }}>
      <Grid container spacing={{ xs: 2, sm: 3, md: 3 }} columns={{ xs: 4, sm: 9, md: 12 }}>
        {Array.from(filteredPresentations).map((_, index) => (
          <Grid item xs={4} sm={3} md={3} key={index}>
            <PresentationCard img={filteredPresentations[index].thumbnail}
              title={filteredPresentations[index].title}
              description={filteredPresentations[index].description}
              numSlides={filteredPresentations[index].slides.length} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default PresentationList;
