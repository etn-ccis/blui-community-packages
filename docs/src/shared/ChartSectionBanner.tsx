import React from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { DeveloperMode } from "@mui/icons-material";
import * as Colors from "@brightlayer-ui/colors";
import { BANNER_MESSAGE } from "../utils";
import { useColorScheme } from "@mui/material/styles";

export const ChartSectionBanner: React.FC = (): JSX.Element => {
  const { mode, systemMode } = useColorScheme();
  const isDark = (mode === "system" ? systemMode : mode) === "dark";

  return (
    <Box
      sx={{
        mt: 4,
        mb: 4,
        px: 2,
        py: 2,
        minHeight: 78,
        borderRadius: 1,
        backgroundColor: isDark ? "#f0aa1f26" : Colors.gold[50],
      }}
    >
      <Stack direction={"row"} sx={{ alignItems: "center", gap: 2 }}>
        <DeveloperMode htmlColor={Colors.gold[500]} />
        <Typography
          variant={"body2"}
          sx={{
            lineHeight: 1.5,
            pt: 0.25,
          }}
        >
          {BANNER_MESSAGE}
        </Typography>
      </Stack>
    </Box>
  );
};

ChartSectionBanner.displayName = "ChartSectionBanner";
