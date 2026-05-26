import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { FullConfigBarChartExample } from "./FullConfigBarChartExample";

const codeSnippet = `<BarChart
    data={data}
    bars={[
        { dataKey: 'Battery', stackId: 'a' }, 
        { dataKey: 'EV Charger', stackId: 'b' }
    ]} 
    xAxisKey='name'
    yRefLabelText='YrefLine'
    xRefLabelText='XrefLine'
    xRefLineValue='Fri'
    yRefLineValue='500'
    yAxisUnit='W' 
/>`;

export const FullConfigBarChart = (): JSX.Element => (
  <Box>
    <FullConfigBarChartExample />
    <Box sx={{ pb: 2 }}>
      For the complete configuration of the bar chart, here is an example
      showcasing all the available properties for this variant.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/FullConfigBarChartExample.tsx"
    />
  </Box>
);
