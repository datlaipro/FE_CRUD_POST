import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Menu,
  MenuItem,
  Box,
  Paper,
} from "@mui/material";
import AccountCircle from "@mui/icons-material/AccountCircle";
import NotificationsIcon from "@mui/icons-material/Notifications";

const Navbar = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState(localStorage.getItem("login")); // 'true' | null
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (e) => {
    setAnchorEl(e.currentTarget);
  };
  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    try {
      await fetch("https://project-crud-blog-reactjs-express.onrender.com/api/logout", {
        method: "POST",
        credentials: "include",
      });
      localStorage.removeItem("login");
      navigate("/auth");
    } catch (err) {
      console.error("Lỗi khi logout:", err);
    }
    handleMenuClose();
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: "#1E293B" }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Trái: Logo + Menu */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 4 }}>
          {/* Logo */}
          <Typography variant="h6" color="primary" fontWeight="bold">
            LOGO
          </Typography>

          {/* Menu chính */}
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button color="inherit" onClick={()=>{
              navigate("/postList")
            }}>Dashboard</Button>
            <Button color="inherit">Team</Button>
            <Button color="inherit">Projects</Button>
            <Button color="inherit">Calendar</Button>
          </Box>
        </Box>

        {/* Phải: Nút + Avatar */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Button
            variant="contained"
            color="primary"
            onClick={() => {
              mode ? navigate("/post") : navigate("/auth");
            }}
          >
            + New Blog
          </Button>

          <IconButton color="inherit">
            <NotificationsIcon />
          </IconButton>

          {/* Nút tài khoản */}
          <IconButton onClick={handleMenuOpen} color="inherit">
            <AccountCircle />
          </IconButton>

          {/* Menu dropdown tài khoản */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleLogout}>Đăng xuất</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
