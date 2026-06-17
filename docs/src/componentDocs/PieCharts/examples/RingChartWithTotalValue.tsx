import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { RingChartWithTotalValueExample } from "./RingChartWithTotalValueExample";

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
/>`;

export const RingChartWithTotalValue = (): JSX.Element => (
  <Box>
    <RingChartWithTotalValueExample />
    <Box sx={{ pb: 2 }}>
      When <code>variant=&quot;ring&quot;</code> is set, the sum of all data values and the shared{" "}
      <code>unit</code> are automatically shown in the center of the ring. Use{" "}
      <code>hideCentralValue</code> to hide them.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="15" />
    <CodeBlockActionButtonRow copyText={codeSnippet} />
  </Box>
);
