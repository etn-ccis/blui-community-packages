import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BasicGaugeChartExample } from "./BasicGaugeChartExample";

const codeSnippet = `<GaugeChart 
    value={83452}
    max={115000}
    unit="kW"
    color="#005EB8"
/>`;

export const BasicGaugeChart = (): JSX.Element => (
  <Box>
    <BasicGaugeChartExample />
    <Box sx={{ pb: 2 }}>
      The Gauge Chart component displays a semi-circular gauge using recharts,
      ideal for showing single metric values like percentages, power usage, or
      temperature readings. Customize the appearance with color, track color,
      and font size props.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="2-5" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/BasicGaugeExample.tsx"
    />
  </Box>
);
