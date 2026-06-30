import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithThreshold2Example } from "./LineChartWithThreshold2Example";

const codeSnippet = `<LineChart
  type="standard"
  data={powerData}
  xAxisKey="name"
  xAxisInterval={5}
  lines={[{ dataKey: "Power", stroke: "#005EB8" }]}
  legendType="none"
  tooltipType="single"
  yAxisUnit="kW"
  horizontalUnderlayLine={true}
  thresholdOne={110}
  thresholdTwo={185}
  underlayTextOne={"50%"}
  underlayTextTwo={"80%"}
  colorByThreshold={true}
/>`;

export const LineChartWithThreshold2 = (): JSX.Element => (
  <Box>
    <LineChartWithThreshold2Example />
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
