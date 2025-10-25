import React, { useState } from 'react';
import InputFileUpload from './TitleComponents/ThumbnailUpdate';
import axios from 'axios';
import { useSelector, useDispatch } from 'react-redux';
import { TextField, Toolbar } from '@mui/material';
import { useParams } from 'react-router-dom';
import ToolbarButton from '../ToolbarButton';
import AddIcon from '@mui/icons-material/Add';
import { setPresentations } from '../../presentationsSlice';
import { setState } from '../../createSlideModalSlice';
import { v4 as uuidv4 } from 'uuid';
import FadeMenu from './FadeMenu';

// Component form for creating a new element
const CreateElementForm = ({ selected, editFlag, targetId, handleClose, setHasChanged }) => {
  const [fieldA, setFieldA] = useState('');
  const [fieldB, setFieldB] = useState('');
  const [fieldC, setFieldC] = useState('');
  const [fieldD, setFieldD] = useState('');
  const [fieldE, setFieldE] = useState('');
  const [fieldF, setFieldF] = useState('');
  const token = useSelector((state) => state.token.value);
  const { id, page } = useParams();
  const dispatch = useDispatch();
  const presentations = useSelector(state => state.presentations.value);

  const noUnitConversion = (input) => {
    if (/^([0-9]*)$/.test(input)) {
      return `${input}%`;
    }
    return input;
  }

  const getData = () => {
    const height = noUnitConversion(fieldA);
    const width = noUnitConversion(fieldB);
    switch (selected) {
      case 'Text':
        return { id: uuidv4(), height, width, xPosition: '10%', yPosition: '10%', typeSpecificData: { text: fieldC, fontSize: fieldD, fontColour: fieldE, fontFamily: fieldF }, type: 'Text' }
      case 'Image':
        return { id: uuidv4(), height, width, xPosition: '10%', yPosition: '10%', typeSpecificData: { base64: fieldC, description: fieldD }, type: 'Image' }
      case 'Video':
        return { id: uuidv4(), height, width, xPosition: '10%', yPosition: '10%', typeSpecificData: { url: fieldC, autoPlay: fieldD }, type: 'Video' }
      case 'Code':
        return { id: uuidv4(), height, width, xPosition: '10%', yPosition: '10%', typeSpecificData: { code: fieldC, language: fieldD, fontSize: fieldE }, type: 'Code' }
      default:
    }
  }

  const getStore = async () => {
    try {
      const response = await axios.get('http://localhost:5005/store', {
        headers: {
          Authorization: token,
        },
      });
      dispatch(setPresentations(response.data.store.presentations));
      return response.data.store;
    } catch (error) {
      console.error('Error fetching slide:', error);
    }
  };

  const putStore = async (data) => {
    try {
      await axios.put('http://localhost:5005/store', { store: data }, {
        headers: {
          Authorization: token,
        }
      });
      dispatch(setPresentations(data.presentations));
    } catch (err) {
      alert(err);
    }
  }

  const getSlide = async (store) => {
    try {
      const currPres = store.presentations.find(
        (pres) => pres.id === id
      );
      return currPres.slideHistory[0][page - 1];
    } catch (error) {
      console.error('Error fetching slide:', error);
    }
  };

  const handleClick = async () => {
    if (editFlag) {
      edit();
    } else {
      create();
    }
  }

  const edit = async () => {
    const data = getData();
    const response = await axios.get('http://localhost:5005/store', {
      headers: {
        Authorization: token,
      },
    });
    const currPres = response.data.store.presentations.find(
      (pres) => pres.id === id
    );
    const index = currPres.slideHistory[0][page - 1].elements.findIndex(e => e.id === targetId);
    const element = currPres.slideHistory[0][page - 1].elements[index];
    element.typeSpecificData = data.typeSpecificData;
    element.height = data.height;
    element.width = data.width;
    putStore(response.data.store);
    handleClose();
    setHasChanged(true);
  }

  const create = async () => {
    const data = getData();
    const store = await getStore();
    const slide = await getSlide(store);
    const elements = [...slide.elements, data];
    const updatedSlide = { ...slide };
    updatedSlide.elements = elements;
    const updatedPresentations = [...presentations];
    const updatedPresentation = { ...updatedPresentations.find((pres) => pres.id === id) };
    const updatedSlides = [...updatedPresentation.slideHistory[0]];
    updatedSlides[page - 1] = updatedSlide;

    const updatedSlideHistory = [...updatedPresentation.slideHistory];
    updatedSlideHistory.unshift(updatedSlides);
    updatedPresentation.slideHistory = updatedSlideHistory;

    const presIndex = updatedPresentations.findIndex((pres) => pres.id === id);
    updatedPresentations[presIndex] = updatedPresentation;
    store.presentations = updatedPresentations;
    putStore(store);
    dispatch(setState(false));
    setHasChanged(true);
  }

  const buttonName = (editFlag ? 'Edit' : 'Create');

  const preselectedValues = async () => {
    if (editFlag) {
      const response = await axios.get('http://localhost:5005/store', {
        headers: {
          Authorization: token,
        },
      });
      const currPres = response.data.store.presentations.find(
        (pres) => pres.id === id
      );
      const element = currPres.slideHistory[0][page - 1].elements.find(e => e.id === targetId);
      if (fieldA === '') {
        setFieldA(element.height);
      }
      if (fieldB === '') {
        setFieldB(element.width);
      }
      switch (selected) {
        case 'Text':
          if (fieldC === '') {
            setFieldC(element.typeSpecificData.text);
          }
          if (fieldD === '') {
            setFieldD(element.typeSpecificData.fontSize);
          }
          if (fieldE === '') {
            setFieldE(element.typeSpecificData.fontColour);
          }
          if (fieldF === '') {
            setFieldF(element.typeSpecificData.fontFamily);
          }
          break;
        case 'Image':
          if (fieldC === '') {
            setFieldC(element.typeSpecificData.base64);
          }
          if (fieldD === '') {
            setFieldD(element.typeSpecificData.description);
          }
          break;
        case 'Video':
          if (fieldC === '') {
            setFieldC(element.typeSpecificData.url);
          }
          break;
        case 'Code':
          if (fieldC === '') {
            setFieldC(element.typeSpecificData.code);
          }
          if (fieldD === '') {
            setFieldD(element.typeSpecificData.language);
          }
          if (fieldE === '') {
            setFieldE(element.typeSpecificData.fontSize);
          }
          break;
        default:
      }
    }
  }

  preselectedValues();

  switch (selected) {
    case 'Text':
      return (
        <form>
          <TextField name='TextHeight' color='' label="Height" margin='normal' fullWidth onChange={e => { setFieldA(e.target.value) }} value={fieldA} />
          <TextField name='TextWidth' color='' label="Width" margin='normal' fullWidth onChange={e => setFieldB(e.target.value)} value={fieldB} />
          <TextField name='TextText' color='' label="Text" margin='normal' fullWidth onChange={e => setFieldC(e.target.value)} value={fieldC} />
          <TextField name='TextFontSize' color='' label="Font Size (em)" margin='normal' fullWidth onChange={e => setFieldD(e.target.value)} value={fieldD} />
          <TextField name='TextFontColour' color='' label="Font Colour" margin='normal' fullWidth onChange={e => setFieldE(e.target.value)} value={fieldE} />
          <FadeMenu selected={fieldF} setSelected={setFieldF} menuItems={['Arial', 'Roboto', 'Merriweather', 'Exo']} displayPhrase='Selected Font Family:'/>
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton name='CreateFormElement' buttonName={buttonName} onClick={handleClick} icon={<AddIcon />} />
          </Toolbar>
        </form>
      )
    case 'Image':
      return (
        <form>
          <TextField name='ImageHeight' color='' label="Height" margin='normal' fullWidth onChange={e => setFieldA(e.target.value)} />
          <TextField name='ImageWidth' color='' label="Width" margin='normal' fullWidth onChange={e => setFieldB(e.target.value)} />
          <InputFileUpload name='Image Upload' setUrlState={setFieldC} />
          <TextField name='ImageDescription' color='' label="Image Description" margin='normal' fullWidth onChange={e => setFieldD(e.target.value)} />
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton name='CreateFormElement' buttonName={buttonName} onClick={handleClick} icon={<AddIcon />} />
          </Toolbar>
        </form>
      )
    case 'Video':
      return (
        <form>
          <TextField color='' label="Height" margin='normal' fullWidth onChange={e => setFieldA(e.target.value)} />
          <TextField color='' label="Width" margin='normal' fullWidth onChange={e => setFieldB(e.target.value)} />
          <TextField color='' label="Video URL" margin='normal' fullWidth onChange={e => setFieldC(e.target.value)} />
          <FadeMenu selected={fieldD} setSelected={setFieldD} menuItems={['Off', 'On']} displayPhrase='Autoplay:'/>
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton buttonName={buttonName} onClick={handleClick} icon={<AddIcon />} />
          </Toolbar>
        </form>
      )
    case 'Code':
      return (
        <form>
          <TextField color='' label="Height" margin='normal' fullWidth onChange={e => setFieldA(e.target.value)} />
          <TextField color='' label="Width" margin='normal' fullWidth onChange={e => setFieldB(e.target.value)} />
          <TextField color='' label="Code" margin='normal' fullWidth onChange={e => setFieldC(e.target.value)} multiline maxRows={10} />
          <TextField color='' label="Language" margin='normal' fullWidth onChange={e => setFieldD(e.target.value)} />
          <TextField color='' label="Font Size (em)" margin='normal' fullWidth onChange={e => setFieldE(e.target.value)} />
          <Toolbar sx={{ justifyContent: 'flex-end' }} disableGutters>
            <ToolbarButton buttonName={buttonName} onClick={handleClick} icon={<AddIcon />} />
          </Toolbar>
        </form>
      )
    default:
      return null;
  }
}

export default CreateElementForm
