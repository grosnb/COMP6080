import * as React from 'react';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import { useDispatch, useSelector } from 'react-redux';
import { setPresentations } from '../../../presentationsSlice';
import { useParams } from 'react-router-dom';
import VisuallyHiddenInput from '../VisuallyHiddenInput';
import { putStore, getStore } from '../../../helper';
import { IconButton, Tooltip } from '@mui/material';

// Button to upload a file as the thumbnail for a presentation
const InputFileUpload = ({ name, setUrlState }) => {
  // Function to convert a file to a usable format for the database
  const fileToDataUrl = async (file) => {
    const validFileTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    const valid = validFileTypes.find((type) => type === file.type);
    // Bad data, let's walk away.
    if (!valid) {
      throw Error('provided file is not a png, jpg or jpeg image.');
    }

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    const url = await fileToDataUrl(file);
    update(url)
  };

  const dispatch = useDispatch();
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();

  // Update the thumbnail in the databse
  const update = async (url) => {
    try {
      if (setUrlState) {
        setUrlState(url)
      } else {
        const response = (await getStore(token));
        const currPres = response.presentations.find((pres) => pres.id === id);
        currPres.thumbnail = url;
        dispatch(setPresentations(response.presentations));
        putStore(response, token);
      }
    } catch (err) {
      alert(err);
    }
  };

  return (
    <Tooltip title="Upload Thumbnail">
      <div>
        <IconButton
          component='label'
          variant='outlined'
          color='secondary'
          name={name}
          sx={{
            flexGrow: '0',
            flexShrink: '0',
          }}
        >
          <CloudUploadIcon />
          <VisuallyHiddenInput type='file' onChange={handleFileChange} />
        </IconButton>
      </div>
    </Tooltip>
  );
}

export default InputFileUpload;
