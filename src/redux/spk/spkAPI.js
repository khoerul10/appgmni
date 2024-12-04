import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInterface from 'utils/axios';

// cek kost
export const getSPK = createAsyncThunk(
  'kost/getSPK',
  async(params, { rejectWithValue }) => {
    try {
      // Kirim permintaan ke endpoint /kost dengan parameter opsional
      const result = await axiosInterface.get('/spk/kost', {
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
