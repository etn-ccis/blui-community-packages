import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeChartWithThresholdExample } from "./GaugeChartWithThresholdExample";

const codeSnippet = `{/* Scale variant (default): threshold labels around the arc */}
<GaugeChart
    value={93}
    max={100}
    isThreshold
/>

<GaugeChart
    value={76}
    max={100}
    isThreshold
/>

<GaugeChart
    value={55}
    max={100}
    isThreshold
/>`;

export const GaugeChartWithThreshold = (): JSX.Element => (
  <Box>
    <GaugeChartWithThresholdExample />
    <Box sx={{ pb: 2 }}>
      Use the <code>isThreshold</code> prop to enable automatic color changes
      based on the value. In <code>thresholdLabelVariant="scale"</code> mode
      (the default), threshold labels appear around the arc.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="5,11,17" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/GaugeChartWithThresholdExample.tsx"
    />
  </Box>
);
