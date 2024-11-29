import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInterface from 'utils/axios';

// cek kost
export const getListKost = createAsyncThunk(
  'kost/getListKost',
  async(params, { rejectWithValue }) => {
    try {
      // Kirim permintaan ke endpoint /kost dengan parameter opsional
      const result = await axiosInterface.get('/kost', {
        params,
        timeout: 3000,
      });
      return result.data; // Pastikan hanya data yang dikembalikan
    } catch (e) {
      // Menangani error dengan rejectWithValue
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);

export const getKostById = createAsyncThunk(
  'kost/getKostById',
  async(id, { rejectWithValue }) => {
    try {
      // Kirim permintaan ke endpoint /kost dengan parameter opsional
      const result = await axiosInterface.get(`/kost/${id}`, {
        timeout: 3000,
      });
      return result.data; // Pastikan hanya data yang dikembalikan
    } catch (e) {
      // Menangani error dengan rejectWithValue
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);
