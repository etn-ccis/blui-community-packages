import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { VerticalUnderlayExample } from "./VerticalUnderlayExample";

const codeSnippet = `<BarChart
  size="large"
  data={data}
  xAxisKey="name"
  yAxisUnit="W"
  orientation="vertical"
  bars={[{ dataKey: "Battery" }]}
  underlay={
    <ChartUnderlay
      orientation="vertical"
      thresholds={["08:00", "20:00"]}
    />
  }
  tooltip
/>`;

export const VerticalUnderlay = (): JSX.Element => (
  <Box>
    <VerticalUnderlayExample />
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/DataGranularity/examples/VerticalUnderlayExample.tsx"
    />
  </Box>
);
