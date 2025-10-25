import { configureStore } from '@reduxjs/toolkit';
import tokenReducer from './tokenSlice';
import createSlideModalReducer from './createSlideModalSlice'
import searchQueryReducer from './searchQuerySlice';
import presentationsReducer from './presentationsSlice';
import deletePresModalReducer from './deletePresModalSlice';

export default configureStore({
  reducer: {
    token: tokenReducer,
    createSlideModal: createSlideModalReducer,
    deletePresModal: deletePresModalReducer,
    searchQuery: searchQueryReducer,
    presentations: presentationsReducer,
  },
});
