import { createAsyncThunk } from '@reduxjs/toolkit';
import { showSuccessToast } from 'components/Toast';
import axiosInterface from 'utils/axios';
import axios from 'axios';

export const createCancelHomeTokenSource = () => axios.CancelToken.source();

export const fetchInsertWork = createAsyncThunk(
  'start-end',
  async(value, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.post('/start-end', value, { timeout: 3000 });

      if (value.type === '1') {
        showSuccessToast('Selamat Bekerja 😁');
      } else {
        showSuccessToast('Terimakasih Untuk Hari ini 😁');
      }

      return result;
    } catch (e) {
      throw rejectWithValue(e);
    }
  },
);

export const fetchGetWork = createAsyncThunk(
  'getHistoryWork',
  async({ value, getHistoryWorkCancelToken }, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.get('/start-end', { params: value, timeout: 3000, cancelToken: getHistoryWorkCancelToken.token });

      return result;
    } catch (e) {
      throw rejectWithValue(e);
    }
  },
);
