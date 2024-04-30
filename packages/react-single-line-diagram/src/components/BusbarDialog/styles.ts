import { Theme } from "@mui/material";
import { SxProps } from "@mui/system";

import * as Colors from "@brightlayer-ui/colors";

export const cancelButtonStyle: SxProps<Theme> = () => ({
  width: "76px",
  height: "36.5px",
  color: Colors.gray[500],
  "&:hover": {
    color: Colors.blue[500],
  },
});
