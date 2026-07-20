import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { HorizontalBarChartExample } from "./HorizontalBarChartExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    size="large"
    orientation="horizontal"
    bars={[{ dataKey: "Battery" }]}
    tooltip
/>`;

export const HorizontalBarChart = (): JSX.Element => (
  <Box>
    <HorizontalBarChartExample />
    <Box sx={{ pb: 2 }}>
      To create a horizontal bar chart, set the <b>orientation</b> prop to{" "}
      <code>'horizontal'</code>. This rotates the chart so that bars extend
      horizontally, with categories displayed on the Y-axis and values on the
      X-axis.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/HorizontalBarChartExample.tsx"
    />
  </Box>
);
