import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { PieChartVerticalLegendValuesExample } from "./PieChartVerticalLegendValuesExample";

const codeSnippet = `const data = [
  { name: 'Electric Grid', value: 5520, unit: 'kWh' },
  { name: 'Solar Panels', value: 3000, unit: 'kWh' },
  { name: 'xStorage', value: 1920, unit: 'kWh' },
  { name: 'EV Chargers', value: 1200, unit: 'kWh' },
  { name: 'Other Loads', value: 360, unit: 'kWh' },
];

<PieChart
    data={data}
    showLegendValues="vertical"
/>`;

export const PieChartVerticalLegendValues = (): JSX.Element => (
  <Box>
    <PieChartVerticalLegendValuesExample />
    <Box sx={{ pb: 2 }}>
      Setting <code>showLegendValues=&quot;vertical&quot;</code> stacks the
      value, unit, and percentage directly below each legend label, keeping the
      layout compact within the chart&apos;s normal width.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="11" />
    <CodeBlockActionButtonRow copyText={codeSnippet} />
  </Box>
);
