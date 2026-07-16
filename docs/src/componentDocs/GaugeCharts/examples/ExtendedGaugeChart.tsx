import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { ExtendedGaugeExample } from "./ExtendedGaugeChartExample";

const codeSnippet = `<GaugeChart
    value={83452}
    max={115000}
    unit="kW"
    color="#005EB8"
    startAngle={200}
  />`;

export const ExtendedGaugeChart = (): JSX.Element => (
  <Box>
    <ExtendedGaugeExample />
    <Box sx={{ pb: 2 }}>
      Use the <code>startAngle</code> prop to widen the arc beyond a semicircle.
      The arc is always symmetric, so the end angle is derived automatically.
      The gauge automatically resizes to fit the wider arc, so no manual height
      or centering is needed.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/ExtendedGaugeChartExample.tsx"
    />
  </Box>
);
