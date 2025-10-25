import { createSlice } from '@reduxjs/toolkit';

// Token redux
const initialState = {
  value: null,
};

export const tokenSlice = createSlice({
  name: 'token',
  initialState,
  reducers: {
    deleteToken: (state) => {
      state.value = null;
      localStorage.removeItem('token');
    },
    setToken: (state, action) => {
      state.value = action.payload;
      localStorage.setItem('token', action.payload);
    },
  },
});

export const { deleteToken, setToken } = tokenSlice.actions;

export default tokenSlice.reducer;
