import FootballTablePage from "../Pages/FootballTablePage/FootballTablePage";
import WeatherPage from "../Pages/WeatherPage/WeatherPage";

export const routes = [
    {
        path: "/football-table",
        element: <FootballTablePage />
    },
    {
        path: "/weather",
        element: <WeatherPage />
    },
    {
        path: "/",
        element: <WeatherPage />
    }
]