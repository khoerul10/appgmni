import { combineReducers } from '@reduxjs/toolkit';
import authSlice from 'redux-app/auth/authSlice';
import homeSlice from 'redux-app/home/homeSlice';
import profileSlice from 'redux-app/profile/profileSlice';

const combinedReducer = combineReducers({
  auth: authSlice,
  home: homeSlice,
  profile: profileSlice,
});

const rootReducer = (state, action) => {
  if (action.type === 'user/logout/pending') {
    state = undefined;
  }
  return combinedReducer(state, action);
};

export default rootReducer;
