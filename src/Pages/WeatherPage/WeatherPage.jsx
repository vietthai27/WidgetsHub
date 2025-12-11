import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import WeatherSelect from "../../Components/Weather/WeatherSelect";
import WeatherForecast from "../../Components/Weather/WeatherForcast";
import { useSelector } from "react-redux";
import Loading from "../../Components/Loading/Loading";

export default function WeatherPage() {

    const loading = useSelector((state) => state.weather.loading);

    return (
        <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
            <Typography variant="h4">Weather</Typography>
            <WeatherSelect />
            <WeatherForecast />
            {loading && <Loading />}
        </Box>
    )
}