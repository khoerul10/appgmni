import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInterface from 'utils/axios';

// cek kost
export const getRekomendasiFavorit = createAsyncThunk(
  'kost/getRekomendasiFavorit',
  async(_, { rejectWithValue }) => {
    try {
      // Kirim permintaan ke endpoint /kost dengan parameter opsional
      const result = await axiosInterface.get('/rekomendasi/favorit', {
        timeout: 3000,
      });
      return result.data; // Pastikan hanya data yang dikembalikan
    } catch (e) {
      // Menangani error dengan rejectWithValue
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);

export const getRekomendasiUser = createAsyncThunk(
  'kost/getRekomendasiUset',
  async(_, { rejectWithValue }) => {
    try {
      // Kirim permintaan ke endpoint /kost dengan parameter opsional
      const result = await axiosInterface.get('/rekomendasi', {
        timeout: 3000,
      });
      return result.data; // Pastikan hanya data yang dikembalikan
    } catch (e) {
      // Menangani error dengan rejectWithValue
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);
