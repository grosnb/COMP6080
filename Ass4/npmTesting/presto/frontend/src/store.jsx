import { configureStore } from '@reduxjs/toolkit';
import tokenReducer from './tokenSlice';
import createSlideModalReducer from './createSlideModalSlice'
import searchQueryReducer from './searchQuerySlice';
import presentationsReducer from './presentationsSlice';

export default configureStore({
  reducer: {
    token: tokenReducer,
    createSlideModal: createSlideModalReducer,
    searchQuery: searchQueryReducer,
    presentations: presentationsReducer,
  },
});
