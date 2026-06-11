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
    endAngle={-20}
    height={280}
    centerY="55%"
  />`;

export const ExtendedGaugeChart = (): JSX.Element => (
  <Box>
    <ExtendedGaugeExample />
    <Box sx={{ pb: 2 }}>
      Use <code>startAngle</code> and <code>endAngle</code> props to customize
      the arc span. For arcs larger than 180°, adjust <code>centerY</code> to
      properly position the gauge within its container.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5-8" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/ExtendedGaugeChartExample.tsx"
    />
  </Box>
);
