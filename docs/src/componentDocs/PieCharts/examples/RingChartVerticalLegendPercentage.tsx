import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { RingChartVerticalLegendPercentageExample } from "./RingChartVerticalLegendPercentageExample";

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
    showVerticalLegendPercentage
/>`;

export const RingChartVerticalLegendPercentage = (): JSX.Element => (
  <Box>
    <RingChartVerticalLegendPercentageExample />
    <Box sx={{ pb: 2 }}>
      Add <code>showVerticalLegendPercentage</code> alongside{" "}
      <code>variant=&quot;ring&quot;</code> and{" "}
      <code>legendValuesPosition=&quot;vertical&quot;</code> to also display the
      percentage for each segment. The legend switches to a two-column grid
      layout.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="15,16,17" />
    <CodeBlockActionButtonRow copyText={codeSnippet} />
  </Box>
);
