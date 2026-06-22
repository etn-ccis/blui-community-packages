import React from "react";
import { ExampleShowcase } from "../../../shared";
import { LineBarChart } from "@blui-community/bl-charts-components";
import { data } from "../../data/data";
import { Box, Typography } from "@mui/material";

export const SizeVariantsLineBarChartExample = (): JSX.Element => (
  <ExampleShowcase sx={{ justifyContent: "center", flexDirection: "column", gap: 4 }}>
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>Small</Typography>
      <LineBarChart
        data={data}
        xAxisKey="name"
        bars={[{ dataKey: "Battery", fill: "#005EB8" }]}
        lines={[{ dataKey: "EV Charger", stroke: "#E2721A" }]}
        yAxisUnit="W"
        tooltip={true}
        legend={true}
        size="small"
      />
    </Box>
    <Box>
      <Typography variant="subtitle2" sx={{ mb: 1 }}>Medium (Default)</Typography>
      <LineBarChart
        data={data}
        xAxisKey="name"
        bars={[{ dataKey: "Battery", fill: "#005EB8" }]}
        lines={[{ dataKey: "EV Charger", stroke: "#E2721A" }]}
        yAxisUnit="W"
        tooltip={true}
        legend={true}
        size="medium"
      />
    </Box>
  </ExampleShowcase>
);
