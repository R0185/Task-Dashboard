import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Drawer, IconButton, List, ListItem, ListItemText, Box } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import useMediaQuery from '@mui/material/useMediaQuery';
import './sidebar.css';

const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width:600px)');

  const toggleDrawer = (state) => () => setOpen(state);

  const content = (
    <Box
      sx={{
        width: 250,
        backgroundColor: '#1e293b',
        height: '100%',
        color: '#fff',
        pt: isMobile ? 8 : 3, 
        overflowY: 'auto', 
      }}
    >
      <h6 className="sidebar-title">لوحة التحكم</h6>
      <List>
        <ListItem button component={Link} to="/" onClick={toggleDrawer(false)} className="sidebar-link">
          <ListItemText primary="كل المهام" sx={{ textAlign: 'right' }} />
        </ListItem>
        <ListItem button component={Link} to="/completed" onClick={toggleDrawer(false)} className="sidebar-link">
          <ListItemText primary="المهام المنجزة" sx={{ textAlign: 'right' }} />
        </ListItem>
        <ListItem button component={Link} to="/incomplete" onClick={toggleDrawer(false)} className="sidebar-link">
          <ListItemText primary="المهام غير المنجزة" sx={{ textAlign: 'right' }} />
        </ListItem>
      </List>
    </Box>
  );

  return (
    <>
      {isMobile ? (
        <>
          <IconButton
            onClick={toggleDrawer(true)}
            sx={{
              position: 'fixed',
              top: 16,
              right: 16,
              zIndex: 1301,
              color: '#ffffff',
              backgroundColor: '#1e293b',
              '&:hover': { backgroundColor: '#334155' },
            }}
          >
            <MenuIcon fontSize="large" />
          </IconButton>
          <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
            {content}
          </Drawer>
        </>
      ) : (
        <div className="sidebar desktop-sidebar">{content}</div>
      )}
    </>
  );
};

export default Sidebar;