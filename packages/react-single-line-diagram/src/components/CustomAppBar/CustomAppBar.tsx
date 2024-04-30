import React from "react";

import {
  AppBar,
  IconButton,
  Toolbar,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Menu } from "@mui/icons-material";

import { useApp } from "../../context/appContextProvider";

export const CustomAppBar: React.FC = () => {
  const theme = useTheme();
  const { setDrawerOpen } = useApp();
  const md = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <AppBar id="customAppBar" position={"sticky"}>
      <Toolbar id="customAppBar-toolbar" sx={{ px: 2 }}>
        {md ? null : (
          <IconButton
            id="customAppBar-menuButton"
            sx={{ mr: 3 }}
            color={"inherit"}
            size="large"
            edge={"start"}
            onClick={(): void => {
              setDrawerOpen(true);
            }}
          >
            <Menu />
          </IconButton>
        )}
      </Toolbar>
    </AppBar>
  );
};
