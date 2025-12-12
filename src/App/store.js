import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./appSlice";
import weatherReducer from "../Components/Weather/weatherSlice"
import footballTableReducer from "../Components/FootballTable/footballTableSlice"

export const store = configureStore({
  reducer: {
    app: appReducer,
    weather: weatherReducer,
    footballTable: footballTableReducer
  },
});
