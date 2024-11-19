import { createSlice } from '@reduxjs/toolkit';
import {
  checkUserLogin,
  handleChangePassword,
  handleCreateEmailOTP,
  handleCheckEmailOTP,
  handleResetPassword,
} from './profileApi';

const initialState = {
  loadingCekProfile: false,
  cekProfile: [],

  changePassword: [],
  loadingChange: false,

  createEmailOtp: [],
  loadingCreateEmailOtp: false,

  cekEmailOtp: [],
  loadingCekEmailOtp: false,

  resetPassword: [],
  loadingReset: false,
};

const profileSlice = createSlice({
  name: 'profile',
  initialState,
  reducers: {},

  extraReducers: builder => {
    /* checkAuth */
    builder.addCase(checkUserLogin.pending, state => {
      state.loadingCekProfile = true;
    });

    builder.addCase(checkUserLogin.fulfilled, (state, action) => {
      state.loadingCekProfile = false;
      state.cekProfile = action.payload.data;
      state.error = '';
    });

    builder.addCase(checkUserLogin.rejected, (state, action) => {
      state.loadingCekProfile = false;
      state.cekProfile = action.payload;
      state.error = action.payload.response?.data?.message;
    });

    /* change password */
    builder.addCase(handleChangePassword.pending, state => {
      state.loadingChange = true;
    });

    builder.addCase(handleChangePassword.fulfilled, (state, action) => {
      state.loadingChange = false;
      state.changePassword = state.changePassword.concat(
        action.payload.data.data,
      );
      state.error = '';
    });

    builder.addCase(handleChangePassword.rejected, (state, action) => {
      state.loadingChange = false;
    });

    /* create email */
    builder.addCase(handleCreateEmailOTP.pending, state => {
      state.loadingCreateEmailOtp = true;
    });

    builder.addCase(handleCreateEmailOTP.fulfilled, (state, action) => {
      state.loadingCreateEmailOtp = false;
      state.createEmailOtp = action.payload.data;
      state.error = '';
    });

    builder.addCase(handleCreateEmailOTP.rejected, (state, action) => {
      state.loadingCreateEmailOtp = false;
      state.createEmailOtp = action.payload;
      state.error = action.payload.response?.data?.message;
    });

    /* Cek email */
    builder.addCase(handleCheckEmailOTP.pending, state => {
      state.loadingCekEmailOtp = true;
    });

    builder.addCase(handleCheckEmailOTP.fulfilled, (state, action) => {
      state.loadingCekEmailOtp = false;
      state.cekEmailOtp = action.payload.data;
      state.error = '';
    });

    builder.addCase(handleCheckEmailOTP.rejected, (state, action) => {
      state.loadingCekEmailOtp = false;
      state.cekEmailOtp = action.payload;
      state.error = action.payload.response?.data?.message;
    });

    /* reset password */
    builder.addCase(handleResetPassword.pending, state => {
      state.loadingReset = true;
    });

    builder.addCase(handleResetPassword.fulfilled, (state, action) => {
      state.loadingReset = false;
      state.resetPassword = action.payload;
      state.error = '';
    });

    builder.addCase(handleResetPassword.rejected, (state, action) => {
      state.loadingReset = false;
    });
  },
});

export default profileSlice.reducer;
