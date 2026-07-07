import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineWithMultipleItemTooltipExample } from "./LineWithMultipleItemTooltipExample";

const codeSnippet = 
`<LineChart
  type="standard"
  data={data}
  xAxisKey="name"
  xAxisInterval={5}
  legendType="none"
  tooltipType="single"
  yAxisUnit="kW"
  lines={[{ dataKey: "Power", stroke: "#005EB8" }]}
  underlay={
    <ChartUnderlay orientation="horizontal" thresholds={[130, 195]} />
  }
/>`;

export const LineWithMultipleItemTooltip = (): JSX.Element => (
  <Box>
    <LineWithMultipleItemTooltipExample />
    <Box sx={{ pb: 2 }}>
      In this variant, the <code>tooltipType</code> is set to <code>multi</code>
      , which displays information about all data points at the hovered X-axis
      position.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1,7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineWithMultipleItemTooltipExample.tsx"
    />
  </Box>
);
