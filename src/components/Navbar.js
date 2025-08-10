import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Box,
  IconButton,
  Button,
  Badge,
  Menu,
  MenuItem,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate, Link } from "react-router-dom";

export default function Navbar({ onLogout, cartCount = 0 }) {
  const [search, setSearch] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const navigate = useNavigate();

  const handleSearch = () => {
    if (search.trim()) {
      navigate(`/search?q=${search}`);
    }
  };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    if (onLogout) onLogout();
    navigate("/");
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: "#1976d2", px: 2 }}>
      <Toolbar sx={{ justifyContent: "space-between" }}>
        {/* Logo */}
        <Typography
          variant="h6"
          component="div"
          sx={{ cursor: "pointer", fontWeight: "bold" }}
          onClick={() => navigate("/")}
        >
          MyShop
        </Typography>

        {/* Search Bar */}
        <Box
          sx={{
            display: { xs: "none", sm: "flex" },
            alignItems: "center",
            backgroundColor: "#fff",
            borderRadius: 50,
            px: 2,
            py: 0.5,
            width: "40%",
          }}
        >
          <InputBase
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            sx={{ flex: 1 }}
          />
          <IconButton onClick={handleSearch}>
            <SearchIcon />
          </IconButton>
        </Box>

        {/* Desktop Navigation */}
        <Box sx={{ display: { xs: "none", sm: "flex" }, alignItems: "center", gap: 2 }}>
          <Button component={Link} to="/" sx={{ color: "#fff" }}>
            Home
          </Button>
          <Button component={Link} to="/products" sx={{ color: "#fff" }}>
            Products
          </Button>

          {localStorage.getItem("role") === "employee" && (
            <Button component={Link} to="/add-product" sx={{ color: "#fff" }}>
              Add Product
            </Button>
          )}

          {/* Cart Icon */}
          <IconButton sx={{ color: "#fff" }} onClick={() => navigate("/cart")}>
            <Badge badgeContent={cartCount} color="error">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>

          {/* Always Visible Logout */}
          <Button onClick={handleLogout} sx={{ color: "#fff" }}>
            Logout
          </Button>
        </Box>

        {/* Mobile Menu */}
        <Box sx={{ display: { xs: "flex", sm: "none" } }}>
          <IconButton sx={{ color: "#fff" }} onClick={handleMenu}>
            <MenuIcon />
          </IconButton>
          <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
            <MenuItem component={Link} to="/" onClick={handleClose}>
              Home
            </MenuItem>
            <MenuItem component={Link} to="/products" onClick={handleClose}>
              Products
            </MenuItem>

            {localStorage.getItem("role") === "employee" && (
              <MenuItem component={Link} to="/add-product" onClick={handleClose}>
                Add Product
              </MenuItem>
            )}

            <MenuItem component={Link} to="/cart" onClick={handleClose}>
              Cart ({cartCount})
            </MenuItem>
            <MenuItem
              onClick={() => {
                handleLogout();
                handleClose();
              }}
            >
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
