import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInterface from 'utils/axios';

// Thunk untuk mengirim data kost
export const createKost = createAsyncThunk(
  'kost/createKost',
  async(data, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.post('/kost', data);
      console.log('response', response);

      return response.data;
    } catch (error) {
      console.error('Error creating kost:', error);
      return rejectWithValue(
        error.response?.data || error.message || 'An error occurred',
      );
    }
  },
);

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

export const deleteKost = createAsyncThunk(
  'kost/deleteKost',
  async(id, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.delete(`/kost/${id}`);
      return response.data;
    } catch (error) {
      return rejectWithValue(e.response?.data || e.message);
    }
  },
);

export const updateKost = createAsyncThunk(
  'kost/updateKost',
  async({ id, data }, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.put(`/kost/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  },
);
