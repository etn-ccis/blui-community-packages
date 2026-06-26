import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { GaugeChartWithInfoThresholdExample } from "./GaugeChartWithInfoThresholdExample";

const codeSnippet = `{/* Info variant: info icon with tooltip and subtitle */}
<GaugeChart
    value={93}
    max={100}
    isThreshold
    thresholdLabelVariant="info"
    subtitle="Subtitle"
/>

<GaugeChart
    value={73}
    max={100}
    isThreshold
    thresholdLabelVariant="info"
    subtitle="Subtitle"
/>

<GaugeChart
    value={55}
    max={100}
    isThreshold
    thresholdLabelVariant="info"
    subtitle="Subtitle"
/>`;

export const GaugeChartWithInfoThreshold = (): JSX.Element => (
  <Box>
    <GaugeChartWithInfoThresholdExample />
    <Box sx={{ pb: 2 }}>
      Use <code>thresholdLabelVariant="info"</code> to show an info icon with
      tooltip guidance and subtitle in threshold mode.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="6-7,14-15,22-23" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/GaugeCharts/examples/GaugeChartWithInfoThresholdExample.tsx"
    />
  </Box>
);
