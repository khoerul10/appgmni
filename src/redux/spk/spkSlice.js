import { createSlice } from '@reduxjs/toolkit';
import { getSPK } from './spkAPI';

const initialState = {
  loading: false,
  spk: [],
};

const rekomendasiSlice = createSlice({
  name: 'spk',
  initialState,
  reducers: {},

  extraReducers: builder => {
    /* List kost */
    builder.addCase(getSPK.pending, state => {
      state.loading = true;
    });

    builder.addCase(getSPK.fulfilled, (state, action) => {
      state.loading = false;
      state.spk = action.payload.data;
      state.error = '';
    });

    builder.addCase(getSPK.rejected, (state, action) => {
      state.loading = false;
      state.spk = action.payload;
      state.error = action.payload.response?.data?.message;
    });
  },
});

export default rekomendasiSlice.reducer;
