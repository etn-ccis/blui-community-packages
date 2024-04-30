import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

import * as Colors from "@brightlayer-ui/colors";

export const pageBoxStyle: SxProps<Theme> = () => ({
  display: "flex",
  flexDirection: "column",
  height: "100%",
});

export const accordionStyle: SxProps<Theme> = () => ({
  margin: "0 !important",
  boxShadow: "none",
  "&:first-of-type": {
    margin: 0,
  },
  "&:last-of-type": {
    margin: 0,
  },
  "&:before": {
    height: 0,
  },
  ".MuiAccordionDetails-root": {
    padding: "0 0 8px 0",
  },
  ".MuiAccordionSummary-root": {
    minHeight: "50px",
    padding: "0 5px",
  },
  ".MuiAccordion-region": {
    marginLeft: "10px",
  },
  ".Mui-expanded": {
    margin: 0,
    alignItems: "center",
    minHeight: "50px",
    "&:first-of-type": {
      margin: 0,
      minHeight: "50px",
    },
    "&:last-of-type": {
      margin: 0,
      minHeight: "50px",
    },
  },
  ".MuiAccordionSummary-content .Mui-expanded": {
    margin: 0,
  },
});

export const iconButtonStyle: SxProps<Theme> = () => ({
  width: "40px",
  height: "40px",
  "&:hover svg": { path: { fill: `${Colors.blue[500]}` } },
});

export const tabStyle: SxProps<Theme> = () => ({
  textTransform: "none",
  minWidth: "50%",
  color: Colors.blue[200],
  "&.MuiButtonBase-root.MuiTab-root.Mui-selected": {
    color: Colors.blue[500],
  },
});

export const editModeStyled: SxProps<Theme> = () => ({
  p: "0px 16px 0px 12px",
  borderRadius: "4px",
  gap: "8px",
  display: "contents",
});
