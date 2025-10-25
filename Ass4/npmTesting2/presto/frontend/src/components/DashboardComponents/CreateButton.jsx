import React from 'react';
import ToolbarButton from './ToolbarButton';
import AddIcon from '@mui/icons-material/Add';
import CreateModal from './CreateModal';
import { setState } from '../../createSlideModalSlice';
import { useDispatch } from 'react-redux';

const CreateButton = () => {
  const dispatch = useDispatch();
  const handleOpen = () => dispatch(setState(true));
  return (
    <div>
      <ToolbarButton buttonName="New Presentation" onClick={handleOpen} icon={<AddIcon />} />
      <CreateModal />
    </div>
  )
}

export default CreateButton;
