import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithPredictionExample } from "./LineChartWithPredictionExample";

const codeSnippet = `<LineChart
    data={data}
    lines={[
        { dataKey: "Electric Grid", stroke: "#005EB8" },
        { dataKey: "EV Chargers", stroke: "#A5B51C" },
        { dataKey: "Solar Panels", stroke: "#E2721A" },
        { dataKey: "xStorage", stroke: "#00998F" },
        { dataKey: "Other Loads", stroke: "#F0A920" },
    ]}
    xAxisKey="name"
    underlays="vertical"
    startOfRange="06:00"
    endOfRange="18:00"
    underlayLine={true}
    xRefLineValue="18:00"
    xRefLabelText="Current Time"
    xRefLineStyle="chip"
    legendType="interactive"
    tooltipType="multi"
    yAxisUnit="kW"
    dots={true}
/>`;

export const LineChartWithPrediction = (): JSX.Element => (
  <Box>
    <LineChartWithPredictionExample />
    <Box sx={{ pb: 2 }}>
      This variant combines several features into a single real-world energy
      dashboard view. It plots five series from the Brightlayer UI data
      visualization palette with an interactive checkbox legend (
      <code>legendType="interactive"</code>) so users can toggle each series. A
      vertical underlay highlights the daytime range between <b>startOfRange</b>{" "}
      "06:00" and <b>endOfRange</b> "18:00", a chip-styled reference line marks
      the <b>Current Time</b>, and a multi-item tooltip compares every series at
      the hovered point along the 24-hour timeline.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="3,4,5,6,7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/LineCharts/examples/LineChartWithPredictionExample.tsx"
    />
  </Box>
);
