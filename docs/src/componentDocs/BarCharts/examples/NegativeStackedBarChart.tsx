import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { NegativeStackedBarChartExample } from "./NegativeStackedBarChartExample";

const codeSnippet = `<Barchart
    ...
    bars={[
        { dataKey: 'Battery', stroke: '#0088f2', stackId: 'a' },
        { dataKey: 'EV Charger1', stroke: '#f0cb2f', stackId: 'a' }
    ]}
/>`;

export const NegativeStackedBarChart = (): JSX.Element => (
  <Box>
    <NegativeStackedBarChartExample />
    <Box sx={{ pb: 2 }}>
      In addition to maintaining <b>identical stackIDs</b> for each bar, the
      Negative Stacked Bar Chart{" "}
      <b>automatically adjusts to handle negative datasets</b>. For example, if
      one of the datasets contains all negative values, the bar chart component
      will accurately display it as a stacked bar chart. In the example below,
      we use the EV Charger1 dataset, which contains all negative values,
      instead of the previously used EV Charger dataset, while keeping the
      stackIDs identical.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="4-5" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/NegativeStackedBarChartExample.tsx"
    />
  </Box>
);
