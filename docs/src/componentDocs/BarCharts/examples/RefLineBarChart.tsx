import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { RefLineBarChartExample } from "./RefLineBarChartExample";
import RefLineBarChartDescription from "./RefLineBarChartDescription.mdx";

const codeSnippet = `<BarChart
    data={data}
    bars={[{ dataKey: "Battery" }]}
    xAxisKey="name"
    yAxisUnit="W"
    size="large"
    yRefLabelText="YrefLine"
    xRefLabelText="XrefLine"
    xRefLineValue="Fri"
    yRefLineValue={500}
    yRefLineStyle="text"
    xRefLineStyle="text"
    tooltip
/>`;

export const RefLineBarChart = (): JSX.Element => (
  <Box>
    <RefLineBarChartExample />
    <Box sx={{ pb: 2 }}>
      <RefLineBarChartDescription />
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7-12" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/RefLineBarChartExample.tsx"
    />
  </Box>
);
