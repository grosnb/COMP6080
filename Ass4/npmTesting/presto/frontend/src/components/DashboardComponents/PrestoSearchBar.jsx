import React, { useCallback } from 'react';
import { TextField } from '@mui/material';
import { useDispatch } from 'react-redux';
import { setSearchQuery } from '../../searchQuerySlice';

const PrestoSearchBar = () => {
  const dispatch = useDispatch();
  const handleQuery = useCallback((query) => {
    dispatch(setSearchQuery(query));
  });
  return (
    <TextField color='primary' label='Search' variant='standard'
      placeholder='Search' onChange={ e => handleQuery(e.target.value) } sx={{
        maxWidth: '600px',
        width: '100%',
        margin: '0 20px 0 20px',
        input: { color: 'text.primary', fontFamily: 'inherit' },
      }}>
    </TextField>
  )
}

export default PrestoSearchBar
