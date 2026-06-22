import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { SimpleLineBarChartExample } from "./SimpleLineBarChartExample";

const codeSnippet = `<LineBarChart
    data={data}
    xAxisKey='name'
    bars={[{ dataKey: 'Battery', fill: '#005EB8' }]}
    lines={[{ dataKey: 'EV Charger', stroke: '#E2721A' }]}
    yAxisUnit="W"
    tooltip={true}
    legend={true}
/>`;

export const SimpleLineBarChart = (): JSX.Element => (
  <Box>
    <SimpleLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      The LineBarChart combines bar and line visualizations in a single chart.
      Specify the <b>bars</b> prop for bar series and the <b>lines</b> prop for 
      line series. Both props accept an array of objects with <code>dataKey</code> 
      and optional styling properties.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="4-5" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/SimpleLineBarChartExample.tsx"
    />
  </Box>
);
