import { createSlice } from '@reduxjs/toolkit';
import { fetchInsertWork, fetchGetWork } from './homeApi';

const initialState = {
  work: {},
  historyWork: [],
  typeWork: '1',
  loadingGetWork: false,
  error: '',
};

const home = createSlice({
  name: 'work',
  initialState,
  reducers: {
    changeTypeWork(state, action) {
      state.typeWork = action.payload === 1 ? '2' : '1';
    },
  },
  extraReducers: builder => {
    /* Insert Work */
    builder
      .addCase(fetchInsertWork.pending, state => {})

      .addCase(fetchInsertWork.fulfilled, (state, action) => {
        state.work = action.payload.data.data;
        state.typeWork = action.payload.data.data.type === '1' ? '2' : '1';
      })

      .addCase(fetchInsertWork.rejected, (state, action) => {});

    /* Get History Work */
    builder
      .addCase(fetchGetWork.pending, state => {
        state.loadingGetWork = true;
      })

      .addCase(fetchGetWork.fulfilled, (state, action) => {
        state.loadingGetWork = false;
        state.historyWork = action.payload.data.data;
      })

      .addCase(fetchGetWork.rejected, (state, action) => {
        state.loadingGetWork = false;
        state.historyWork = state.historyWork;
      });
  },
});

export const { changeTypeWork } = home.actions;
export default home.reducer;
