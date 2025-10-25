import { createSlice } from '@reduxjs/toolkit';

// Create modal redux
const initialState = {
  value: false,
};

export const createSlideModalSlice = createSlice({
  name: 'createSlideModal',
  initialState,
  reducers: {
    setState: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setState } = createSlideModalSlice.actions;

export default createSlideModalSlice.reducer;
