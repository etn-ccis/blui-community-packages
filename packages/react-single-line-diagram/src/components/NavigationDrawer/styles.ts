import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

import * as Colors from "@brightlayer-ui/colors";

export const importButtonStyle: SxProps<Theme> = () => ({
  minWidth: "80px",
  minHeight: "56px",
  boxShadow: "none",
  border: "none",
  color: Colors.black[500],
  justifyContent: "flex-start",
  fontSize: "16px",
  fontWeight: 500,
  padding: "4px 16px",
  gap: "1em",
  "& .MuiButton-startIcon": {
    color: Colors.gray[300],
    marginRight: "14px",
    marginLeft: 0,
  },
  "&:hover": {
    backgroundColor: "rgba(0, 0, 0, 0.04)",
    border: "none",
  },
});
