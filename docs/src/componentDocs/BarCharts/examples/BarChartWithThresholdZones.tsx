import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithThresholdZonesExample } from "./BarChartWithThresholdZonesExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    size="large"
    bars={[{ dataKey: "Battery" }]}
    thresholdZones={[
        { ifBelow: 2000, color: "#39B620", icon: <CheckCircleIcon fontSize="small" /> },
        { ifBelow: 3000, color: "#F0CB2F", icon: <WarningIcon fontSize="small" /> },
        { ifBelow: 4000, color: "#CA3C3D", icon: <NotificationImportantIcon fontSize="small" /> },
    ]}
    tooltip
    legend
/>`;

export const BarChartWithThresholdZones = (): JSX.Element => (
  <Box>
    <BarChartWithThresholdZonesExample />
    <Box sx={{ pb: 2 }}>
      The Bar Chart supports <b>thresholdZones</b> to define multiple colored
      background regions on the chart. Each zone uses <b>ifBelow</b> to define
      the upper boundary (values below this number use this color), a{" "}
      <b>color</b> for the background, and an optional <b>icon</b>. Omit{" "}
      <b>ifBelow</b> on the final entry as a catch-all for the remaining range.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7-11" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithThresholdZonesExample.tsx"
    />
  </Box>
);
