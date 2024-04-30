import React from "react";

//import { useTranslation } from "react-i18next";

import {
  AppBar,
  Box,
  Toolbar /* Button, Fade, ListItemText, Menu, MenuItem, MenuList, Typography */,
} from "@mui/material";
//import * as Colors from "@brightlayer-ui/colors";
//import { Cloud, ContentCopy, ContentCut, ContentPaste } from "@mui/icons-material";
//import { menuItemsData } from "../DiagramMenubar/MenuItemsData";
import Navbar from "./NavBar";

export const DiagramMenubar: React.FC = () => (
  <AppBar
    id="diagramMenubarAppBar"
    position={"sticky"}
    sx={{ height: "40px", boxShadow: "none" }}
  >
    <Toolbar
      sx={{
        px: 2,
        "@media screen and (min-width:600px)": { minHeight: "40px" },
      }}
    >
      <Box
        sx={{
          flexGrow: 1,
          display: { xs: "none", md: "flex" },
          gap: "1.5em",
          margin: "0 1.5em",
        }}
      >
        <Navbar />
      </Box>
    </Toolbar>
  </AppBar>
);
