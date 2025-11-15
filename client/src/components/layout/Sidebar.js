
import React from 'react';
import { Drawer, List, ListItem, ListItemIcon, ListItemText, Toolbar } from '@mui/material';
import { Dashboard, Functions, Info } from '@mui/icons-material';
import { Link } from 'react-router-dom';

const drawerWidth = 240;

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
      }}
    >
      <Toolbar />
      <List>
        <ListItem button component={Link} to="/">
          <ListItemIcon><Dashboard /></ListItemIcon>
          <ListItemText primary="대시보드" />
        </ListItem>
        <ListItem button component={Link} to="/logic">
          <ListItemIcon><Functions /></ListItemIcon>
          <ListItemText primary="EVI 계산 로직" />
        </ListItem>
        <ListItem button component={Link} to="/about">
          <ListItemIcon><Info /></ListItemIcon>
          <ListItemText primary="서비스 소개" />
        </ListItem>
      </List>
    </Drawer>
  );
}

export default Sidebar;
