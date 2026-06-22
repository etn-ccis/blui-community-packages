import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { StackedLineBarChartExample } from "./StackedLineBarChartExample";

const codeSnippet = `<LineBarChart
    data={data}
    xAxisKey='name'
    bars={[
        { dataKey: 'Battery', fill: '#005EB8', stackId: 'stack1' },
        { dataKey: 'Battery1', fill: '#A5B51C', stackId: 'stack1' },
    ]}
    lines={[{ dataKey: 'EV Charger', stroke: '#E2721A' }]}
    yAxisUnit="W"
    tooltip={true}
    legend={true}
    size="large"
/>`;

export const StackedLineBarChart = (): JSX.Element => (
  <Box>
    <StackedLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      Use the <b>stackId</b> prop on bar series to stack them on top of each 
      other. Bars with the same <code>stackId</code> will be combined into 
      a single stacked bar.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5-6" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/StackedLineBarChartExample.tsx"
    />
  </Box>
);
