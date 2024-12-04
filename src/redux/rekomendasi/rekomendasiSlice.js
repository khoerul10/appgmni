import { createSlice } from '@reduxjs/toolkit';
import {
  addFavorit,
  getRekomendasiFavorit,
  getRekomendasiUser,
} from './rekomendasiApi';

const initialState = {
  loading: false,
  listFavorit: [],
  listRekomendasiUser: [],
};

const rekomendasiSlice = createSlice({
  name: 'rekomendasi',
  initialState,
  reducers: {},

  extraReducers: builder => {
    builder.addCase(addFavorit.pending, state => {
      state.loading = true;
    });
    builder.addCase(addFavorit.fulfilled, (state, action) => {
      state.loading = false;
      state.listFavorit.push(action.payload); // Tambahkan data favorit baru
      state.error = '';
    });
    builder.addCase(addFavorit.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload || 'Gagal menambahkan favorit';
    });

    /* List kost */
    builder.addCase(getRekomendasiFavorit.pending, state => {
      state.loading = true;
    });

    builder.addCase(getRekomendasiFavorit.fulfilled, (state, action) => {
      state.loading = false;
      state.listFavorit = action.payload.data;
      state.error = '';
    });

    builder.addCase(getRekomendasiFavorit.rejected, (state, action) => {
      state.loading = false;
      state.listFavorit = action.payload;
      state.error = action.payload.response?.data?.message;
    });

    /* List user */
    builder.addCase(getRekomendasiUser.pending, state => {
      state.loading = true;
    });

    builder.addCase(getRekomendasiUser.fulfilled, (state, action) => {
      state.loading = false;
      state.listRekomendasiUser = action.payload.data;
      state.error = '';
    });

    builder.addCase(getRekomendasiUser.rejected, (state, action) => {
      state.loading = false;
      state.listRekomendasiUser = action.payload;
      state.error = action.payload.response?.data?.message;
    });
  },
});

export default rekomendasiSlice.reducer;
