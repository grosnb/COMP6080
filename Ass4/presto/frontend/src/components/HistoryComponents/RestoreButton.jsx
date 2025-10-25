import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getStore, putStore } from '../../helper';
import { useDispatch, useSelector } from 'react-redux';
import { setPresentations } from '../../presentationsSlice';
import { Button } from '@mui/material';

// Button component that restores the selected version to the most recent version
const RestoreButton = () => {
  const navigate = useNavigate();
  const { id, page, version } = useParams();
  const token = useSelector((state) => state.token.value);
  const dispatch = useDispatch();

  // function that restores the presentation to the selected version
  const restorePres = async () => {
    try {
      const response = (await getStore(token));
      const currPres = response.presentations.find((pres) => pres.id === id);

      const newRevision = [...currPres.slideHistory[version]];
      currPres.slideHistory.unshift(newRevision);
      dispatch(setPresentations(response.presentations));
      await putStore(response, token);
      navigate(`/edit/${id}/${page}`);
    } catch (err) {
      alert(err);
    }
  };
  return (
    <Button
      name='Restore'
      component='label'
      variant='contained'
      tabIndex={-1}
      color='secondary'
      onClick={restorePres}
    >
      Restore
    </Button>
  );
};

export default RestoreButton;
