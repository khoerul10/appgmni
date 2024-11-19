import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {},
};

const authSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    resetAuth(state, action) {
      state.user = {};
    },
    setAuth(state, action) {
      state.user = action.payload;
    },
  },
});

export const { setAuth, resetAuth } = authSlice.actions;
export default authSlice.reducer;
