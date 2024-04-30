import { Theme, styled } from "@mui/material";
import { SxProps } from "@mui/system";

import * as Colors from "@brightlayer-ui/colors";

export const textFieldStyle: SxProps<Theme> = () => ({
  label: {
    fontSize: "14px",
  },
});

export const colorPickerStyle: SxProps<Theme> = () => ({
  input: {
    cursor: "pointer",
    width: "25px",
    height: "28px",
    padding: 0,
  },
  fieldset: {
    borderColor: "transparent",
    border: "none",
  },
});

export const switchStyle: SxProps<Theme> = () => ({
  marginLeft: "0",
  width: "100%",
  justifyContent: "space-between",
});

export const backgroundImageButton: SxProps<Theme> = () => ({
  width: "24px",
  minWidth: "24px",
  height: "24px",
  padding: 0,
  borderRadius: 0,
  border: `1px solid ${Colors.darkBlack[900]}`,
  boxShadow: "none",
  backgroundColor: Colors.white[50],
});

export const selectStyle: SxProps<Theme> = () => ({
  height: "36px",
  "& .MuiOutlinedInput-input": {
    padding: 0,
  },
  "& svg": {
    right: -5,
  },
  "& fieldset": {
    border: "none",
    borderBottom: "1px solid rgba(66, 78, 84, 0.12)",
    borderRadius: 0,
  },
});

export const chipStyle: SxProps<Theme> = () => ({
  height: "20px",
  "& span": {
    paddingLeft: "10px",
    paddingRight: "10px",
    fontWeight: 600,
    color: Colors.gray[500],
  },
  "& .MuiChip-deleteIcon": {
    margin: "0px 6px 0px -4px",
    "&:hover": {
      color: Colors.blue[500],
    },
  },
});

export const addGroupButton: SxProps<Theme> = () => ({
  padding: 0,
  borderRadius: "50%",
  border: `1px solid ${Colors.gray[100]}`,
  "&:hover": {
    "& svg": { "& path": { fill: Colors.blue[500] } },
  },
  "& .svg": {
    width: "20px",
    height: "20px",
  },
});

export const positionContent: SxProps<Theme> = () => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
});

export const positionInput: SxProps<Theme> = () => ({
  maxWidth: "60px",
  padding: "5px 0 4px",
});

export const positionText: SxProps<Theme> = () => ({
  minWidth: "15px",
});

export const VisuallyHiddenInput = styled("input")({
  clip: "rect(0 0 0 0)",
  clipPath: "inset(50%)",
  height: 1,
  overflow: "hidden",
  position: "absolute",
  bottom: 0,
  left: 0,
  whiteSpace: "nowrap",
  width: 1,
});
