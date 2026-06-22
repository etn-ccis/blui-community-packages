import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { SizeVariantsLineBarChartExample } from "./SizeVariantsLineBarChartExample";

const codeSnippet = `// Small size
<LineBarChart
    data={data}
    xAxisKey='name'
    bars={[{ dataKey: 'Battery', fill: '#005EB8' }]}
    lines={[{ dataKey: 'EV Charger', stroke: '#E2721A' }]}
    size="small"
/>

// Medium size (default)
<LineBarChart
    data={data}
    xAxisKey='name'
    bars={[{ dataKey: 'Battery', fill: '#005EB8' }]}
    lines={[{ dataKey: 'EV Charger', stroke: '#E2721A' }]}
    size="medium"
/>

// Large size
<LineBarChart
    data={data}
    xAxisKey='name'
    bars={[{ dataKey: 'Battery', fill: '#005EB8' }]}
    lines={[{ dataKey: 'EV Charger', stroke: '#E2721A' }]}
    size="large"
/>`;

export const SizeVariantsLineBarChart = (): JSX.Element => (
  <Box>
    <SizeVariantsLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      The <b>size</b> prop controls the chart height and font sizes. Available 
      options are <code>"small"</code> (255px), <code>"medium"</code> (355px, 
      default), and <code>"large"</code> (520px).
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7,15,23" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineBarCharts/examples/SizeVariantsLineBarChartExample.tsx"
    />
  </Box>
);
