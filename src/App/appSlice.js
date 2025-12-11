import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  appTheme: 'dark'
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    changeAppTheme: (state) => {
      if (state.appTheme === 'light') {
        state.appTheme = 'dark'
      } else state.appTheme = 'light'
    }
  },
});

export const {
  changeAppTheme
} = appSlice.actions;

export default appSlice.reducer;