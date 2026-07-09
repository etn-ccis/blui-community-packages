import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { RingChartVerticalLegendValuesExample } from "./RingChartVerticalLegendValuesExample";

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
  legendValuesPosition="vertical"
/>`;

export const RingChartVerticalLegendValues = (): JSX.Element => (
  <Box>
    <RingChartVerticalLegendValuesExample />
    <Box sx={{ pb: 2 }}>
      Combine <code>variant=&quot;ring&quot;</code> with{" "}
      <code>legendValuesPosition=&quot;vertical&quot;</code> to display the ring
      chart with the total value in the center and the value stacked below each
      legend label.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="15,16" />
    <CodeBlockActionButtonRow copyText={codeSnippet} />
  </Box>
);
