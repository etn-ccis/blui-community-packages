import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { StackedBarChartExample } from "./StackedBarChartExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    size="large"
    bars={[
        { dataKey: "Battery", stackId: "a" },
        { dataKey: "EV Charger", stackId: "a" },
    ]}
    legend
    tooltip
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
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6-9" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/StackedBarChart.tsx"
    />
  </Box>
);
