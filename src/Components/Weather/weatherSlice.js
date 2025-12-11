import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getWeatherData } from "./weatherApi";

export const fetchWeatherData = createAsyncThunk(
    "weather/weatherData",
    async (inputCity) => {
        return await getWeatherData(inputCity);
    }
);

const initialState = {
    inputCity: "",
    relsovedCity: "",
    weatherData: [],
    loading: false
};

export const weatherSlice = createSlice({
    name: "weather",
    initialState,
    reducers: {
        changeWeatherData: (state, action) => {
            state.weatherData = action.payload;
        },
        changeInputCity: (state, action) => {
            state.inputCity = action.payload;
        },
        changeRelsoveCity: (state, action) => {
            state.relsovedCity = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchWeatherData.pending, (state) => {
                state.loading = true
            })
            .addCase(fetchWeatherData.fulfilled, (state, action) => {
                state.weatherData = action.payload.days;
                state.relsovedCity = action.payload.resolvedAddress
                state.loading = false
            })
            .addCase(fetchWeatherData.rejected, (state) => {
                state.loading = false
            });
    },
});

export const {
    changeWeatherData,
    changeRelsoveCity,
    changeInputCity
} = weatherSlice.actions;

export default weatherSlice.reducer;