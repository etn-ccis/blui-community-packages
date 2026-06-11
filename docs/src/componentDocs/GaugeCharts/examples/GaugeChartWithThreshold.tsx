import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeChartWithThresholdExample } from "./GaugeChartWithThresholdExample";

const codeSnippet = `{/* Green: >80% */}
<GaugeChart
    value={93}
    max={100}
    isThreshold
    startAngle={215}
    endAngle={-35}
    height={280}
    centerY="55%"
    subtitle="Subtitle"
/>

{/* Yellow: 61-80% */}
<GaugeChart
    value={76}
    max={100}
    isThreshold
    startAngle={215}
    endAngle={-35}
    height={280}
    centerY="55%"
    subtitle="Subtitle"
/>

{/* Red: <=60% */}
<GaugeChart
    value={55}
    max={100}
    isThreshold
    startAngle={215}
    endAngle={-35}
    height={280}
    centerY="55%"
    subtitle="Subtitle"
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
      url="componentDocs/GaugeCharts/examples/GaugeChartWithThresholdExample.tsx"
    />
  </Box>
);
