import React from "react";
import { render, screen } from "@testing-library/react";

import {
  ThemeProvider,
  createTheme,
  StyledEngineProvider,
} from "@mui/material/styles";

import * as BLUIThemes from "@brightlayer-ui/react-themes";

import { AppContext } from "../context/appContextProvider";

test("renders welcome text", () => {
  render(
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={createTheme(BLUIThemes.blue)}>
        <AppContext.Provider
          value={{
            drawerOpen: true,
            setDrawerOpen: jest.fn(),
            busbarDialogOpen: true,
            setBusbarDialogOpen: jest.fn(),
            diagramDialogOpen: true,
            setDiagramDialogOpen: jest.fn(),
            groupDialogOpen: true,
            setGroupDialogOpen: jest.fn(),
            editModeDialog: true,
            setEditModeDialog: jest.fn(),
            searchKeyword: "",
            setSearchKeyword: jest.fn(),
          }}
        ></AppContext.Provider>
      </ThemeProvider>
    </StyledEngineProvider>,
  );
  const bluiText = screen.getByText(/Welcome to Brightlayer/i);
  expect(bluiText).toBeInTheDocument();
});
