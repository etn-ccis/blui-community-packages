import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeChartWithThresholdExample } from "./GaugeChartWithThresholdExample";

const codeSnippet = `{/* Green: >80% - auto label "HEALTHY" */}
<GaugeChart
    value={90}
    max={100}
    unit="%"
    isThreshold
/>

{/* Yellow: 61-80% - auto label "MEDIUM RISK" */}
<GaugeChart
    value={70}
    max={100}
    unit="%"
    isThreshold
/>

{/* Red: <=60% - auto label "HIGH RISK" */}
<GaugeChart
    value={45}
    max={100}
    unit="%"
    isThreshold
/>`;

export const GaugeChartWithThreshold = (): JSX.Element => (
  <Box>
    <GaugeChartWithThresholdExample />
    <Box sx={{ pb: 2 }}>
      Use the <code>isThreshold</code> prop to enable automatic color changes
      based on the percentage value. The arc color changes to green (&gt;80%),
      yellow (61-80%), or red (&lt;=60%). Customize threshold colors with{" "}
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
