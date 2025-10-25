import { createSlice } from '@reduxjs/toolkit';

// Presentations redux
const initialState = {
  value: [],
};

export const presentationsSlice = createSlice({
  name: 'presentationsSlice',
  initialState,
  reducers: {
    setPresentations: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setPresentations } = presentationsSlice.actions;

export default presentationsSlice.reducer;
