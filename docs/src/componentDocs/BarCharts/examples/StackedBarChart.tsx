import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { StackedBarChartExample } from "./StackedBarChartExample";

const codeSnippet = `<Barchart 
    ...
    bars={[
        { dataKey: 'Battery', stackId: 'a' }, 
        { dataKey: 'EV Charger', stackId: 'a' }
    ]}
/>`;

export const StackedBarChart = (): JSX.Element => (
  <Box>
    <StackedBarChartExample />
    <Box sx={{ pb: 2 }}>
      In contrast to what we did prior, the main point of focus for the Stacked
      Bar Chart is maintaining <b>identical stackId's</b> across the bars. For
      instance, both the Battery and the EV Charger bar are assigned the stackId
      'a'.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="4-5" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/StackedBarChart.tsx"
    />
  </Box>
);
