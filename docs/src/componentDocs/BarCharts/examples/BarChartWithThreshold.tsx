import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithThresholdExample } from "./BarChartWithThresholdExample";

const codeSnippet = `<BarChart
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    size="large"
    bars={[{ dataKey: "Battery" }]}
    thresholds={[{ ifAbove: 3000 }]}
    tooltip
    legend
/>`;

export const BarChartWithThreshold = (): JSX.Element => (
  <Box>
    <BarChartWithThresholdExample />
    <Box sx={{ pb: 2 }}>
      The Bar Chart supports a <b>thresholds</b> prop for threshold-based
      coloring. In this example, the portion of each bar at or above the
      configured threshold is colored using the threshold entry&apos;s
      <b>color</b>, or the default danger color when <b>color</b> is omitted.
      This is useful for highlighting values relative to a target or limit,
      including when only part of a bar extends above the threshold.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithThresholdExample.tsx"
    />
  </Box>
);
