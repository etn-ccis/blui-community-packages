import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { LineChartWithCheckboxExample } from "./LineChartWithCheckboxExample";

const codeSnippet = `<LineChart
  type="standard"
  data={dailyEnergyData}
  xAxisKey="name"
  lines={[
    { dataKey: "Electric_Grid", stroke: "#005EB8" },
    { dataKey: "EV_Chargers", stroke: "#A5B51C" },
    { dataKey: "Solar_Panels", stroke: "#E2721A" },
    { dataKey: "xStorage", stroke: "#00998F" },
    { dataKey: "Other_Loads", stroke: "#F0A920" },
  ]}
  lineType="monotone"
  startOfRange="06:00"
  endOfRange="18:00"
  xRefLineValue="10:00"
  xRefLabelText="Current Time"
  xRefLineStyle="chip"
  legendType="interactive"
  tooltipType="multi"
  yAxisUnit="kW"
  underlays="vertical"
  xAxisInterval={1}
  thresholdOneIcon={<NightlightRoundIcon />}
  thresholdTwoIcon={<WbSunnyIcon />}
  criticalRangeIcon={<NightlightRoundIcon />}
  chartWidth={780}
/>`;

export const LineChartWithCheckbox = (): JSX.Element => (
  <Box>
    <LineChartWithCheckboxExample />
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
      url="componentDocs/LineCharts/examples/DailyEnergyLineChartExample.tsx"
    />
  </Box>
);
