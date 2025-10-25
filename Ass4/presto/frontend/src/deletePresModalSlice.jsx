import { createSlice } from '@reduxjs/toolkit';

// Delete pres modal redux
const initialState = {
  value: false,
};

export const deletePresModalSlice = createSlice({
  name: 'deletePresModal',
  initialState,
  reducers: {
    setState: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setState } = deletePresModalSlice.actions;

export default deletePresModalSlice.reducer;
