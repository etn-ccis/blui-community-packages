import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithThreshold3Example } from "./LineChartWithThreshold3Example";

const codeSnippet = `<LineChart
    type="standard"
    data={data}
    xAxisKey="name"
    lines={[{ dataKey: "Power", stroke: "#005EB8" }]}
    legendType="none"
    tooltipType="single"
    yAxisUnit="kW"
    horizontalUnderlayLine={true}
    thresholdOne={120}
    thresholdTwo={200}
    underlayTextOne={'50%'}
    underlayTextTwo={'80%'}
/>`;

export const LineChartWithThreshold3 = (): JSX.Element => (
  <Box>
    <LineChartWithThreshold3Example />
    <Box sx={{ pb: 2 }}>
      This variant plots a single time-series line against two horizontal
      threshold reference lines. The thresholds are set with <b>thresholdOne</b>{" "}
      and <b>thresholdTwo</b>, while <b>underlayTextOne</b> and{" "}
      <b>underlayTextTwo</b> label each boundary (here <b>50%</b> and <b>80%</b>
      ) to highlight when the measured power crosses into warning and critical
      ranges.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="9,10,11,12,13" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineChartWithThreshold2Example.tsx"
    />
  </Box>
);
