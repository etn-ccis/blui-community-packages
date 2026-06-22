import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { MultiSeriesLineBarChartExample } from "./MultiSeriesLineBarChartExample";

const codeSnippet = `<LineBarChart
    data={data}
    xAxisKey='name'
    bars={[
        { dataKey: 'Battery', fill: '#005EB8' },
        { dataKey: 'Battery1', fill: '#A5B51C' },
    ]}
    lines={[
        { dataKey: 'EV Charger', stroke: '#E2721A' },
    ]}
    yAxisUnit="W"
    tooltip={true}
    legend={true}
    size="large"
/>`;

export const MultiSeriesLineBarChart = (): JSX.Element => (
  <Box>
    <MultiSeriesLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      You can combine multiple bars and lines in a single chart. Each series 
      is specified in its respective array with custom colors. The chart 
      automatically generates a combined legend for all series.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="4-9" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/MultiSeriesLineBarChartExample.tsx"
    />
  </Box>
);
