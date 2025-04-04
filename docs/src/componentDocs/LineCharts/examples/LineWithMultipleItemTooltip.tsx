import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineWithMultipleItemTooltipExample } from "./LineWithMultipleItemTooltipExample";

const codeSnippet = `<LineChart
    data={data}
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    xAxisKey="name"
    tooltipType="multi"
    legendType="standard"
    yAxisUnit="W"
    dots={true}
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
