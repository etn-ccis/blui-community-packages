import React from "react";

import { Box } from "@mui/material";

import { CustomTabPanelType } from "../../types/types";

export const CustomTabPanel: React.FC<CustomTabPanelType> = ({
  children,
  value,
  index,
}) => (
  <Box role="tabpanel" id={`tabpanel-${value}`} hidden={value !== index}>
    {value === index && (
      <Box width="100%" height="calc(100vh - 223px)">
        {children}
      </Box>
    )}
  </Box>
);
