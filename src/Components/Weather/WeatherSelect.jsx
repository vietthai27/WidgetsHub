import { Box, Button, FormControl, TextField } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { changeInputCity, fetchWeatherData } from "./weatherSlice";
import { toast } from "react-toastify";

function WeatherSelect() {

  const inputCity = useSelector((state) => state.weather.inputCity);

  const dispatch = useDispatch();

  const handleCheckWeather = () => {
    dispatch(fetchWeatherData(inputCity)).unwrap()
      .then(() => toast.success("Weather loaded!"))
      .catch(() => toast.error("Failed to get weather"));
  }

  return (
    <Box sx={{ minWidth: 120, display: "flex", gap: 1 }}>
      <FormControl fullWidth>
        <TextField
          value={inputCity}
          id="outlined-basic"
          label="Location"
          variant="outlined"
          onChange={(e) => {
            dispatch(changeInputCity(e.target.value));
          }}
        />
      </FormControl>
      <Button variant="outlined" onClick={() => { handleCheckWeather() }}>
        Check
      </Button>
    </Box>
  );
}

export default WeatherSelect;
