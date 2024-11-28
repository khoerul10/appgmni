import { createSlice } from '@reduxjs/toolkit';
import { getListKost } from './kostApi';

const initialState = {
  loadingListKost: false,
  listKost: [],
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},

  extraReducers: builder => {
    /* checkAuth */
    builder.addCase(getListKost.pending, state => {
      state.loadingListKost = true;
    });

    builder.addCase(getListKost.fulfilled, (state, action) => {
      state.loadingListKost = false;
      state.listKost = action.payload.data;
      state.error = '';
    });

    builder.addCase(getListKost.rejected, (state, action) => {
      state.loadingListKost = false;
      state.listKost = action.payload;
      state.error = action.payload.response?.data?.message;
    });
  },
});

export default profileSlice.reducer;
