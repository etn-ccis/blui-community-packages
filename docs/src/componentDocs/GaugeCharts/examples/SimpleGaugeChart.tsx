import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { SimpleGaugeChartExample } from "./SimpleGaugeChartExample";

const codeSnippet = `<GaugeChart 
    value={75}
    label="Power Usage"
    unit="%"
    size="medium"
/>`;

export const SimpleGaugeChart = (): JSX.Element => (
  <Box>
    <SimpleGaugeChartExample />
    <Box sx={{ pb: 2 }}>
      The simple gauge chart displays a single value within a range, perfect
      for showing metrics like percentages, usage levels, or any single numeric
      value against a maximum.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="2-4" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/SimpleGaugeChartExample.tsx"
    />
  </Box>
);
