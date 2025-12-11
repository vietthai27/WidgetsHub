import Box from '@mui/material/Box';
import './App.css';
import HeaderBar from './Components/Header/HeaderBar';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { useSelector } from 'react-redux';
import { routes } from './App/route';
import { Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

function App() {

  const appTheme = useSelector((state) => state.app.appTheme);

  const darkTheme = createTheme({
    palette: {
      mode: appTheme,
    },
  });

  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Box>
        <HeaderBar />
        <Routes>
          {
            routes.map((element, index) => {
              return (
                <Route
                  path={element.path}
                  element={element.element}
                  key={index}
                />
              )
            })
          }
        </Routes>
      </Box>
      <ToastContainer
        position="top-center"
        theme="dark"
      />
    </ThemeProvider>
  );
}

export default App;
