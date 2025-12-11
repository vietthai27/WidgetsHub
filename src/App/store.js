import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice";
import weatherReducer from "../Components/Weather/weatherSlice"

export const store = configureStore({
  reducer: {
    app: appReducer,
    weather: weatherReducer
  },
});
