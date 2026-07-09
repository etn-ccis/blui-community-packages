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
    height={280}
    centerY="55%"
  />`;

export const ExtendedGaugeChart = (): JSX.Element => (
  <Box>
    <ExtendedGaugeExample />
    <Box sx={{ pb: 2 }}>
      Use the <code>startAngle</code> prop to widen the arc beyond a semicircle.
      The arc is always symmetric, so the end angle is derived automatically.
      For arcs larger than 180°, adjust <code>centerY</code> to properly
      position the gauge within its container.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5-7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/ExtendedGaugeChartExample.tsx"
    />
  </Box>
);
