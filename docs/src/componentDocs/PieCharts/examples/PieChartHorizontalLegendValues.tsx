import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { PieChartHorizontalLegendValuesExample } from "./PieChartHorizontalLegendValuesExample";

const codeSnippet = `const data = [
  { name: 'Electric Grid', value: 5520, unit: 'kWh' },
  { name: 'Solar Panels', value: 3000, unit: 'kWh' },
  { name: 'xStorage', value: 1920, unit: 'kWh' },
  { name: 'EV Chargers', value: 1200, unit: 'kWh' },
  { name: 'Other Loads', value: 360, unit: 'kWh' },
];

<PieChart
    data={data}
  legendValuesPosition="horizontal"
/>`;

export const PieChartHorizontalLegendValues = (): JSX.Element => (
  <Box>
    <PieChartHorizontalLegendValuesExample />
    <Box sx={{ pb: 2 }}>
      Setting <code>legendValuesPosition=&quot;horizontal&quot;</code> adds two
      extra columns alongside the legend labels — one showing the raw value with
      its unit, and one showing the percentage of the total.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="11" />
    <CodeBlockActionButtonRow copyText={codeSnippet} />
  </Box>
);
