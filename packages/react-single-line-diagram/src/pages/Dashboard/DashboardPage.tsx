import React from "react";

import { Box } from "@mui/material";
import { Dashboard } from "@mui/icons-material";

import { EmptyState } from "@brightlayer-ui/react-components";

import { pageBoxStyle } from "../../styles/styles";

import { CustomAppBar } from "../../components/CustomAppBar/CustomAppBar";

export const DashboardPage: React.FC = () => (
  <Box id="dashboardPage" sx={pageBoxStyle}>
    <CustomAppBar />
    <Box sx={{ flex: "1 1 0px" }}>
      <EmptyState
        id="emptyState-dashboardPage"
        icon={<Dashboard fontSize={"inherit"} />}
        title={"Dashboard"}
        description={"Adaptable application Dashboard"}
      />
    </Box>
  </Box>
);
