import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithPredictionExample } from "./LineChartWithPredictionExample";

const codeSnippet = `<LineChart
  type="predictive"
  data={predictiveData}
  xAxisKey="x"
  yAxisKey="y"
  legendType="interactive"
  tooltipType="multiple"
  yAxisUnit="kW"
  chartWidth={800}
  lines={[
    {
      dataKey: "Electric Grid",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "ElectricGridMeasured",
      dataLabel2: "ElectricGridPredicted",
      stroke: "#0088f2",
    },
    {
      dataKey: "EV Chargers",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "EVChargersMeasured",
      dataLabel2: "EVChargersPredicted",
      stroke: "#E2721A",
    },
    {
      dataKey: "Solar Panels",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "SolarPanelsMeasured",
      dataLabel2: "SolarPanelsPredicted",
      stroke: "#F0C808",
    },
    {
      dataKey: "xStorage",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "StorageMeasured",
      dataLabel2: "StoragePredicted",
      stroke: "#39A0AB",
    },
    {
      dataKey: "Other Loads",
      dataKey1: "measured",
      dataKey2: "forecast",
      dataLabel1: "OtherLoadsMeasured",
      dataLabel2: "OtherLoadsPredicted",
      stroke: "#9B59B6",
    },
  ]}
  underlay={
    <ChartUnderlay orientation="vertical" thresholds={["06:00", "18:00"]} />
  }
  xReferenceLines={[
    { value: "18:00", label: "current time", style: "chip" },
  ]}
/>`;

export const LineChartWithPrediction = (): JSX.Element => (
  <Box>
    <LineChartWithPredictionExample />
    <Box sx={{ pb: 2 }}>
      This variant combines several features into a single real-world energy
      dashboard view. It plots five series from the Brightlayer UI data
      visualization palette with an interactive checkbox legend (
      <code>legendType="interactive"</code>) so users can toggle each series. A
      vertical underlay highlights the daytime range between "06:00" and "18:00"
      using the <code>underlay</code> prop, a chip-styled reference line marks
      the
      <b>Current Time</b>, and a multi-item tooltip compares every series at the
      hovered point along the 24-hour timeline.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3,4,5,6,7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineChartWithPredictionExample.tsx"
    />
  </Box>
);
