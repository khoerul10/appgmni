import { createAsyncThunk } from '@reduxjs/toolkit';
import { showSuccessToast } from 'components/Toast';
import axiosInterface from 'utils/axios';

// cek user
export const checkUserLogin = createAsyncThunk(
  'cekProfile',
  async(value, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.get('/courier/check-new', {
        params: value,
        timeout: 3000,
      });
      return result;
    } catch (e) {
      throw rejectWithValue(e);
    }
  },
);

// change password
export const handleChangePassword = createAsyncThunk(
  'changePassword',
  async(value, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.patch(
        '/courier/change-password',
        value,
        {
          timeout: 3000,
        },
      );

      showSuccessToast(result.data.message);

      return result;
    } catch (e) {
      throw rejectWithValue(e);
    }
  },
);

// create otp with email
export const handleCreateEmailOTP = createAsyncThunk(
  'createEmailOtp',
  async(value, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.get('/otp', {
        params: value,
        timeout: 3000,
      });
      return result;
    } catch (e) {
      throw rejectWithValue(e);
    }
  },
);

// cek otp and email
export const handleCheckEmailOTP = createAsyncThunk(
  'cekEmailOtp',
  async(value, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.get('/otp/check', {
        params: value,
        timeout: 3000,
      });
      return result;
    } catch (e) {
      throw rejectWithValue(e);
    }
  },
);

// reset password
export const handleResetPassword = createAsyncThunk(
  'resetPassword',
  async({ value, params }, { rejectWithValue }) => {
    try {
      const result = await axiosInterface.patch('/otp/reset', value, {
        params: params,
        timeout: 3000,
      });
      return result.data;
    } catch (e) {
      return rejectWithValue(e);
    }
  },
);
