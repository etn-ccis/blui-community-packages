import React from "react";

import { Box, Slider, Typography } from "@mui/material";
import { Add, Remove } from "@mui/icons-material";

import { CustomIconButton } from "../CustomIconButton/CustomIconButton";

import { useGraph } from "../../context/graphContextProvider";

export const ZoomSlider: React.FC = () => {
  const { graph, zoomValue, setZoomValue } = useGraph();

  /**
   * Change zoom on button click
   * @param e React.BaseSyntheticEvent
   */
  const onClickZoom = (e: React.BaseSyntheticEvent): void => {
    const zoomType = e.currentTarget.name;

    if (graph && zoomType === "zoomIn") {
      graph.zoom(0.2);
      setZoomValue(zoomValue + 10);
    }

    if (graph && zoomType === "zoomOut") {
      graph.zoom(-0.2);
      setZoomValue(zoomValue - 10);
    }
  };

  /**
   * Change zoom on slider
   * @param e Event
   * @param newValue Zoom value
   */
  const handleChangeZoom = (e: Event, newValue: number | number[]): void => {
    const sliderValue = newValue as number;

    if (graph && sliderValue > zoomValue) {
      const zoomIn = sliderValue / 50;

      graph.zoom(zoomIn, { absolute: true });
    }

    if (graph && sliderValue < zoomValue) {
      const zoomOut = sliderValue / 50;
      graph.zoom(zoomOut, { absolute: true });
    }

    setZoomValue(sliderValue);
  };

  return (
    <Box
      id="zoomSlider-component"
      display="flex"
      alignItems="center"
      maxWidth="200px"
    >
      <Typography id="zoomSlider-value" width="40px" fontSize="0.8rem">
        {zoomValue.toFixed()}%
      </Typography>
      <Box display="flex" alignItems="center" maxHeight="36px" gap="5px">
        <CustomIconButton
          id="zoomSlider-zoomOut"
          tooltipTitle="Zoom out"
          name="zoomOut"
          icon={<Remove />}
          disabled={zoomValue <= 0}
          onClick={(e: React.BaseSyntheticEvent): void => onClickZoom(e)}
        />
        <Slider
          sx={{ width: "75px" }}
          id="zoomSlider-slider"
          name="slider"
          size="small"
          value={zoomValue}
          onChange={handleChangeZoom}
          min={0}
          max={100}
        />
        <CustomIconButton
          id="zoomSlider-zoomIn"
          tooltipTitle="Zoom in"
          name="zoomIn"
          icon={<Add />}
          disabled={zoomValue >= 100}
          onClick={(e: React.BaseSyntheticEvent): void => onClickZoom(e)}
        />
      </Box>
    </Box>
  );
};
