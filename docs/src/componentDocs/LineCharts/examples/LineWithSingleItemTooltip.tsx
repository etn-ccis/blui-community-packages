import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineWithSingleItemTooltipExample } from "./LineWithSingleItemTooltipExample";

const codeSnippet = `<LineChart
    data={data}
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    xAxisKey="name"
    tooltipType="single"
    legendType="standard"
    yAxisUnit="W"
    dots={true}
/>`;

export const LineWithSingleItemTooltip = (): JSX.Element => (
  <Box>
    <LineWithSingleItemTooltipExample />
    <Box sx={{ pb: 2 }}>
      In this variant, the <code>tooltipType</code> is set to{" "}
      <code>single</code>, which displays detailed information about a single
      data point on the chart when hovering over it.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1,7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineWithSingleItemTooltipExample.tsx"
    />
  </Box>
);
