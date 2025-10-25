import React from 'react';
import TitleEditButton from './TitleEditButton';
import Title from './Title';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import InputFileUpload from './ThumbnailUpdate';
import CreateElementModal from '../CreateElementModal';
import { setState } from '../../../createSlideModalSlice';
import { getStore } from '../../../helper';
import HistoryButton from '../HistoryButton';
import BackgroundModal from '../BackgroundModal';
import PreviewButton from './PreviewButton';
import TransitionModal from '../TransitionModal';
import CreateElementButton from './CreateElementButton';
import SetTransitionButton from './SetTransitionButton';
import AddBackgroundButton from './AddBackgroundButton';
import ReorderSlidesButton from './ReorderSlidesButton';

// Component that holds the title and edit buttons
const TitleComponents = ({ setHasChanged }) => {
  const [title, setTitle] = React.useState('');
  const token = useSelector((state) => state.token.value);
  const { id } = useParams();
  const [backgroundModal, setBackgroundModal] = React.useState(false);
  const navigate = useNavigate();
  const [transitionModal, setTransitionModal] = React.useState(false);

  const reorder = () => {
    navigate(`/reorder/${id}`);
  }

  // Update the title of the presentation
  React.useEffect(() => {
    const getTitle = async () => {
      try {
        const response = await getStore(token);
        const currPres = response.presentations.find(
          (pres) => pres.id === id
        );
        setTitle(currPres.title);
      } catch (error) {
        console.error('Error fetching title:', error);
      }
    };

    getTitle();
  }, [id]);
  const dispatch = useDispatch();
  const handleOpen = () => dispatch(setState(true));
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <Title title={title} />
        <TitleEditButton title={title} setTitle={setTitle} />
        <InputFileUpload name='Upload Thumbnail' />
        <PreviewButton id={id} />
        <HistoryButton setHasChanged={setHasChanged}/>
      </div>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', width: '100%', marginBottom: '20px' }}>
          <CreateElementButton onClick={handleOpen} />
          <AddBackgroundButton setBackgroundModal={setBackgroundModal}/>
          <ReorderSlidesButton reorder={reorder} />
          <SetTransitionButton setTransitionModal={setTransitionModal} />
        </div>
        <CreateElementModal setHasChanged={setHasChanged}/>
        <BackgroundModal setHasChanged={setHasChanged} backgroundModal={backgroundModal} setBackgroundModal={setBackgroundModal} />
        <TransitionModal setHasChanged={setHasChanged} transitionModal={transitionModal} setTransitionModal={setTransitionModal} />
      </div>
    </>
  );
};

export default TitleComponents;
