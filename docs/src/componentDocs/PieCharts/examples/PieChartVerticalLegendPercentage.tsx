import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { PieChartVerticalLegendPercentageExample } from "./PieChartVerticalLegendPercentageExample";

const codeSnippet = `const data = [
  { name: 'Electric Grid', value: 5520, unit: 'kWh' },
  { name: 'Solar Panels', value: 3000, unit: 'kWh' },
  { name: 'xStorage', value: 1920, unit: 'kWh' },
  { name: 'EV Chargers', value: 1200, unit: 'kWh' },
  { name: 'Other Loads', value: 360, unit: 'kWh' },
];

<PieChart
    data={data}
  legendValuesPosition="vertical"
    showVerticalLegendPercentage
/>`;

export const PieChartVerticalLegendPercentage = (): JSX.Element => (
  <Box>
    <PieChartVerticalLegendPercentageExample />
    <Box sx={{ pb: 2 }}>
      Add <code>showVerticalLegendPercentage</code> to display percentage values
      below each legend item. The legend switches to a two-column grid layout to
      accommodate the extra row.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="12" />
    <CodeBlockActionButtonRow copyText={codeSnippet} />
  </Box>
);
