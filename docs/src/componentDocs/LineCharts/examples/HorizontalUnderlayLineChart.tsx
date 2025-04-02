import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { HorizontalUnderlayLineChartExample } from "./HorizontalUnderlayLineChartExample";

const codeSnippet = `<LineWithHorizontalUnderlay
    data={data}
    lines={[
        { dataKey: "Battery", stroke: "#0088f2" },
        { dataKey: "EV Charger", stroke: "#f0cb2f" },
        { dataKey: "Battery1", stroke: "#f47721" },
    ]}
    xAxisKey="name"
    underlays="horizontal"
    thresholdOne={7000}
    thresholdTwo={8500}
    underlayLine={true}
    legendType="standard"
    yAxisUnit="W"
    dots={true}
/>`;

export const HorizontalUnderlayLineChart = (): JSX.Element => (
  <Box>
    <HorizontalUnderlayLineChartExample />
    <Box sx={{ pb: 2 }}>
      For the Horizontal Underlay chart, the main focus are the threshold
      properties more specifically <b>thresholdOne</b> and <b>thresholdTwo</b>.
      Note in our example below, we set the thresholdOne 7000 and thresholdTwo
      as 8500.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1,3-4" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/LineWithHorizontalUnderlay.jsx"
    />
  </Box>
);