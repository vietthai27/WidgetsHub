import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import Menu from '@mui/material/Menu';
import Divider from '@mui/material/Divider';
import Switch from '@mui/material/Switch';
import { useDispatch } from 'react-redux';
import { changeAppTheme } from '../../App/appSlice';
import { pages } from '../../App/ultil';
import { useNavigate } from 'react-router';
import FormControlLabel from '@mui/material/FormControlLabel';

export default function ButtonAppBar() {

  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const dispatch = useDispatch()
  const navigate = useNavigate()

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Widgets hub
          </Typography>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
          >
            <MenuIcon id="basic-button"
              aria-controls={open ? 'basic-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClick} />

            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              slotProps={{
                list: {
                  'aria-labelledby': 'basic-button',
                },
              }}
            >
              <MenuList>
                {pages.map((i) => (<MenuItem onClick={() => { navigate(i.url) }}>
                  <ListItemIcon>
                    {i.icon}
                  </ListItemIcon>
                  <ListItemText>{i.name}</ListItemText>
                </MenuItem>))}
                <Divider />
                <MenuItem>
                  <FormControlLabel control={<Switch defaultChecked onClick={() => dispatch(changeAppTheme())} />} label="Dark mode" />
                </MenuItem>
              </MenuList>
            </Menu>
          </IconButton>
        </Toolbar>
      </AppBar>
    </Box>
  );
}