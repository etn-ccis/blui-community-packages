import React from "react";

import { Box } from "@mui/material";

import { pageBoxStyle } from "../../styles/styles";

import { DiagramMenubar } from "../../components/DiagramMenubar/DiagramMenubar";
import { DiagramTopBar } from "../../components/DiagramTopBar/DiagramTopBar";
import { DrawingTool } from "../../components/DrawingTool/DrawingTool";

export const DiagramPage: React.FC = () => (
  <Box id="diagramPage" sx={pageBoxStyle}>
    <DiagramMenubar />
    <DiagramTopBar />
    <DrawingTool />
  </Box>
);
