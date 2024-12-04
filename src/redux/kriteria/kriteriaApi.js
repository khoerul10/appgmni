import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInterface from 'utils/axios';

// Async Thunks
export const getHarga = createAsyncThunk(
  'kriteria/getHarga',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/harga');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getFasilitas = createAsyncThunk(
  'kriteria/getFasilitas',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/fasilitas');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getJarak = createAsyncThunk(
  'kriteria/getJarak',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/jarak');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getLuasKamar = createAsyncThunk(
  'kriteria/getLuasKamar',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/luaskamar');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);

export const getKeamanan = createAsyncThunk(
  'kriteria/getKeamanan',
  async(_, { rejectWithValue }) => {
    try {
      const response = await axiosInterface.get('/kriteria/keamanan');
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  },
);
