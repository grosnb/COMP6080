import React from 'react';
import { Grid, Box } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import PresentationCard from './PresentationCard';
import { setPresentations } from '../../presentationsSlice';
import { getPresentations } from '../../helper';

// Component that gets all of the presentations and displays them in presentation
// card components
function PresentationList () {
  const token = useSelector(state => state.token.value);
  const searchQuery = useSelector(state => state.searchQuery.value);
  const presentations = useSelector(state => state.presentations.value);
  const dispatch = useDispatch();
  React.useEffect(() => {
    const fetchPresentations = async () => {
      try {
        const presentations = await getPresentations(token);
        dispatch(setPresentations(presentations));
      } catch (error) {
        console.error('Error fetching presentations:', error);
      }
    };

    fetchPresentations();
  }, [token]);

  const filteredPresentations = presentations.filter((presentation) => {
    const caseInsensitiveQuery = searchQuery.toLowerCase();
    const caseInsensitiveTitle = presentation.title.toLowerCase();
    return caseInsensitiveTitle.includes(caseInsensitiveQuery);
  }).sort((a, b) => {
    return b.lastAccessed - a.lastAccessed;
  });

  return (
    <Box sx={{ flexGrow: 1, margin: '50px' }}>
      <Grid container spacing={{ xs: 2, sm: 3, md: 3 }} columns={{ xs: 4, sm: 9, md: 12 }}>
        {Array.from(filteredPresentations).map((_, index) => (
          <Grid item xs={4} sm={3} md={3} key={index}>
            <PresentationCard img={filteredPresentations[index].thumbnail}
              title={filteredPresentations[index].title}
              description={filteredPresentations[index].description}
              numSlides={filteredPresentations[index].slideHistory[0].length}
              id={filteredPresentations[index].id}
              name={filteredPresentations[index].title}/>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default PresentationList;
