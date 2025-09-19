import { createSlice } from '@reduxjs/toolkit';

const mrvSlice = createSlice({
  name: 'mrv',
  initialState: {
    mrvData: {},
    loading: false,
    error: null
  },
  reducers: {
    setMrvData: (state, action) => {
      state.mrvData = action.payload;
    }
  }
});

export const { setMrvData } = mrvSlice.actions;
export default mrvSlice.reducer;
