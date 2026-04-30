import * as React from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { useTheme } from "@mui/material/styles";

import {
  Box,
  Toolbar,
  Typography,
  IconButton,
  CssBaseline,
  Divider,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";

import { AppBarStyled, DrawerStyled } from "./DrawerStyled";
import SidebarList from "./SidebarList";
import rawData from "../../data/data.json";

const Layout = () => {
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const query = new URLSearchParams(location.search);
  const activeCategory = query.get("category");

  // Dynamic Title Logic
  const getTitle = () => {
    if (location.pathname.startsWith("/item")) {
      const id = location.pathname.split("/")[2];
      return rawData[id]?.itemname || "Item Details";
    }
    return "Home";
  };

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />

      {/*  TOP BAR */}
      <AppBarStyled position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            onClick={() => setOpen(true)}
            edge="start"
            sx={{ mr: 2, ...(open && { display: "none" }) }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h6" noWrap>
            {getTitle()} 
          </Typography>
        </Toolbar>
      </AppBarStyled>

      {/*  SIDEBAR */}
      <DrawerStyled variant="permanent" open={open}>
        <Toolbar>
          <IconButton onClick={() => setOpen(false)}>
            {theme.direction === "rtl" ? (
              <ChevronRightIcon />
            ) : (
              <ChevronLeftIcon />
            )}
          </IconButton>
        </Toolbar>

        <Divider />

        <SidebarList
          open={open}
          navigate={navigate}
          activeCategory={activeCategory}
        />
      </DrawerStyled>

      {/*  MAIN CONTENT */}
      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        {/* ROUTES RENDER HERE */}
        <Outlet />
      </Box>
    </Box>
  );
};

export default Layout;