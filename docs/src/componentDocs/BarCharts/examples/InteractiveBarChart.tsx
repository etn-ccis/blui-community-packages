import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { InteractiveBarChartExample } from "./InteractiveBarChartExample";

const codeSnippet = `<BarChart
  data={data}
  bars={[
    { dataKey: "Battery", stroke: "#0088f2", stackId: "a" },
    { dataKey: "EV Charger", stroke: "#f0cb2f", stackId: "b" },
  ]}
  size="medium"
  xAxisKey="name"
  yAxisUnit="W"
/>`;

export const InteractiveBarChart = (): JSX.Element => (
  <Box>
    <InteractiveBarChartExample />
    <Box sx={{ pb: 2 }}>
      It's important to highlight that while the function call's name has been
      updated, the underlying properties remain unchanged.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/InteractiveBarChartExample.tsx"
    />
  </Box>
);
