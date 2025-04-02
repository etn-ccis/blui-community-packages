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
      The Horizontal Underlay chart highlights the use of threshold properties,
      specifically <b>thresholdOne</b> and <b>thresholdTwo</b>. In the example
      below, <b>thresholdOne</b> is set to 7000 and <b>thresholdTwo</b> is set
      to 8500, defining the key ranges for the underlay. Additionally, the{" "}
      <code>underlays="horizontal"</code> prop is used to enable horizontal
      underlays, and the <code>underlayLine={true}</code>
      prop adds reference lines at the threshold boundaries.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="1,3-4" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/chartCode/LineWithHorizontalUnderlay.jsx"
    />
  </Box>
);
