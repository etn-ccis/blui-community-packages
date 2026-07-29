import Box from "@mui/material/Box";
import { CodeBlock, CodeBlockActionButtonRow } from "../../../shared";
import { BarChartWithThresholdZonesExample } from "./BarChartWithThresholdZonesExample";

const codeSnippet = `<BarChart
    size="large"
    data={data}
    xAxisKey="name"
    yAxisUnit="W"
    bars={[{ dataKey: "Battery" }]}
    thresholds={[{ ifAbove: 2000 }, { ifAbove: 3000 }]}
    tooltip
/>`;

export const BarChartWithThresholdZones = (): JSX.Element => (
  <Box>
    <BarChartWithThresholdZonesExample />
    <Box sx={{ pb: 2 }}>
      This example uses the BarChart <b>thresholds</b> prop to color values
      across multiple threshold ranges.
    </Box>
    <CodeBlock code={codeSnippet} language="jsx" dataLine="7" />
    <CodeBlockActionButtonRow
      copyText={codeSnippet}
      url="componentDocs/BarCharts/examples/BarChartWithThresholdZonesExample.tsx"
    />
  </Box>
);
