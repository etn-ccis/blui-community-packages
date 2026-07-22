import React from "react";
import { ExampleShowcase } from "../../../shared";
import { BarChart } from "@blui-community/bl-charts-components";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

export const EmptyStateBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center" }}>
    <BarChart
      data={[]}
      xAxisKey="name"
      yAxisUnit="W"
      size="large"
      bars={[{ dataKey: "Battery" }]}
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
