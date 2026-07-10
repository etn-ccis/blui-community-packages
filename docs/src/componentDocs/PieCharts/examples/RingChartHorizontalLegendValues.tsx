import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { RingChartHorizontalLegendValuesExample } from "./RingChartHorizontalLegendValuesExample";

const codeSnippet = `const data = [
  { name: 'Electric Grid', value: 5520, unit: 'kWh' },
  { name: 'Solar Panels', value: 3000, unit: 'kWh' },
  { name: 'xStorage', value: 1920, unit: 'kWh' },
  { name: 'EV Chargers', value: 1200, unit: 'kWh' },
  { name: 'Other Loads', value: 360, unit: 'kWh' },
];

<PieChart
    data={data}
    variant="ring"
  legendValuesPosition="horizontal"
/>`;

export const RingChartHorizontalLegendValues = (): JSX.Element => (
  <Box>
    <RingChartHorizontalLegendValuesExample />
    <Box sx={{ pb: 2 }}>
      Combine <code>variant=&quot;ring&quot;</code> with{" "}
      <code>legendValuesPosition=&quot;horizontal&quot;</code> to display the ring
      chart with the total value in the center and two extra legend columns
      showing the raw value and percentage for each segment.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="15,16" />
    <CodeBlockActionButtonRow copyText={codeSnippet} />
  </Box>
);
