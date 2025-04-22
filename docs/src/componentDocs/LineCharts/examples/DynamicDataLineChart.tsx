import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { DynamicDataLineChartExample } from "./DynamicDataLineChartExample";

const codeSnippet = `<LineChart 
    type="dynamic"
    data={data}
    lines={[{ dataKey: 'avg',  stroke: '#0088f2' }]}
    xAxisKey='timestamp'
    graphWidth={900}
    graphHeight={500}
    dots={false}
    tooltip
    tooltipType="multi"
/>`;

export const DynamicDataLineChart = (): JSX.Element => (
  <Box>
    <DynamicDataLineChartExample />
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts
      /examples/DynamicDataLineChartExample.tsx"
    />
  </Box>
);
