import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { ThresholdGaugeChartExample } from "./ThresholdGaugeChartExample";

const codeSnippet = `const thresholds = [
  { from: 0, to: 30, color: '#f44336' },    // Red
  { from: 30, to: 70, color: '#ff9800' },   // Orange  
  { from: 70, to: 100, color: '#4caf50' },  // Green
];

<GaugeChart 
    value={85}
    label="High"
    unit="%"
    size="small"
    thresholds={thresholds}
/>`;

export const ThresholdGaugeChart = (): JSX.Element => (
  <Box>
    <ThresholdGaugeChartExample />
    <Box sx={{ pb: 2 }}>
      The gauge chart supports color-coded thresholds to visually indicate
      different value ranges. This is useful for displaying status levels such
      as low, medium, and high.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7-13" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/ThresholdGaugeChartExample.tsx"
    />
  </Box>
);
