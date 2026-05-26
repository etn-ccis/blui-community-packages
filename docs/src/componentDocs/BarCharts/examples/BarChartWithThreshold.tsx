import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithThresholdExample } from "./BarChartWithThresholdExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    bars={[{ dataKey: "Battery" }]}
    threshold={3000}
    thresholdColor="#F44336"
    tooltip
    legend
/>`;

export const BarChartWithThreshold = (): JSX.Element => (
  <Box>
    <BarChartWithThresholdExample />
    <Box sx={{ pb: 2 }}>
      The Bar Chart supports a <b>threshold</b> prop that displays a reference
      line at the specified value. Bars that exceed this threshold value will be
      colored with the <b>thresholdColor</b> (defaults to a danger/red color).
      This is useful for highlighting values that exceed a target or limit.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6-7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithThresholdExample.tsx"
    />
  </Box>
);
