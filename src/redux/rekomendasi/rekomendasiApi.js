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
  'kost/getRekomendasiUser',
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

// Tambahkan kost favorit
export const addFavorit = createAsyncThunk(
  'kost/addFavorit',
  async(kostId, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.post(
        '/rekomendasi',
        { kost_id: kostId },
        { timeout: 3000 },
      );
      return result.data;
    } catch (e) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);

export const deleteFavorit = createAsyncThunk(
  'kost/deleteFavorit',
  async(id, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.delete(`/rekomendasi/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);
