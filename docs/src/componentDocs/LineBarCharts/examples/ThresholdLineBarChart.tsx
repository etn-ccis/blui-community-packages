import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { ThresholdLineBarChartExample } from "./ThresholdLineBarChartExample";

const codeSnippet = `<LineBarChart
    data={data}
    xAxisKey='name'
    bars={[{ dataKey: 'Battery', fill: '#005EB8' }]}
    lines={[{ dataKey: 'EV Charger', stroke: '#E2721A' }]}
    yAxisUnit="W"
    tooltip={true}
    legend={true}
    threshold={3000}
    thresholdColor="#CA3C3D"
/>`;

export const ThresholdLineBarChart = (): JSX.Element => (
  <Box>
    <ThresholdLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      Use the <b>threshold</b> and <b>thresholdColor</b> props to highlight 
      bars that exceed a certain value. The portion of the bar above the 
      threshold will be rendered in the specified threshold color.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="9-10" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/ThresholdLineBarChartExample.tsx"
    />
  </Box>
);
