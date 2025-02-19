import { createSlice } from '@reduxjs/toolkit';
import { createKost, getKostById, getListKost, updateKost } from './kostApi';

const initialState = {
  loadingListKost: false,
  loadingGetKost: false,
  kosts: [],
  listKost: [],
  getKost: {},
  loading: false,
  error: null,
  successMessage: null,
};

const kostSlice = createSlice({
  name: 'kost',
  initialState,
  reducers: {},

  extraReducers: builder => {
    /* List kost */
    // add kost
    builder
      .addCase(createKost.pending, state => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(createKost.fulfilled, (state, action) => {
        state.loading = false;
        state.kosts.push(action.payload);
        state.successMessage = 'Kost berhasil dibuat';
      })
      .addCase(createKost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Terjadi kesalahan';
      });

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

    builder
      .addCase(updateKost.pending, state => {
        state.loading = true;
        state.error = null;
        state.successMessage = null;
      })
      .addCase(updateKost.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.kosts.findIndex(
          kost => kost.kost_id === action.payload.kost_id,
        );
        if (index !== -1) {
          state.kosts[index] = action.payload;
        }
        state.successMessage = 'Kost berhasil diupdate';
      })
      .addCase(updateKost.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Terjadi kesalahan';
      });
  },
});

export default kostSlice.reducer;
