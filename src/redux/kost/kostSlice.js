import { createSlice } from '@reduxjs/toolkit';
import { getKostById, getListKost } from './kostApi';

const initialState = {
  loadingListKost: false,
  loadingGetKost: false,
  listKost: [],
  getKost: {},
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},

  extraReducers: builder => {
    /* List kost */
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

    builder.addCase(getKostById.pending, state => {
      state.loadingGetKost = true;
    });

    builder.addCase(getKostById.fulfilled, (state, action) => {
      state.loadingGetKost = false;
      state.getKost = action.payload.data;
      state.error = '';
    });

    builder.addCase(getKostById.rejected, (state, action) => {
      state.loadingGetKost = false;
      state.getKost = action.payload;
      state.error = action.payload.response?.data?.message;
    });
  },
});

export default profileSlice.reducer;
