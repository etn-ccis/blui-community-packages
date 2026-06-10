import React from "react";
import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeWithThresholdExample } from "./GaugeWithThresholdExample";

const codeSnippet = `{/* Green: >80% - auto label "HEALTHY" */}
<Gauge
    value={105000}
    max={115000}
    unit="kW"
    isThreshold
/>

{/* Yellow: 55-80% - auto label "WARNING" */}
<Gauge
    value={75000}
    max={115000}
    unit="kW"
    isThreshold
/>

{/* Red: <55% - auto label "CRITICAL" */}
<Gauge
    value={50000}
    max={115000}
    unit="kW"
    isThreshold
/>`;

export const GaugeWithThreshold = (): JSX.Element => (
  <Box>
    <GaugeWithThresholdExample />
    <Box sx={{ pb: 2 }}>
      Use the <code>isThreshold</code> prop to enable automatic color changes
      based on the percentage value. The arc color changes to green (&gt;80%),
      yellow (55-80%), or red (&lt;55%). Customize threshold colors with{" "}
      <code>thresholdGreenColor</code>, <code>thresholdYellowColor</code>, and{" "}
      <code>thresholdRedColor</code> props.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6,13,20" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/GaugeWithThresholdExample.tsx"
    />
  </Box>
);
