import React from "react";

import { Box, Button, Divider, ToggleButton, Tooltip } from "@mui/material";
import { Fullscreen, PanTool, ZoomIn, ZoomOut } from "@mui/icons-material";

import {
  toggleButtonStyle,
  ZoomToFitButtonStyle,
  zoomBoxStyle,
  zoomInButtonStyle,
  zoomOutButtonStyle,
} from "./styles";

import { useGraph } from "../../context/graphContextProvider";

export const Control: React.FC = () => {
  const { graph, isPannable, setIsPannable, zoomValue, setZoomValue } =
    useGraph();

  const handleControl = (e: React.BaseSyntheticEvent): void => {
    const zoomType = e.currentTarget.name;

    if (graph && zoomType === "zoomToFit") {
      graph.zoomToFit({ maxScale: 1 });
      setZoomValue(50);
    }

    if (graph && zoomType === "zoomIn") {
      graph.zoom(0.2);
      setZoomValue(zoomValue + 10);
    }

    if (graph && zoomType === "zoomOut") {
      graph.zoom(-0.2);
      setZoomValue(zoomValue - 10);
    }
  };

  return (
    <Box display="flex" gap="10px">
      <Tooltip title={"Hand tool"} arrow placement="top">
        <ToggleButton
          sx={toggleButtonStyle}
          id="control-pannable"
          name="pannable"
          value="pannable"
          selected={isPannable}
          onClick={(): void => setIsPannable(!isPannable)}
        >
          <PanTool />
        </ToggleButton>
      </Tooltip>
      <Tooltip title={"Zoom to fit"} arrow placement="top">
        <Button
          sx={ZoomToFitButtonStyle}
          id="control-zoomToFit"
          name="zoomToFit"
          variant="contained"
          onClick={(e: React.BaseSyntheticEvent): void => handleControl(e)}
        >
          <Fullscreen />
        </Button>
      </Tooltip>
      <Box sx={zoomBoxStyle}>
        <Tooltip title={"Zoom in"} arrow placement="top">
          <Button
            sx={zoomInButtonStyle}
            id="control-zoomIn"
            name="zoomIn"
            variant="contained"
            disabled={zoomValue >= 100}
            onClick={(e: React.BaseSyntheticEvent): void => handleControl(e)}
          >
            <ZoomIn />
          </Button>
        </Tooltip>
        <Divider orientation="vertical" flexItem />
        <Tooltip title={"Zoom out"} arrow placement="top">
          <Button
            sx={zoomOutButtonStyle}
            id="control-zoomOut"
            name="zoomOut"
            variant="contained"
            disabled={zoomValue <= 0}
            onClick={(e: React.BaseSyntheticEvent): void => handleControl(e)}
          >
            <ZoomOut />
          </Button>
        </Tooltip>
      </Box>
    </Box>
  );
};
