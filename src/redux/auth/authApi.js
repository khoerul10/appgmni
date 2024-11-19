import { createAsyncThunk } from '@reduxjs/toolkit';
import axiosInterface from 'utils/axios';

export const fetchLogin = createAsyncThunk(
  'user',
  async(value, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.post('/auth/login', value, {
        timeout: 500,
      });
      return result;
    } catch (e) {
      throw rejectWithValue(e);
    }
  },
);

export const logout = createAsyncThunk(
  'user/logout',
  async({ rejectWithValue }) => {
    try {
      const result = true;
      return result;
    } catch (e) {
      rejectWithValue(e);
    }
  },
);
