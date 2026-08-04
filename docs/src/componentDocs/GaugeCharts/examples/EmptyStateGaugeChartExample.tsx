import React from "react";
import { ExampleShowcase } from "../../../shared";
import { GaugeChart } from "@blui-community/bl-charts-components";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export const EmptyStateGaugeChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <GaugeChart
      value={NaN}
      max={115000}
      unit="kW"
      emptyStateContent={
        <Box
          sx={{
            p: 4,
            textAlign: "center",
            bgcolor: "action.hover",
            borderRadius: 1,
          }}
        >
          <Typography variant="h6" color="text.secondary">
            No Data Available
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Data will appear here once available
          </Typography>
        </Box>
      }
    />
  </ExampleShowcase>
);
