import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { InteractiveLineBarChartExample } from "./InteractiveLineBarChartExample";

const codeSnippet = `<LineBarChart
    data={data}
    xAxisKey='name'
    bars={[
        { dataKey: 'Battery', fill: '#005EB8' },
        { dataKey: 'Battery1', fill: '#A5B51C' },
    ]}
    lines={[{ dataKey: 'EV Charger', stroke: '#E2721A' }]}
    yAxisUnit="W"
    tooltip={true}
    legend={true}
    legendType="checkbox"
/>`;

export const InteractiveLineBarChart = (): JSX.Element => (
  <Box>
    <InteractiveLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      Set <b>legendType</b> to <code>"checkbox"</code> to enable an interactive 
      legend with checkboxes. Users can click the checkboxes to toggle the 
      visibility of individual bar and line series on the chart.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="12" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/InteractiveLineBarChartExample.tsx"
    />
  </Box>
);
