import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { HorizontalUnderlayExample } from "./HorizontalUnderlayExample";

const codeSnippet = `<LineChart
  size="large"
  type="standard"
  data={monthlyData}
  xAxisKey="name"
  chartWidth={900}
  tooltipType="multiple"
  yAxisUnit="kW"
  gridLineCount={7}
  lineWidth={2}
  yAxisUnitPrefix={false}
  yAxisDomain={[0, 180]}
  lines={[
    { dataKey: "Legend 1" },
    { dataKey: "Legend 2" },
    { dataKey: "Legend 3" },
  ]}
  underlay={<ChartUnderlay orientation={"horizontal"} thresholds={[60, 120]} chartType="line" />}
/>`;

export const HorizontalUnderlay = (): JSX.Element => (
  <Box>
    <HorizontalUnderlayExample />
    <CodeBlock code={codeSnippet} language="jsx" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/DataGranularity/examples/HorizontalUnderlayExample.tsx"
    />
  </Box>
);
