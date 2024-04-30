import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

import * as Colors from "@brightlayer-ui/colors";

export const graphStyle: SxProps<Theme> = () => ({
  width: "100% !important",
  height: "100% !important",
  ".x6-widget-transform": {
    margin: "-7px 0 0 -7px",
    padding: "7px",
    border: `1px solid ${Colors.blue[300]}`,
  },
  ".x6-widget-transform > div": {
    border: `1px solid ${Colors.blue[300]}`,
  },
  ".x6-widget-transform > div:hover": {
    backgroundColor: Colors.white[50],
  },
  ".x6-widget-transform-active-handle": {
    backgroundColor: Colors.blue[300],
  },
  ".x6-widget-transform-resize": {
    borderRadius: 0,
    width: "8px",
    height: "8px",
  },
  ".x6-widget-selection-box": {
    border: "none",
    boxShadow: "none",
  },
  ".x6-widget-selection-inner": {
    border: `1px solid ${Colors.blue[300]}`,
    marginTop: "-10px",
    marginLeft: "-10px",
    paddingRight: "20px",
    paddingBottom: "18px",
    boxShadow: "none",
  },
  ".x6-edge:hover path:nth-child(2)": {
    stroke: Colors.blue[300],
    strokeWidth: "8px",
  },
  ".x6-edge-selected path:nth-child(2)": {
    stroke: Colors.blue[300],
    strokeWidth: "8.5px !important",
  },
});

export const minimapStyle: SxProps<Theme> = () => ({
  width: "200px",
  height: "160px",
  ".x6-widget-minimap-viewport": {
    border: `2px solid ${Colors.blue[300]}`,
    width: "180px !important",
    height: "124px !important",
    margin: "-8px 0 0 -2px",
  },
  ".x6-widget-minimap-viewport-zoom": {
    border: `2px solid ${Colors.blue[300]}`,
  },
});
