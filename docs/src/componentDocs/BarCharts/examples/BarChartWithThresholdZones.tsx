import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithThresholdZonesExample } from "./BarChartWithThresholdZonesExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    bars={[{ dataKey: "Battery" }]}
    thresholdZones={[
        { min: 0, max: 2000, color: "#4CAF50", icon: <CheckCircleIcon /> },
        { min: 2000, max: 3000, color: "#FF9800", icon: <WarningIcon /> },
        { min: 3000, max: 4000, color: "#F44336", icon: <ErrorIcon /> },
    ]}
    tooltip
    legend
/>`;

export const BarChartWithThresholdZones = (): JSX.Element => (
  <Box>
    <BarChartWithThresholdZonesExample />
    <Box sx={{ pb: 2 }}>
      The Bar Chart supports <b>thresholdZones</b> to define multiple colored
      background regions on the chart. Each zone has a <b>min</b> and <b>max</b>{" "}
      value, a <b>color</b> for the background, and an optional <b>icon</b> that
      displays at the top of the zone.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6-10" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithThresholdZonesExample.tsx"
    />
  </Box>
);
