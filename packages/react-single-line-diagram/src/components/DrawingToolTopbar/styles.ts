import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

import * as Colors from "@brightlayer-ui/colors";

export const toolButtonStyle: SxProps<Theme> = () => ({
  width: "40px",
  height: "42px",
  borderRadius: 0,
  "&:hover": {
    color: `${Colors.blue[500]}`,
    "& path": {
      fill: `${Colors.blue[500]}`,
    },
  },
});

export const toggleButton: SxProps<Theme> = () => ({
  "& .MuiToggleButton-root": {
    border: "none",
    height: "42px",
    "&:hover": {
      borderRadius: 0,
      "& svg": {
        "& path": {
          fill: `${Colors.blue[500]}`,
        },
      },
    },
  },
  "& .Mui-selected": {
    borderRadius: 0,
    "& svg": {
      "& path": {
        fill: `${Colors.blue[500]}`,
      },
    },
  },
});
