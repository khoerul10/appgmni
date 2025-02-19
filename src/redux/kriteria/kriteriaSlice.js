import { createSlice } from '@reduxjs/toolkit';
import {
  getFasilitas,
  getJarak,
  getLuasKamar,
  getKeamanan,
  getHarga,
  addKeamanan,
  editKeamanan,
  deleteKeamanan,
  addJarak,
  editJarak,
  deleteJarak,
  addLuasKamar,
  editLuasKamar,
  deleteLuasKamar,
  addHarga,
  editHarga,
  deleteHarga,
  addFasilitas,
  editFasilitas,
  deleteFasilitas,
} from './kriteriaApi';

const initialState = {
  loading: false,
  loadingKeamanan: false,
  harga: [],
  fasilitas: [],
  jarak: [],
  luasKamar: [],
  keamanan: [],
  error: null,
};

const kriteriaSlice = createSlice({
  name: 'kriteria',
  initialState,
  reducers: {},
  extraReducers: builder => {
    // Handle Harga
    builder
      .addCase(getHarga.pending, state => {
        state.loading = true;
      })
      .addCase(getHarga.fulfilled, (state, action) => {
        state.loading = false;
        state.harga = action.payload.data;
      })
      .addCase(getHarga.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addHarga.fulfilled, (state, action) => {
        state.harga.push(action.payload.data);
      })
      .addCase(editHarga.fulfilled, (state, action) => {
        const index = state.harga.findIndex(
          item => item.harga_id === action.payload.data.harga_id,
        );
        if (index !== -1) {
          state.harga[index] = action.payload.data;
        }
      })
      .addCase(deleteHarga.fulfilled, (state, action) => {
        state.harga = state.harga.filter(
          item => item.harga_id !== action.payload,
        );
      });

    // Handle Fasilitas
    builder
      .addCase(getFasilitas.pending, state => {
        state.loading = true;
      })
      .addCase(getFasilitas.fulfilled, (state, action) => {
        state.loading = false;
        state.fasilitas = action.payload.data;
      })
      .addCase(getFasilitas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addFasilitas.fulfilled, (state, action) => {
        state.fasilitas.push(action.payload.data);
      })
      .addCase(editFasilitas.fulfilled, (state, action) => {
        const index = state.fasilitas.findIndex(
          item => item.id_fasilitas === action.payload.data.id_fasilitas,
        );
        if (index !== -1) {
          state.fasilitas[index] = action.payload.data;
        }
      })
      .addCase(deleteFasilitas.fulfilled, (state, action) => {
        state.fasilitas = state.fasilitas.filter(
          item => item.id_fasilitas !== action.payload,
        );
      });

    // Handle Jarak
    builder
      .addCase(getJarak.pending, state => {
        state.loading = true;
      })
      .addCase(getJarak.fulfilled, (state, action) => {
        state.loading = false;
        state.jarak = action.payload.data;
      })
      .addCase(getJarak.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addJarak.fulfilled, (state, action) => {
        state.jarak.push(action.payload.data);
      })
      .addCase(editJarak.fulfilled, (state, action) => {
        const index = state.jarak.findIndex(
          item => item.id_jarak === action.payload.data.id_jarak,
        );
        if (index !== -1) {
          state.jarak[index] = action.payload.data;
        }
      })
      .addCase(deleteJarak.fulfilled, (state, action) => {
        state.jarak = state.jarak.filter(
          item => item.id_jarak !== action.payload,
        );
      });

    // Handle Luas Kamar
    builder
      .addCase(getLuasKamar.pending, state => {
        state.loading = true;
      })
      .addCase(getLuasKamar.fulfilled, (state, action) => {
        state.loading = false;
        state.luasKamar = action.payload.data;
      })
      .addCase(getLuasKamar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addLuasKamar.fulfilled, (state, action) => {
        state.luasKamar.push(action.payload.data);
      })
      .addCase(editLuasKamar.fulfilled, (state, action) => {
        const index = state.luasKamar.findIndex(
          item => item.id_luas === action.payload.data.id_luas,
        );
        if (index !== -1) {
          state.luasKamar[index] = action.payload.data;
        }
      })
      .addCase(deleteLuasKamar.fulfilled, (state, action) => {
        state.luasKamar = state.luasKamar.filter(
          item => item.id_luas !== action.payload,
        );
      });

    // Handle Keamanan
    builder
      .addCase(getKeamanan.pending, state => {
        state.loadingKeamanan = true;
      })
      .addCase(getKeamanan.fulfilled, (state, action) => {
        state.loadingKeamanan = false;
        state.keamanan = action.payload.data;
      })
      .addCase(getKeamanan.rejected, (state, action) => {
        state.loadingKeamanan = false;
        state.error = action.payload;
      })
      .addCase(addKeamanan.fulfilled, (state, action) => {
        state.keamanan.push(action.payload.data);
      })
      .addCase(editKeamanan.fulfilled, (state, action) => {
        const index = state.keamanan.findIndex(
          item => item.id_keamanan === action.payload.data.id_keamanan,
        );
        if (index !== -1) {
          state.keamanan[index] = action.payload.data;
        }
      })
      .addCase(deleteKeamanan.fulfilled, (state, action) => {
        state.keamanan = state.keamanan.filter(
          item => item.id !== action.payload,
        );
      });
  },
});

export default kriteriaSlice.reducer;
