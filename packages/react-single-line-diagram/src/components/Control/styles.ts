import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

import * as Colors from "@brightlayer-ui/colors";

export const toggleButtonStyle: SxProps<Theme> = () => ({
  padding: "6px",
  border: "none",
  boxShadow:
    "0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)",
});

export const ZoomToFitButtonStyle: SxProps<Theme> = () => ({
  minWidth: "36px",
  height: "36px",
  padding: "6px",
  backgroundColor: Colors.white[50],
  color: Colors.gray[500],
  "&:hover": {
    backgroundColor: Colors.gray[50],
  },
});

export const zoomBoxStyle: SxProps<Theme> = () => ({
  display: "flex",
  maxHeight: "36px",
  boxShadow:
    "0px 3px 1px -2px rgba(0,0,0,0.2),0px 2px 2px 0px rgba(0,0,0,0.14),0px 1px 5px 0px rgba(0,0,0,0.12)",
  borderRadius: "4px",
});

export const zoomInButtonStyle: SxProps<Theme> = () => ({
  minWidth: "36px",
  height: "36px",
  padding: "6px",
  backgroundColor: Colors.white[50],
  color: Colors.gray[500],
  "&:hover": {
    backgroundColor: Colors.gray[50],
  },
  borderTopRightRadius: 0,
  borderBottomRightRadius: 0,
  boxShadow: "none",
  "&:disabled": {
    backgroundColor: Colors.white[50],
    color: Colors.gray[100],
  },
});

export const zoomOutButtonStyle: SxProps<Theme> = () => ({
  minWidth: "36px",
  height: "36px",
  padding: "6px",
  backgroundColor: Colors.white[50],
  color: Colors.gray[500],
  "&:hover": {
    backgroundColor: Colors.gray[50],
  },
  borderTopLeftRadius: 0,
  borderBottomLeftRadius: 0,
  boxShadow: "none",
  "&:disabled": {
    backgroundColor: Colors.white[50],
    color: Colors.gray[100],
  },
});
