import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { VerticalUnderlayLineChartExample } from "./VerticalUnderlayLineChartExample";

const codeSnippet = `<LineWithVerticalUnderlay
    data={data}
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    xAxisKey="name"    
    underlays="vertical"
    startOfRange="Wed"
    endOfRange="Sat"
    legendType="standard"
    yAxisUnit="W"
    dots={true}
/>`;

export const VerticalUnderlayLineChart = (): JSX.Element => (
  <Box>
    <VerticalUnderlayLineChartExample />
    <Box sx={{ pb: 2 }}>
      The Vertical Underlay chart demonstrates the use of vertical ranges to
      highlight specific sections of the chart. In this example, the{" "}
      <code>underlays="vertical"</code> prop is used to enable vertical
      underlays, while the
      <b> startOfRange</b> and <b>endOfRange</b> properties define the range
      boundaries. Here, <b>startOfRange</b> is set to "Wed" and{" "}
      <b>endOfRange</b> is set to "Sat", marking the highlighted range on the
      X-axis.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/LineWithVerticalUnderlay.jsx"
    />
  </Box>
);
